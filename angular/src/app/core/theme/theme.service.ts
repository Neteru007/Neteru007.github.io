import { DOCUMENT } from '@angular/common';
import { Injectable, inject, signal } from '@angular/core';

const key = 'site-theme';

/** Light or dark for the whole site: the saved choice, otherwise the system setting. */
@Injectable({ providedIn: 'root' })
export class ThemeService {
  private readonly root = inject(DOCUMENT).documentElement;
  readonly dark = signal(this.initial());

  constructor() {
    this.apply();
  }
  toggle() {
    this.dark.update((v) => !v);
    this.apply();
    try {
      localStorage.setItem(key, this.dark() ? 'dark' : 'light');
    } catch {
      // Storage may be blocked; the choice then lasts for this visit only.
    }
  }
  private apply() {
    this.root.classList.toggle('theme-dark', this.dark());
    this.root.classList.toggle('theme-light', !this.dark());
  }
  private initial() {
    try {
      const saved = localStorage.getItem(key);
      if (saved) return saved === 'dark';
    } catch {
      // Fall through to the system setting.
    }
    return matchMedia('(prefers-color-scheme: dark)').matches;
  }
}
