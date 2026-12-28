import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { serviceContacts } from '../../core/config/contacts';
import { guides } from './data/guides';
import type { Guide } from './guide.models';

@Component({
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './guide.component.html',
  styleUrl: './guide.component.css',
})
export default class GuideComponent {
  private readonly router = inject(Router);
  /** Bound from the route data. */
  readonly guide = input.required<Guide>();
  readonly contacts = serviceContacts;

  readonly externalAction = computed(() => this.guide().href?.startsWith('https:') ?? false);
  readonly related = computed(() => guides.filter((other) => other.slug !== this.guide().slug));
  readonly sections = computed(() =>
    this.guide().sections.map((section) => ({
      heading: section.heading,
      paragraphs: [section.text ?? []].flat(),
      steps: section.steps ?? [],
      links: [
        ...(section.links ?? []),
        ...(section.link && section.label ? [{ href: section.link, label: section.label }] : []),
      ],
    })),
  );

  /** Parsed, so that a link may carry a fragment such as /#library. */
  url(href: string) {
    return this.router.parseUrl(href);
  }
}
