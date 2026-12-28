import { Injectable, inject } from '@angular/core';
import { CityOption, CityService } from '../../planetary-calendar/city.service';

export type Point = { lat: number; lon: number };
type Address = Partial<
  Record<'city' | 'town' | 'village' | 'municipality' | 'hamlet' | 'county', string>
>;

/** Finds the settlement under a point. Its time zone is accepted only from a nearby match. */
@Injectable({ providedIn: 'root' })
export class PlaceService {
  private readonly cities = inject(CityService);

  async at(point: Point, signal: AbortSignal): Promise<CityOption> {
    const url = new URL('https://nominatim.openstreetmap.org/reverse');
    url.search = new URLSearchParams({
      format: 'jsonv2',
      lat: String(point.lat),
      lon: String(point.lon),
      zoom: '10',
      addressdetails: '1',
      'accept-language': 'uk',
    }).toString();
    const response = await fetch(url, { signal });
    if (!response.ok) throw new Error('Не вдалося отримати назву міста.');
    const found = (await response.json()) as { name?: string; address?: Address };
    const a = found.address ?? {};
    const name =
      a.city ?? a.town ?? a.village ?? a.municipality ?? a.hamlet ?? a.county ?? found.name;
    if (!name) throw new Error('Місто не знайдено для цієї точки.');
    const nearest = (await this.cities.search(name, signal))
      .map((city) => ({ city, distance: distance(point, city) }))
      .sort((x, y) => x.distance - y.distance)[0];
    if (!nearest || nearest.distance > 1)
      throw new Error(
        `Знайдено «${name}», але часовий пояс не підтверджено. Введіть назву в пошук і виберіть місто зі списку.`,
      );
    return nearest.city;
  }
}
/** Squared distance in degrees of latitude: enough to tell neighbours from namesakes. */
function distance(a: Point, b: Point): number {
  return (a.lat - b.lat) ** 2 + ((a.lon - b.lon) * Math.cos((a.lat * Math.PI) / 180)) ** 2;
}
