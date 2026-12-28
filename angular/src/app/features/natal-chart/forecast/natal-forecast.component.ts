import {
  ChangeDetectionStrategy,
  Component,
  effect,
  input,
  signal,
  untracked,
} from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import DateFieldComponent from '../../../shared/date-field/date-field.component';
import { Birth, Entry, ForecastMethod, forecastEntries } from '../domain/entries';
import { EntryListComponent } from '../entry-list/entry-list.component';
import type { Chart } from '../natal-engine';

@Component({
  selector: 'mg-natal-forecast',
  imports: [
    DateFieldComponent,
    EntryListComponent,
    MatButtonModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './natal-forecast.component.html',
  styleUrl: './natal-forecast.component.css',
})
export class NatalForecastComponent {
  readonly chart = input.required<Chart>();
  readonly birth = input.required<Birth>();

  readonly methods: readonly { id: ForecastMethod; label: string }[] = [
    { id: 'transits', label: 'Транзити протягом року' },
    { id: 'daily', label: 'Прогноз на конкретний день' },
    { id: 'solar', label: 'Соляр — повернення Сонця' },
    { id: 'profections', label: 'Річні профекції' },
  ];
  readonly method = signal<ForecastMethod>('transits');
  readonly year = signal(new Date().getFullYear());
  readonly day = signal(new Date().toLocaleDateString('sv'));
  readonly entries = signal<Entry[]>([]);
  readonly error = signal('');

  constructor() {
    // A forecast belongs to its chart and settings: changing either clears it.
    effect(() => {
      this.chart();
      this.method();
      this.year();
      this.day();
      untracked(() => {
        this.entries.set([]);
        this.error.set('');
      });
    });
  }

  run(): void {
    this.error.set('');
    try {
      this.entries.set(
        forecastEntries(
          this.method(),
          { year: this.year(), day: this.day() },
          this.chart(),
          this.birth().date,
        ),
      );
    } catch (error) {
      this.entries.set([]);
      this.error.set(error instanceof Error ? error.message : 'Помилка обчислення.');
    }
  }
}
