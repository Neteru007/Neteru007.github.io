import {
  ChangeDetectionStrategy,
  Component,
  computed,
  effect,
  inject,
  resource,
  signal,
} from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { MatButtonModule } from '@angular/material/button';
import { Title } from '@angular/platform-browser';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { KemetArchiveService } from './kemet-archive.service';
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
  private readonly archive = inject(KemetArchiveService);
  private readonly slug = computed(() => this.params()?.get('slug') ?? '');
  private readonly featured = computed(() => kemetTexts.find((t) => t.slug === this.slug()));
  private readonly stored = resource({
    params: () => (this.featured() ? undefined : this.slug() || undefined),
    loader: ({ params }) => this.archive.text(params),
  });
  readonly loading = computed(() => this.stored.isLoading());
  readonly text = computed(
    () => this.featured() ?? (this.stored.hasValue() ? this.stored.value() : undefined),
  );
  readonly label = computed(() => {
    const item = this.text();
    if (!item) return '';
    return item.deity || ('group' in item ? String(item.group) : '');
  });
  readonly hasSigns = computed(() => !!this.text()?.lines.some((line) => line.egy));
  private readonly title = inject(Title);
  constructor() {
    effect(() =>
      this.title.setTitle(
        (this.text()?.title || (this.loading() ? 'Завантаження' : 'Текст не знайдено')) +
          ' — magic_gallery',
      ),
    );
  }
}
