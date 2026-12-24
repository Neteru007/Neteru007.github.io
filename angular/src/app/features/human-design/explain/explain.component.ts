import { ChangeDetectionStrategy, Component, computed, input, output } from '@angular/core';
import { CENTER_PLAIN, PLANETS } from '../data/beginner';
import { CENTER_INFO, CHANNELS } from '../data/channels';
import { CENTER_GUIDE, CHANNEL_CHALLENGES, GATE_KEYNOTES } from '../data/details';
import { GATE_BIRTHDAYS } from '../data/gate-birthdays';
import { GATES } from '../data/gates';
import { LINES } from '../data/interpretations';
import { CHANNEL_PLAIN, GATE_PLAIN } from '../data/plain';
import { Center, Channel, Chart } from '../domain/models';
import { GATE_CENTERS } from '../bodygraph/geometry';

export type Selection =
  | { kind: 'center'; id: Center }
  | { kind: 'gate'; id: number }
  | { kind: 'channel'; gates: [number, number] };

/** A sheet that explains the tapped part of the bodygraph in everyday words. */
@Component({
  selector: 'mg-explain',
  templateUrl: './explain.component.html',
  styleUrl: './explain.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '(document:keydown.escape)': 'closed.emit()' },
})
export default class ExplainComponent {
  chart = input.required<Chart>();
  selection = input.required<Selection>();
  picked = output<Selection>();
  closed = output<void>();

  gates = GATES;
  keynotes = GATE_KEYNOTES;
  birthdays = GATE_BIRTHDAYS;
  centers = CENTER_INFO;
  plain = CENTER_PLAIN;
  guide = CENTER_GUIDE;
  about = GATE_PLAIN;

  has(gate: number) {
    return this.chart().gates.includes(gate);
  }
  challenge(gates: readonly number[]) {
    return CHANNEL_CHALLENGES[[...gates].sort((a, b) => a - b).join('-')];
  }
  story(gates: readonly number[]) {
    return CHANNEL_PLAIN[[...gates].sort((a, b) => a - b).join('-')];
  }
  /** How many of the channel's two gates the person has: 0, 1 or 2. */
  filled(channel: Channel) {
    return channel.gates.filter((g) => this.has(g)).length;
  }

  center = computed(() => {
    const s = this.selection();
    if (s.kind !== 'center') return null;
    const channels = CHANNELS.filter((c) => c.centers.includes(s.id));
    const gates = Object.entries(GATE_CENTERS)
      .filter(([, center]) => center === s.id)
      .map(([gate]) => +gate)
      .sort((a, b) => a - b);
    const defined = this.chart().centers.includes(s.id);
    return {
      id: s.id,
      info: CENTER_INFO[s.id],
      gates,
      channels,
      defined,
      open: !defined && !gates.some((g) => this.has(g)),
    };
  });

  gate = computed(() => {
    const s = this.selection();
    if (s.kind !== 'gate') return null;
    const activations = (
      [
        ['Особистість', this.chart().personality],
        ['Дизайн', this.chart().design],
      ] as const
    ).flatMap(([side, list]) =>
      list
        .filter((a) => a.gate === s.id)
        .map((a) => ({
          side,
          planet: a.planet,
          line: a.line,
          meaning: PLANETS[a.planet],
          reading: LINES[a.line],
        })),
    );
    const channels = CHANNELS.filter((c) => c.gates.includes(s.id)).map((c) => {
      const partner = c.gates[0] === s.id ? c.gates[1] : c.gates[0];
      return { channel: c, partner };
    });
    return { id: s.id, center: GATE_CENTERS[s.id], activations, channels };
  });

  channel = computed(() => {
    const s = this.selection();
    if (s.kind !== 'channel') return null;
    return CHANNELS.find((c) => c.gates[0] === s.gates[0] && c.gates[1] === s.gates[1]) ?? null;
  });
}
