import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  computed,
  inject,
  signal,
} from '@angular/core';
import { DOCUMENT } from '@angular/common';
import { MatAutocompleteModule } from '@angular/material/autocomplete';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatTabsModule } from '@angular/material/tabs';
import { CityOption, CityService, presetCities } from './city.service';
import {
  BodyId,
  aspects,
  degreeText,
  fromLocal,
  localInput,
  localParts,
  moonInfo,
  planet,
  planetaryDay,
  positions,
  signs,
} from './domain/astro';
import { CalendarSearchComponent, OpenMoment } from './search/search.component';
import { CalendarThemeComponent } from './theme/theme.component';

const themeKey = 'calendar-theme';

@Component({
  standalone: true,
  imports: [
    MatAutocompleteModule,
    MatButtonModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatProgressBarModule,
    MatTabsModule,
    CalendarSearchComponent,
    CalendarThemeComponent,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './planetary-calendar.component.html',
  styleUrl: './planetary-calendar.component.css',
})
export default class PlanetaryCalendarComponent {
  private readonly cities = inject(CityService);
  private readonly root = inject(DOCUMENT).documentElement;

  readonly location = signal(presetCities[0]);
  readonly cityText = signal(presetCities[0].name);
  readonly cityOptions = signal<CityOption[]>([]);
  readonly cityError = signal('');
  /** Null means "now"; otherwise the exact instant being looked at. */
  readonly chosen = signal<Date | null>(null);
  private readonly now = signal(new Date());
  readonly at = computed(() => this.chosen() ?? this.now());
  readonly focused = signal<BodyId>('Sun');
  readonly tab = signal(0);
  readonly dark = signal(this.initialDark());

  readonly day = computed(() => planetaryDay(this.at(), this.location()));
  readonly current = computed(() => {
    const at = this.at();
    return this.day()?.hours.find((h) => at >= h.start && at < h.end) ?? null;
  });
  readonly progress = computed(() => {
    const hour = this.current();
    if (!hour) return 0;
    return ((+this.at() - +hour.start) / (+hour.end - +hour.start)) * 100;
  });
  readonly minutesLeft = computed(() => {
    const hour = this.current();
    return hour ? Math.ceil((+hour.end - +this.at()) / 60000) : 0;
  });
  readonly groups = computed(() => {
    const hours = this.day()?.hours ?? [];
    return [
      { title: 'Денні години', hours: hours.slice(0, 12) },
      { title: 'Нічні години', hours: hours.slice(12) },
    ];
  });
  readonly positions = computed(() => positions(this.at()));
  readonly focus = computed(() => this.positions().find((p) => p.id === this.focused())!);
  readonly aspects = computed(() => aspects(this.positions()));
  readonly moon = computed(() => moonInfo(this.at(), this.location().tz));

  readonly planet = planet;
  readonly signs = signs;
  readonly degreeText = degreeText;

  private timer: ReturnType<typeof setTimeout> | undefined;
  private request: AbortController | undefined;

  constructor() {
    const clock = setInterval(() => this.now.set(new Date()), 15000);
    this.root.classList.add('theme-calendar');
    this.applyDark();
    inject(DestroyRef).onDestroy(() => {
      clearInterval(clock);
      clearTimeout(this.timer);
      this.request?.abort();
      this.root.classList.remove('theme-calendar', 'theme-calendar-dark', 'theme-calendar-light');
    });
  }

  time(date: Date) {
    return localParts(date, this.location().tz).time;
  }
  dateTime(date: Date | null) {
    if (!date) return '—';
    return new Intl.DateTimeFormat('uk-UA', {
      timeZone: this.location().tz,
      day: 'numeric',
      month: 'long',
      hour: '2-digit',
      minute: '2-digit',
    }).format(date);
  }
  inputValue() {
    return localInput(this.at(), this.location().tz);
  }
  setMoment(value: string) {
    const date = fromLocal(value, this.location().tz);
    if (value && Number.isFinite(date.getTime())) this.chosen.set(date);
  }
  setDay(value: string) {
    if (value) this.setMoment(value + 'T12:00');
  }
  dateValue() {
    return localParts(this.at(), this.location().tz).date;
  }
  showNow() {
    this.now.set(new Date());
    this.chosen.set(null);
  }
  open(moment: OpenMoment) {
    this.chosen.set(moment.at);
    this.focused.set(moment.body);
    this.tab.set(1);
  }

  /** Typing only searches: the calendar keeps its city until one is picked. */
  typeCity(value: string) {
    this.cityText.set(value);
    this.cityError.set('');
    clearTimeout(this.timer);
    this.request?.abort();
    this.cityOptions.set(value.trim() ? this.cities.local(value) : []);
    if (value.trim().length < 2) return;
    this.timer = setTimeout(() => void this.searchCity(value.trim()), 300);
  }
  private async searchCity(query: string) {
    const request = (this.request = new AbortController());
    try {
      const found = await this.cities.search(query, request.signal);
      if (request.signal.aborted) return;
      this.cityOptions.set(found);
      if (!found.length) this.cityError.set('Місто не знайдено');
    } catch {
      if (!request.signal.aborted) this.cityError.set('Пошук міст недоступний. Спробуйте ще раз.');
    }
  }
  pickCity(city: CityOption) {
    this.location.set(city);
    this.cityText.set(city.name);
    this.cityError.set('');
  }
  leaveCity() {
    setTimeout(() => this.cityText.set(this.location().name), 200);
  }

  toggleDark() {
    this.dark.update((v) => !v);
    this.applyDark();
    try {
      localStorage.setItem(themeKey, this.dark() ? 'dark' : 'light');
    } catch {
      // Storage may be blocked; the choice then lasts for this visit only.
    }
  }
  private applyDark() {
    this.root.classList.toggle('theme-calendar-dark', this.dark());
    this.root.classList.toggle('theme-calendar-light', !this.dark());
  }
  private initialDark() {
    try {
      const saved = localStorage.getItem(themeKey);
      if (saved) return saved === 'dark';
    } catch {
      // Fall through to the system setting.
    }
    return matchMedia('(prefers-color-scheme: dark)').matches;
  }
}
