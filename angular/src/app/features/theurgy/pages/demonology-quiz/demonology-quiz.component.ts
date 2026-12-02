import {
  ChangeDetectionStrategy,
  Component,
  computed,
  effect,
  inject,
  signal,
} from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { AuthService } from '../../../../core/auth/auth.service';
import { DemonologyBadge, DemonologyBadgeService } from './demonology-badge.service';
import { demonologyQuestions } from './questions';

type BadgeState =
  | { status: 'loading' | 'error' | 'empty' }
  | { status: 'ready'; badge: DemonologyBadge };

@Component({
  standalone: true,
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './demonology-quiz.component.html',
  styleUrl: './demonology-quiz.component.css',
})
export default class DemonologyQuizComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly service = inject(DemonologyBadgeService);
  readonly verification = this.route.snapshot.routeConfig?.path === 'demonology/badge/:badgeId';
  readonly auth = this.verification ? null : inject(AuthService);
  private readonly params = toSignal(this.route.paramMap, {
    initialValue: this.route.snapshot.paramMap,
  });
  private readonly userId = computed(() => this.auth?.user()?.id);
  private readonly dateFormat = new Intl.DateTimeFormat('uk-UA', {
    timeZone: 'Europe/Kyiv',
    dateStyle: 'long',
  });
  readonly questions = demonologyQuestions;
  readonly state = signal<BadgeState>({ status: 'loading' });
  readonly score = signal<number | null>(null);
  readonly submitting = signal(false);
  readonly error = signal('');
  readonly shareMessage = signal('');
  private readonly reload = signal(0);

  readonly shareUrl = computed(() => {
    const state = this.state();
    if (state.status !== 'ready') return '';
    const path = this.router.serializeUrl(
      this.router.createUrlTree(['/demonology/badge', state.badge.badge_id]),
    );
    return new URL('/#' + path, location.origin).href;
  });

  constructor() {
    effect((onCleanup) => {
      this.reload();
      const id = this.params().get('badgeId');
      const userId = this.userId();
      if (!id && !userId && this.auth?.loading()) {
        this.state.set({ status: 'loading' });
        return;
      }
      if (this.verification && (!id || !/^[\da-f]{8}(?:-[\da-f]{4}){3}-[\da-f]{12}$/i.test(id))) {
        this.state.set({ status: 'empty' });
        return;
      }
      if (!id && !userId) {
        this.state.set({ status: 'empty' });
        return;
      }

      this.state.set({ status: 'loading' });
      let active = true;
      onCleanup(() => {
        active = false;
      });
      const request = id ? this.service.verify(id) : this.service.mine();
      void request.then(
        (badge) => {
          if (active) this.state.set(badge ? { status: 'ready', badge } : { status: 'empty' });
        },
        () => {
          if (active) this.state.set({ status: 'error' });
        },
      );
    });
  }

  retryLoad() {
    this.reload.update((count) => count + 1);
    if (this.auth?.error()) void this.auth.refresh().catch(() => {});
  }

  async submit(event: SubmitEvent, form: HTMLFormElement) {
    event.preventDefault();
    const user = this.auth?.user();
    if (!user || this.submitting()) return;
    const fields = new FormData(form);
    const name = String(fields.get('badge-name') ?? '').trim();
    if (!name) {
      this.error.set('Вкажіть ім’я або псевдонім для бейджа.');
      return;
    }

    const answers = this.questions.map((_, index) => Number(fields.get('question-' + index) ?? -1));
    this.submitting.set(true);
    this.error.set('');
    this.score.set(null);
    try {
      const result = await this.service.submit(answers, name);
      if (this.auth?.user()?.id !== user.id) return;
      if (result.badge_id !== null) {
        this.state.set({ status: 'ready', badge: result });
      } else {
        this.score.set(result.score);
      }
    } catch {
      this.error.set('Не вдалося перевірити відповіді. Спробуйте ще раз.');
    } finally {
      this.submitting.set(false);
    }
  }

  issuedDate(issuedAt: string) {
    return this.dateFormat.format(new Date(issuedAt));
  }

  async copyLink(field: HTMLInputElement) {
    try {
      await navigator.clipboard.writeText(field.value);
      this.shareMessage.set('Посилання скопійовано.');
    } catch {
      field.focus();
      field.select();
      this.shareMessage.set('Посилання виділено. Скопіюйте його вручну.');
    }
  }
}
