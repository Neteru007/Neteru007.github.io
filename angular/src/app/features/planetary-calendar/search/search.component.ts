import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  inject,
  input,
  output,
  signal,
} from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatSelectModule } from '@angular/material/select';
import { BodyId, aspects, planet, planets, positions, signs } from '../domain/astro';
import { degreeCrossings, signPeriods } from '../domain/search';

export type OpenMoment = { at: Date; body: BodyId };
type Result = { at: Date; title: string; details: string; aspects: string[] };

@Component({
  selector: 'mg-calendar-search',
  standalone: true,
  imports: [
    MatButtonModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatProgressBarModule,
    MatSelectModule,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './search.component.html',
  styleUrl: './search.component.css',
})
export class CalendarSearchComponent {
  readonly tz = input.required<string>();
  readonly openMoment = output<OpenMoment>();

  readonly planets = planets;
  readonly signs = signs;
  readonly body = signal<BodyId>('Mars');
  readonly sign = signal(7);
  readonly degree = signal('');
  readonly years = signal(3);
  readonly busy = signal(false);
  readonly status = signal('');
  readonly results = signal<Result[]>([]);
  readonly limit = signal(20);
  private found: BodyId = 'Mars';
  private run: AbortController | undefined;

  constructor() {
    inject(DestroyRef).onDestroy(() => this.run?.abort());
  }

  open(result: Result) {
    this.openMoment.emit({ at: result.at, body: this.found });
  }

  async search() {
    const body = this.body();
    const sign = this.sign();
    const text = this.degree().trim().replace(',', '.');
    const degree = text === '' ? null : Number(text);
    if (degree !== null && !(degree >= 0 && degree < 30)) {
      this.status.set('Градус має бути від 0 до 29,999 або поле можна залишити порожнім.');
      return;
    }
    this.run?.abort();
    const run = (this.run = new AbortController());
    this.busy.set(true);
    this.results.set([]);
    this.limit.set(20);
    this.status.set('Шукаємо…');
    const tz = this.tz();
    const format = new Intl.DateTimeFormat('uk-UA', {
      timeZone: tz,
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
    const describe = (at: Date) => {
      const list = positions(at);
      return {
        retro: list.find((p) => p.id === body)!.retro,
        aspects: aspects(list)
          .filter((x) => x.a.id === body || x.b.id === body)
          .map((x) => `${x.a.label} · ${x.label} · ${x.b.label} (орбіс ${x.orb.toFixed(2)}°)`),
      };
    };
    const where = `${planet(body).label} у знаку ${signs[sign].label}`;
    try {
      let results: Result[];
      if (degree === null) {
        const periods = await signPeriods(body, sign, new Date(), this.years(), run.signal);
        results = periods.map((p) => {
          const info = describe(p.start);
          return {
            at: p.start,
            title: p.ongoing ? `Уже зараз: ${where}` : 'Вхід: ' + format.format(p.start),
            details: 'Вихід: ' + (p.end ? format.format(p.end) : 'після кінця обраного періоду'),
            aspects: info.aspects,
          };
        });
      } else {
        const hits = await degreeCrossings(
          body,
          sign * 30 + degree,
          new Date(),
          this.years(),
          run.signal,
        );
        results = hits.map((at) => {
          const info = describe(at);
          return {
            at,
            title: format.format(at),
            details: `${where} · ${degree}° · ${info.retro ? 'ретроградний' : 'прямий'} рух`,
            aspects: info.aspects,
          };
        });
      }
      if (run.signal.aborted) return;
      this.found = body;
      this.results.set(results);
      this.status.set(
        results.length
          ? `Знайдено: ${results.length} · ${where} · ${tz}`
          : 'У цьому періоді збігів немає. Спробуйте довший.',
      );
    } catch {
      if (!run.signal.aborted) this.status.set('Помилка пошуку. Спробуйте ще раз.');
    } finally {
      if (this.run === run) this.busy.set(false);
    }
  }
}
