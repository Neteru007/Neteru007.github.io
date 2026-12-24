import { ChangeDetectionStrategy, Component, computed, input, signal } from '@angular/core';
import { GLOSSARY, PLANETS } from '../data/beginner';
import { CENTER_INFO, CHANNELS } from '../data/channels';
import { Activation, Center, Chart } from '../domain/models';
import ExplainComponent, { Selection } from '../explain/explain.component';
import { CENTER_SHAPES, GATE_POINTS, channelHalves } from './geometry';

type Source = 'both' | 'personality' | 'design' | 'inactive';

const SYMBOLS: Record<string, string> = {
  Сонце: '☉',
  Земля: '⊕',
  'Північний вузол': '☊',
  'Південний вузол': '☋',
  Місяць: '☽',
  Меркурій: '☿',
  Венера: '♀',
  Марс: '♂',
  Юпітер: '♃',
  Сатурн: '♄',
  Уран: '♅',
  Нептун: '♆',
  Плутон: '♇',
};

@Component({
  selector: 'mg-bodygraph',
  imports: [ExplainComponent],
  templateUrl: './bodygraph.component.html',
  styleUrl: './bodygraph.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class BodygraphComponent {
  chart = input.required<Chart>();
  selected = signal<Selection | null>(null);
  glossary = GLOSSARY;
  planets = PLANETS;
  private readonly source = computed(() => {
    const p = new Set(this.chart().personality.map((a) => a.gate));
    const d = new Set(this.chart().design.map((a) => a.gate));
    return (gate: number): Source =>
      p.has(gate) ? (d.has(gate) ? 'both' : 'personality') : d.has(gate) ? 'design' : 'inactive';
  });
  columns = computed(() => {
    const rows = (list: Activation[]) =>
      list.map((a) => ({ ...a, symbol: SYMBOLS[a.planet] ?? '' }));
    return [
      { key: 'design', title: 'Дизайн', rows: rows(this.chart().design) },
      { key: 'personality', title: 'Особистість', rows: rows(this.chart().personality) },
    ];
  });
  centers = computed(() =>
    (Object.keys(CENTER_SHAPES) as Center[]).map((id) => ({
      id,
      shape: CENTER_SHAPES[id],
      name: CENTER_INFO[id].name,
      defined: this.chart().centers.includes(id),
    })),
  );
  halves = computed(() =>
    CHANNELS.flatMap((channel) => {
      const [a, b] = channel.gates;
      const label = `${a}–${b} · ${channel.name}`;
      return channelHalves(a, b).map((path, i) => ({
        key: `${a}-${b}-${i}`,
        label,
        gates: channel.gates,
        path,
        source: this.source()(channel.gates[i]),
      }));
    }),
  );
  gates = computed(() =>
    Object.entries(GATE_POINTS).map(([gate, [x, y]]) => ({
      gate: +gate,
      x,
      y,
      source: this.source()(+gate),
    })),
  );
}
