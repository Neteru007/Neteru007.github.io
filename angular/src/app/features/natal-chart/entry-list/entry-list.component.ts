import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import type { Entry } from '../domain/entries';

@Component({
  selector: 'mg-entry-list',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './entry-list.component.html',
  styleUrl: './entry-list.component.css',
})
export class EntryListComponent {
  readonly entries = input.required<readonly Entry[]>();
}
