import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { Birth, readingEntries } from '../domain/entries';
import { EntryListComponent } from '../entry-list/entry-list.component';
import type { Chart } from '../natal-engine';

@Component({
  selector: 'mg-natal-reading',
  imports: [EntryListComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './natal-reading.component.html',
  styleUrl: './natal-reading.component.css',
})
export class NatalReadingComponent {
  readonly chart = input.required<Chart>();
  readonly birth = input.required<Birth>();
  readonly entries = computed(() => readingEntries(this.chart()));
}
