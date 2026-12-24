import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { Chart, norm } from '../natal-engine';
import { BODY_SYMBOLS, SIGNS } from '../symbols';

const C = 300;

@Component({
  selector: 'mg-natal-wheel',
  templateUrl: './wheel.component.html',
  styleUrl: './wheel.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class NatalWheelComponent {
  chart = input.required<Chart>();

  /** ASC sits on the left and the zodiac runs counterclockwise. */
  private point(longitude: number, radius: number) {
    const a = ((longitude - this.chart().asc) * Math.PI) / 180;
    return { x: C - radius * Math.cos(a), y: C + radius * Math.sin(a) };
  }
  private line(a: number, r1: number, b: number, r2: number) {
    const p = this.point(a, r1),
      q = this.point(b, r2);
    return { x1: p.x, y1: p.y, x2: q.x, y2: q.y };
  }

  signs = computed(() =>
    SIGNS.map((s, i) => ({
      ...s,
      element: i % 4,
      border: this.line(i * 30, 250, i * 30, 290),
      at: this.point(i * 30 + 15, 270),
    })),
  );
  ticks = computed(() =>
    Array.from({ length: 72 }, (_, i) => this.line(i * 5, 250, i * 5, i % 2 ? 246 : 242)),
  );
  houses = computed(() =>
    this.chart().cusps.map((cusp, i, all) => ({
      number: i + 1,
      axis: i % 3 === 0,
      line: this.line(cusp, 110, cusp, 250),
      at: this.point(cusp + norm(all[(i + 1) % 12] - cusp) / 2, 122),
    })),
  );
  axes = computed(() => {
    const { asc, mc } = this.chart();
    return [
      { name: 'ASC', at: this.point(asc, 297) },
      { name: 'MC', at: this.point(mc, 297) },
    ];
  });
  planets = computed(() => {
    const sorted = [...this.chart().bodies].sort((a, b) => a.longitude - b.longitude);
    // Spread crowded glyphs apart; each keeps a leader line to its true position.
    const shown = sorted.map((b) => b.longitude);
    const gap = 9;
    for (let pass = 0; pass < 60; pass++)
      for (let i = 0; i < shown.length; i++) {
        const j = (i + 1) % shown.length;
        const space = norm(shown[j] - shown[i]);
        if (space < gap || space > 360 - gap) {
          const push = (gap - (space > 180 ? space - 360 : space)) / 2;
          shown[i] = norm(shown[i] - push);
          shown[j] = norm(shown[j] + push);
        }
      }
    return sorted.map((b, i) => ({
      name: b.name,
      symbol: BODY_SYMBOLS[b.name],
      retrograde: b.retrograde,
      degree: `${Math.floor(b.longitude % 30)}°`,
      tick: this.line(b.longitude, 250, b.longitude, 240),
      leader: this.line(b.longitude, 240, shown[i], 229),
      at: this.point(shown[i], 214),
      degreeAt: this.point(shown[i], 188),
      dot: this.point(b.longitude, 108),
    }));
  });
  aspects = computed(() => {
    const at = new Map(this.chart().bodies.map((b) => [b.name, b.longitude]));
    return this.chart().aspects.map((a) => ({
      key: a.a + a.b,
      tone:
        a.name === 'Трин' || a.name === 'Секстиль'
          ? 'soft'
          : a.name === 'Квадрат' || a.name === 'Опозиція'
            ? 'hard'
            : 'joined',
      line: this.line(at.get(a.a)!, 108, at.get(a.b)!, 108),
    }));
  });
}
