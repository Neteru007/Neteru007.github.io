import { MatButtonModule } from '@angular/material/button';
import { ChangeDetectionStrategy, Component, computed, input, signal } from '@angular/core';
import { DatePipe, DecimalPipe, NgTemplateOutlet } from '@angular/common';
import { surroundings } from '../domain/connections';
import { Center, Chart } from '../domain/models';
import { CENTER_INFO, CHANNELS } from '../data/channels';
import { GATES } from '../data/gates';
import { TYPES, AUTHORITIES, LINES, PROFILES, DEFINITIONS } from '../data/interpretations';
import { CENTER_GUIDE, CHANNEL_CHALLENGES, GATE_KEYNOTES } from '../data/details';
import { GATE_BIRTHDAYS } from '../data/gate-birthdays';
import { CHANNEL_PLAIN, GATE_PLAIN } from '../data/plain';
import BodygraphComponent from '../bodygraph/bodygraph.component';
@Component({
  selector: 'mg-design-report',
  imports: [MatButtonModule, DatePipe, DecimalPipe, NgTemplateOutlet, BodygraphComponent],
  templateUrl: './report.component.html',
  styleUrl: './report.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class ReportComponent {
  chart = input.required<Chart>();
  tabs = ['Ви', 'Центри', 'Канали й ворота', 'Оточення'];
  tab = signal(0);
  types = TYPES;
  authorities = AUTHORITIES;
  lines = LINES;
  profiles = PROFILES;
  definitions = DEFINITIONS;
  gateInfo = GATES;
  centerInfo = CENTER_INFO;
  centers = Object.entries(CENTER_INFO).map(([id, info]) => ({ id: id as Center, ...info }));
  surroundings = computed(() => surroundings(this.chart().gates, this.chart().groups));
  profile = computed(() => this.chart().profile.split('/').map(Number));
  centerDefined(id: string) {
    return this.chart().centers.some((c) => c === id);
  }
  centerStatus(id: string) {
    if (this.centerDefined(id)) return 'Визначений';
    const activated = CHANNELS.some((c) =>
      c.centers.some((center, i) => center === id && this.chart().gates.includes(c.gates[i])),
    );
    return activated ? 'Невизначений · з активаціями' : 'Повністю відкритий';
  }
  sourceOf(gate: number) {
    const p = this.chart().personality.some((a) => a.gate === gate),
      d = this.chart().design.some((a) => a.gate === gate);
    return p && d ? 'Особистість + Дизайн' : p ? 'Особистість' : 'Дизайн';
  }
  isHanging(gate: number) {
    return !this.chart().channels.some((c) => c.gates.includes(gate));
  }
  keynotes = GATE_KEYNOTES;
  about = GATE_PLAIN;
  story(gates: readonly number[]) {
    return CHANNEL_PLAIN[[...gates].sort((a, b) => a - b).join('-')];
  }
  birthdays = GATE_BIRTHDAYS;
  guide = CENTER_GUIDE;
  challenge(gates: readonly number[]) {
    return CHANNEL_CHALLENGES[[...gates].sort((a, b) => a - b).join('-')];
  }
  /** Channels with exactly one activated gate: which side is present and which gate is missing. */
  openChannels = computed(() => {
    const active = this.chart().gates;
    return CHANNELS.filter((c) => active.includes(c.gates[0]) !== active.includes(c.gates[1])).map(
      (c) => {
        const i = active.includes(c.gates[0]) ? 0 : 1;
        return {
          name: c.name,
          text: c.text,
          gates: c.gates,
          has: c.gates[i],
          from: c.centers[i],
          missing: c.gates[1 - i],
          to: c.centers[1 - i],
        };
      },
    );
  });
  closedChannels = computed(() =>
    CHANNELS.filter((c) => !c.gates.some((g) => this.chart().gates.includes(g))),
  );
  inactiveGates = computed(() =>
    Object.keys(GATE_KEYNOTES)
      .map(Number)
      .filter((g) => !this.chart().gates.includes(g)),
  );
  print() {
    // Folded lists must be part of the printed report.
    document.querySelectorAll<HTMLDetailsElement>('mg-design-report details').forEach((d) => {
      d.open = true;
    });
    window.print();
  }
}
