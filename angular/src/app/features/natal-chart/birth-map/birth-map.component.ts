import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  ViewEncapsulation,
  afterRenderEffect,
  inject,
  input,
  output,
  signal,
  viewChild,
} from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import type { CircleMarker, LeafletMouseEvent, Map as LeafletMap } from 'leaflet';
import type { CityOption } from '../../planetary-calendar/city.service';
import { PlaceService, Point } from './place.service';

/** Choosing the birth place on a map or by the current position. Leaflet loads on first use. */
@Component({
  selector: 'mg-birth-map',
  imports: [MatButtonModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './birth-map.component.html',
  styleUrl: './birth-map.component.css',
  // Leaflet builds its own elements, so its stylesheet cannot be scoped to this template.
  encapsulation: ViewEncapsulation.None,
})
export class BirthMapComponent {
  private readonly places = inject(PlaceService);
  readonly center = input.required<Point>();
  readonly picked = output<CityOption>();

  readonly open = signal(false);
  readonly status = signal('');
  private readonly host = viewChild<ElementRef<HTMLElement>>('map');
  private map: LeafletMap | undefined;
  private marker: CircleMarker | undefined;
  private request: AbortController | undefined;
  private destroyed = false;

  constructor() {
    afterRenderEffect(() => {
      const host = this.host()?.nativeElement;
      const center = this.center();
      if (host) void this.show(host, center);
    });
    inject(DestroyRef).onDestroy(() => {
      this.destroyed = true;
      this.request?.abort();
      this.map?.remove();
    });
  }

  toggle(): void {
    if (this.open()) {
      this.map?.remove();
      this.map = this.marker = undefined;
    }
    this.open.update((open) => !open);
  }

  locate(): void {
    if (!navigator.geolocation) {
      this.status.set('Геолокація недоступна у цьому браузері.');
      return;
    }
    this.status.set('Очікуємо дозвіл на геолокацію…');
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => void this.choose({ lat: coords.latitude, lon: coords.longitude }),
      () => this.status.set('Не вдалося отримати місцезнаходження.'),
      { timeout: 12000 },
    );
  }

  private async show(host: HTMLElement, center: Point): Promise<void> {
    const leaflet = await import('leaflet').catch(() => null);
    if (!leaflet) {
      this.status.set('Не вдалося завантажити карту.');
      return;
    }
    // The map may have been closed, or already drawn, while the library was loading.
    if (this.destroyed || !host.isConnected) return;
    // Leaflet is a CommonJS package: bundlers expose it as the default export.
    const L = (leaflet as unknown as { default?: typeof leaflet }).default ?? leaflet;
    const at: [number, number] = [center.lat, center.lon];
    if (!this.map) {
      this.map = L.map(host, { scrollWheelZoom: false }).setView(at, 9);
      L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenStreetMap contributors',
        maxZoom: 19,
      }).addTo(this.map);
      this.map.on('click', ({ latlng }: LeafletMouseEvent) => {
        const point = latlng.wrap();
        void this.choose({ lat: point.lat, lon: point.lng });
      });
      this.marker = L.circleMarker(at, { radius: 9 }).addTo(this.map);
      return;
    }
    this.map.setView(at);
    this.marker?.setLatLng(at);
  }

  private async choose(point: Point): Promise<void> {
    this.request?.abort();
    const request = (this.request = new AbortController());
    this.status.set('Визначаємо місто за точкою на карті…');
    try {
      const city = await this.places.at(point, request.signal);
      if (request.signal.aborted) return;
      this.status.set(`Обрано: ${city.label} · ${city.tz}`);
      this.picked.emit(city);
    } catch (error) {
      if (!request.signal.aborted)
        this.status.set(error instanceof Error ? error.message : 'Помилка вибору на карті.');
    }
  }
}
