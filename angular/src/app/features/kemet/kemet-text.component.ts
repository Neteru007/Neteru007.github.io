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
import { KemetLibraryService } from './kemet-library.service';
import {
  CopyPart,
  DEFAULT_SETTINGS,
  ReaderFlag,
  ReaderSettings,
  SETTING_LABELS,
  STATUS_INFO,
  copyText,
  parseSettings,
  visibleVerses,
} from './kemet-view';
import { kemetCards } from './kemet.cards';
import { loadMessage } from './kemet.loader';
import { EgyptianVerse, KemetText } from './kemet.models';

const STORAGE_KEY = 'kemet-reader';

function readSettings(): ReaderSettings {
  try {
    return parseSettings(localStorage.getItem(STORAGE_KEY));
  } catch {
    return { ...DEFAULT_SETTINGS };
  }
}

@Component({
  standalone: true,
  imports: [RouterLink, MatButtonModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './kemet-text.component.html',
  styleUrl: './kemet-text.component.css',
})
export default class KemetTextComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly params = toSignal(this.route.paramMap);
  private readonly query = toSignal(this.route.queryParamMap);
  private readonly library = inject(KemetLibraryService);
  private readonly title = inject(Title);

  readonly others = kemetCards;
  readonly labels = SETTING_LABELS;
  readonly statuses = STATUS_INFO;
  readonly settings = signal(readSettings());
  readonly copied = signal('');

  readonly slug = computed(() => this.params()?.get('slug') ?? '');
  readonly selectedLine = computed(() => Number(this.query()?.get('line')) || 0);
  private readonly stored = resource({
    params: () => this.slug() || undefined,
    loader: ({ params }) => this.library.text(params),
  });
  readonly loading = computed(() => this.stored.isLoading());
  readonly text = computed(() => (this.stored.hasValue() ? this.stored.value() : undefined));
  readonly error = computed(() => (this.stored.error() ? loadMessage(this.stored.error()) : ''));
  readonly verses = computed(() => visibleVerses(this.text()?.lines ?? [], this.settings()));
  readonly unreviewed = computed(
    () => !!this.text()?.lines.some((line) => line.reviewStatus === 'draft'),
  );
  readonly reconstructed = computed(
    () => !!this.text()?.lines.some((line) => line.glyphStatus === 'reconstructed'),
  );

  constructor() {
    effect(() =>
      this.title.setTitle(
        (this.text()?.title || (this.loading() ? 'Завантаження' : 'Текст не знайдено')) +
          ' — magic_gallery',
      ),
    );
    effect((onCleanup) => {
      const line = this.selectedLine();
      if (!line || !this.text()) return;
      // Wait until the list is rendered before scrolling to the requested line.
      const timer = setTimeout(() =>
        document.getElementById(`line-${line}`)?.scrollIntoView({ block: 'center' }),
      );
      onCleanup(() => clearTimeout(timer));
    });
  }

  retry(): void {
    this.stored.reload();
  }

  toggle(flag: ReaderFlag, value: boolean): void {
    this.save({ ...this.settings(), [flag]: value });
  }

  resize(value: string): void {
    this.save({ ...this.settings(), glyphSize: Number(value) });
  }

  private save(settings: ReaderSettings): void {
    this.settings.set(settings);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
    } catch {
      // Private mode: the settings live only until the page is closed.
    }
  }

  async copy(
    text: KemetText,
    verses: readonly EgyptianVerse[],
    parts: readonly CopyPart[],
    withSources = false,
  ): Promise<void> {
    try {
      await navigator.clipboard.writeText(copyText(text, verses, parts, withSources));
      this.copied.set('Скопійовано.');
    } catch {
      this.copied.set('Не вдалося скопіювати.');
    }
  }
}
