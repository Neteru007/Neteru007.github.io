import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  computed,
  inject,
  signal,
} from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { MatAutocompleteModule } from '@angular/material/autocomplete';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { CityOption, CityService, presetCities } from '../planetary-calendar/city.service';
import { fetchAstroContent } from './astroapi-content';
import { Aspect, Chart, calculate, isTimeZone } from './natal-engine';
import { BODY_SYMBOLS, SIGNS, degreeText, signOf } from './symbols';
import { BirthMapComponent } from './birth-map/birth-map.component';
import type { Birth } from './domain/entries';
import { NatalForecastComponent } from './forecast/natal-forecast.component';
import { NatalReadingComponent } from './reading/natal-reading.component';
import NatalWheelComponent from './wheel/wheel.component';

import DateFieldComponent from '../../shared/date-field/date-field.component';

@Component({
  selector: 'mg-natal-chart',
  standalone: true,
  imports: [
    BirthMapComponent,
    DateFieldComponent,
    FormsModule,
    MatAutocompleteModule,
    MatButtonModule,
    MatFormFieldModule,
    MatInputModule,
    NatalForecastComponent,
    NatalReadingComponent,
    NatalWheelComponent,
    RouterLink,
  ],
  templateUrl: './natal-chart.component.html',
  styleUrl: './natal-chart.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class NatalChartComponent {
  private readonly cities = inject(CityService);

  input = {
    date: '',
    time: '',
    timezone: presetCities[0].tz,
    latitude: presetCities[0].lat as number | null,
    longitude: presetCities[0].lon as number | null,
  };
  readonly today = new Date().toLocaleDateString('sv');
  readonly zones = Intl.supportedValuesOf('timeZone');
  readonly cityText = signal(presetCities[0].name);
  readonly cityOptions = signal<CityOption[]>([]);
  readonly cityError = signal('');
  /** False while a typed city has not been picked, so the coordinates would belong to another place. */
  private cityPicked = true;
  private timer: ReturnType<typeof setTimeout> | undefined;
  private request: AbortController | undefined;

  readonly contentBusy = signal(false);
  readonly contentError = signal('');
  readonly contentCount = signal<number | null>(null);
  readonly error = signal('');
  readonly busy = signal(false);
  readonly chart = signal<Chart | null>(null);
  /** The data the chart was made from; the form may be edited afterwards. */
  readonly birth = signal<Birth | null>(null);
  readonly place = signal({ lat: presetCities[0].lat, lon: presetCities[0].lon });

  readonly symbols = BODY_SYMBOLS;
  readonly signs = SIGNS;
  readonly sign = signOf;
  readonly degree = degreeText;
  readonly angles = computed(() => {
    const c = this.chart();
    return c
      ? [
          { name: 'ASC', longitude: c.asc },
          { name: 'DSC', longitude: (c.asc + 180) % 360 },
          { name: 'MC', longitude: c.mc },
          { name: 'IC', longitude: (c.mc + 180) % 360 },
        ]
      : [];
  });
  /** Triangular grid: every body against the ones listed above it. */
  readonly grid = computed(() => {
    const c = this.chart();
    if (!c) return [];
    const find = (a: string, b: string): Aspect | undefined =>
      c.aspects.find((x) => (x.a === a && x.b === b) || (x.a === b && x.b === a));
    return c.bodies.map((row, i) => ({
      name: row.name,
      cells: c.bodies
        .slice(0, i)
        .map((col) => ({ col: col.name, aspect: find(row.name, col.name) })),
    }));
  });
  readonly aspectSymbols: Record<string, string> = {
    'З’єднання': '☌',
    Секстиль: '⚹',
    Квадрат: '□',
    Трин: '△',
    Опозиція: '☍',
  };

  constructor() {
    inject(DestroyRef).onDestroy(() => {
      clearTimeout(this.timer);
      this.request?.abort();
    });
  }

  typeCity(value: string) {
    this.cityText.set(value);
    this.cityPicked = false;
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
      if (!request.signal.aborted)
        this.cityError.set('Пошук міст недоступний. Введіть координати вручну.');
    }
  }
  pickCity(city: CityOption) {
    // A search still pending for the typed text must not report over a picked city.
    clearTimeout(this.timer);
    this.request?.abort();
    this.cityPicked = true;
    this.cityText.set(city.label);
    this.cityError.set('');
    this.input.timezone = city.tz;
    this.input.latitude = city.lat;
    this.input.longitude = city.lon;
    this.place.set({ lat: city.lat, lon: city.lon });
  }
  /** Coordinates typed by hand replace whatever was in the city field. */
  typeCoordinates() {
    this.cityPicked = true;
    this.cityText.set('');
  }

  async checkContent(): Promise<void> {
    this.contentError.set('');
    this.contentCount.set(null);
    this.contentBusy.set(true);
    try {
      const result = await fetchAstroContent('planet-in-sign');
      this.contentCount.set(result.data.length);
    } catch (e) {
      this.contentError.set(e instanceof Error ? e.message : 'Помилка отримання тлумачень');
    } finally {
      this.contentBusy.set(false);
    }
  }
  async submit(): Promise<void> {
    this.error.set('');
    this.chart.set(null);
    const { date, time, timezone, latitude, longitude } = this.input;
    if (!this.cityPicked) {
      this.error.set('Виберіть місто зі списку.');
      return;
    }
    if (
      latitude === null ||
      longitude === null ||
      !Number.isFinite(latitude) ||
      !Number.isFinite(longitude) ||
      Math.abs(latitude) > 90 ||
      Math.abs(longitude) > 180
    ) {
      this.error.set('Перевірте координати.');
      return;
    }
    if (!isTimeZone(timezone)) {
      this.error.set('Некоректний часовий пояс.');
      return;
    }
    this.busy.set(true);
    try {
      const chart = await calculate({ date, time, timezone, latitude, longitude });
      this.birth.set({ date, time, timezone, place: this.cityText() });
      this.chart.set(chart);
      setTimeout(() =>
        document.querySelector('.natal-report')?.scrollIntoView({ behavior: 'smooth' }),
      );
    } catch (e) {
      this.error.set(e instanceof Error ? e.message : 'Помилка обчислення.');
    } finally {
      this.busy.set(false);
    }
  }
  print() {
    window.print();
  }
}
