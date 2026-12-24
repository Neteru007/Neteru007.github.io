import { Component, computed, signal } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { EGYPTIAN_WORDS } from './data/egyptian';
import { headword, translate } from './translate';

@Component({
  selector: 'mg-translator',
  imports: [MatButtonModule, MatFormFieldModule, MatInputModule],
  templateUrl: './translator.component.html',
  styleUrl: './translator.component.css',
})
export default class TranslatorComponent {
  private readonly words = EGYPTIAN_WORDS.filter((word) => !word.plural);
  readonly examples = ['Життя і любов', 'Мій дім', 'Добрий день', 'Великий бог Ра'];
  readonly groups = [...new Set(this.words.map((word) => word.group))].map((name) => ({
    name,
    words: this.words
      .filter((word) => word.group === name)
      .map((word) => ({
        signs: word.signs,
        label: headword(word),
      })),
  }));
  readonly total = this.words.length;

  readonly text = signal('');
  readonly pieces = computed(() => translate(this.text()));
  readonly line = computed(() =>
    this.pieces()
      .map((piece) => piece.signs)
      .filter(Boolean)
      .join(' '),
  );
  readonly copied = signal(false);

  set(value: string): void {
    this.text.set(value);
    this.copied.set(false);
  }

  add(word: string): void {
    this.set(`${this.text()} ${word}`.trim());
  }

  async copy(): Promise<void> {
    try {
      await navigator.clipboard.writeText(this.line());
      this.copied.set(true);
    } catch {
      this.copied.set(false);
    }
  }
}
