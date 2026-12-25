import { Injectable } from '@angular/core';
import { loadJson } from './kemet.loader';
import { KemetIndexEntry, KemetText, parseIndex, parseText } from './kemet.models';

/** The only loader of library files. Successful results are cached for the session. */
@Injectable({ providedIn: 'root' })
export class KemetLibraryService {
  private readonly cache = new Map<string, Promise<unknown>>();

  index(): Promise<KemetIndexEntry[]> {
    return this.load('index', parseIndex);
  }

  text(slug: string): Promise<KemetText> {
    return this.load(slug, parseText);
  }

  private load<T>(name: string, parse: (value: unknown) => T): Promise<T> {
    let pending = this.cache.get(name) as Promise<T> | undefined;
    if (!pending) {
      const url = `/catalogues/kemet/${encodeURIComponent(name)}.json`;
      pending = loadJson(url, parse, (address) => fetch(address));
      this.cache.set(name, pending);
      // Failures are not cached, so that retrying really asks again.
      pending.catch(() => this.cache.delete(name));
    }
    return pending;
  }
}
