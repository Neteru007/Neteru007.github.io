import {
  ChangeDetectionStrategy,
  Component,
  computed,
  effect,
  inject,
  signal,
} from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { MatButtonModule } from '@angular/material/button';
import { Title } from '@angular/platform-browser';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { kemetTexts } from './kemet.data';

@Component({
  standalone: true,
  imports: [RouterLink, MatButtonModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './kemet-text.component.html',
  styleUrl: './kemet-text.component.css',
})
export default class KemetTextComponent {
  private readonly params = toSignal(inject(ActivatedRoute).paramMap);
  readonly all = kemetTexts;
  readonly showTranslit = signal(false);
  readonly text = computed(() => kemetTexts.find((t) => t.slug === this.params()?.get('slug')));
  readonly hasSigns = computed(() => !!this.text()?.lines.some((line) => line.egy));
  private readonly title = inject(Title);
  constructor() {
    effect(() =>
      this.title.setTitle((this.text()?.title || 'Текст не знайдено') + ' — magic_gallery'),
    );
  }
}
