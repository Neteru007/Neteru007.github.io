import { Injectable } from '@angular/core';
import { Location } from './domain/astro';

export const presetCities: Location[] = [
  { name: 'Київ', lat: 50.4501, lon: 30.5234, tz: 'Europe/Kyiv' },
  { name: 'Львів', lat: 49.8397, lon: 24.0297, tz: 'Europe/Kyiv' },
  { name: 'Варшава', lat: 52.2297, lon: 21.0122, tz: 'Europe/Warsaw' },
  { name: 'Лондон', lat: 51.5074, lon: -0.1278, tz: 'Europe/London' },
  { name: 'Нью-Йорк', lat: 40.7128, lon: -74.006, tz: 'America/New_York' },
];
type Result = {
  name: string;
  admin1?: string;
  country?: string;
  latitude: number;
  longitude: number;
  timezone?: string;
};
export type CityOption = Location & { label: string };

@Injectable({ providedIn: 'root' })
export class CityService {
  local(query: string): CityOption[] {
    const q = query.trim().toLocaleLowerCase('uk');
    return presetCities
      .filter((c) => c.name.toLocaleLowerCase('uk').includes(q))
      .map((c) => ({ ...c, label: c.name }));
  }
  async search(query: string, signal: AbortSignal): Promise<CityOption[]> {
    const url = new URL('https://geocoding-api.open-meteo.com/v1/search');
    url.search = new URLSearchParams({
      name: query,
      count: '8',
      language: 'uk',
      format: 'json',
    }).toString();
    const response = await fetch(url, { signal });
    if (!response.ok) throw new Error('Пошук міст недоступний');
    const data = (await response.json()) as { results?: Result[] };
    const local = this.local(query);
    const remote = (data.results ?? [])
      .filter((r) => r.timezone)
      .map((r) => ({
        name: r.name,
        label: [r.name, r.admin1, r.country].filter(Boolean).join(', '),
        lat: r.latitude,
        lon: r.longitude,
        tz: r.timezone!,
      }))
      .filter((r) => !local.some((l) => l.name === r.name && Math.abs(l.lat - r.lat) < 0.05));
    return [...local, ...remote].slice(0, 9);
  }
}
