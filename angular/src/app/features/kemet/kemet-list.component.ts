import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  resource,
  signal,
} from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { RouterLink } from '@angular/router';
import { KemetLibraryService } from './kemet-library.service';
import { kemetCards } from './kemet.cards';
import { loadMessage } from './kemet.loader';

const GROUPS = ['Осіріс і потойбіччя', 'Ра і сонце', 'Атон', 'Боги', 'Цар і боги', 'Інше'];

@Component({
  standalone: true,
  imports: [RouterLink, MatButtonModule, MatFormFieldModule, MatInputModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './kemet-list.component.html',
  styleUrl: './kemet-text.component.css',
})
export default class KemetListComponent {
  private readonly library = inject(KemetLibraryService);
  readonly featured = kemetCards;
  readonly query = signal('');
  readonly index = resource({ loader: () => this.library.index() });
  readonly error = computed(() => (this.index.error() ? loadMessage(this.index.error()) : ''));
  readonly groups = computed(() => {
    if (!this.index.hasValue()) return [];
    const q = this.query().trim().toLocaleLowerCase('uk');
    const found = this.index
      .value()
      .filter((t) => !t.featured)
      .filter((t) => `${t.title} ${t.group} ${t.first}`.toLocaleLowerCase('uk').includes(q));
    return GROUPS.map((name) => ({ name, texts: found.filter((t) => t.group === name) })).filter(
      (group) => group.texts.length,
    );
  });
}
