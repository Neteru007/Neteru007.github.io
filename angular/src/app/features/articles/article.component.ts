import { Component, ChangeDetectionStrategy, computed, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { articles } from './data/articles.data';
@Component({
  standalone: true,
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './article.component.html',
  styleUrl: './article.component.css',
})
export default class ArticleComponent {
  private readonly params = toSignal(inject(ActivatedRoute).paramMap);
  readonly article = computed(() => articles.find((a) => a.slug === this.params()?.get('slug')));
}
