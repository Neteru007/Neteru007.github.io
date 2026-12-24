import { Injectable } from '@angular/core';
import { KemetText } from './kemet.data';

export interface KemetIndexEntry {
  slug: string;
  group: string;
  title: string;
  lines: number;
  first: string;
}

/** Loads the larger text collection from static files, only when it is opened. */
@Injectable({ providedIn: 'root' })
export class KemetArchiveService {
  list(): Promise<KemetIndexEntry[]> {
    return this.load<KemetIndexEntry[]>('index');
  }

  text(slug: string): Promise<KemetText & { group: string }> {
    return this.load<KemetText & { group: string }>(slug);
  }

  private async load<T>(name: string): Promise<T> {
    const response = await fetch(`/catalogues/kemet/${encodeURIComponent(name)}.json`);
    if (!response.ok) throw new Error(`Kemet text ${name}: ${response.status}`);
    return (await response.json()) as T;
  }
}
