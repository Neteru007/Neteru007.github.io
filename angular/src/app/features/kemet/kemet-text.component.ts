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
  CRITICAL_MARKS,
  CopyPart,
  DEFAULT_SETTINGS,
  FILTER_ORDER,
  MODE_INFO,
  REFERENCE_LABELS,
  ReaderFlag,
  ReaderSettings,
  SETTING_LABELS,
  STATUS_INFO,
  TRANSLITERATION_MODES,
  TransliterationMode,
  copyText,
  countStatuses,
  parseSettings,
  toggleFilter,
  visibleVerses,
} from './kemet-view';
import { kemetCards } from './kemet.cards';
import { loadMessage } from './kemet.loader';
import { EgyptianVerse, GlyphStatus, KemetText } from './kemet.models';

const STORAGE_KEY = 'kemet-reader';

function readSettings(): ReaderSettings {
  try {
    return parseSettings(localStorage.getItem(STORAGE_KEY));
  } catch {
    return { ...DEFAULT_SETTINGS };
  }
}

/** Scrolls once the list is rendered, and again if the hieroglyph font then moves the lines. */
function scrollToLine(line: number): () => void {
  const stop = new AbortController();
  const scroll = () => {
    if (!stop.signal.aborted)
      document.getElementById(`line-${line}`)?.scrollIntoView({ block: 'center' });
  };
  // The reader's own scrolling always wins.
  for (const event of ['wheel', 'touchmove', 'keydown'])
    addEventListener(event, () => stop.abort(), { signal: stop.signal, passive: true });
  setTimeout(() => {
    scroll();
    void document.fonts.ready.then(() => {
      scroll();
      stop.abort();
    });
  });
  return () => stop.abort();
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
  readonly filters = FILTER_ORDER;
  readonly modes = TRANSLITERATION_MODES;
  readonly modeInfo = MODE_INFO;
  readonly marks = CRITICAL_MARKS;
  readonly referenceLabels = REFERENCE_LABELS;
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
  readonly verses = computed(() =>
    visibleVerses(this.text()?.lines ?? [], this.settings(), this.selectedLine()),
  );
  readonly counts = computed(() => countStatuses(this.text()?.lines ?? []));
  readonly filterSummary = computed(
    () =>
      this.settings()
        .filter.map((status) => STATUS_INFO[status].label)
        .join(', ') || 'Усі рядки',
  );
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
      onCleanup(scrollToLine(line));
    });
  }

  retry(): void {
    this.stored.reload();
  }

  toggle(flag: ReaderFlag, value: boolean): void {
    this.save({ ...this.settings(), [flag]: value });
  }

  /** Choosing a mode is a request to see the transliteration, so it is switched on too. */
  chooseMode(transliterationMode: TransliterationMode): void {
    this.save({ ...this.settings(), transliterationMode, transliteration: true });
  }

  resize(value: string): void {
    this.save({ ...this.settings(), glyphSize: Number(value) });
  }

  filterBy(status: GlyphStatus | null): void {
    const filter = status ? toggleFilter(this.settings().filter, status) : [];
    this.save({ ...this.settings(), filter });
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
      await navigator.clipboard.writeText(
        copyText(text, verses, parts, withSources, this.settings().transliterationMode),
      );
      this.copied.set('Скопійовано.');
    } catch {
      this.copied.set('Не вдалося скопіювати.');
    }
  }
}
