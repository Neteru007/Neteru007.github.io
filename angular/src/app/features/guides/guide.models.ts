export type GuideLink = { href: string; label: string };
export type GuideSection = {
  heading: string;
  text?: string | readonly string[];
  steps?: readonly string[];
  link?: string;
  label?: string;
  links?: readonly GuideLink[];
};
/** One search-friendly page. Every guide is drawn by the same component. */
export type Guide = {
  slug: string;
  title: string;
  description: string;
  heading: string;
  intro: string;
  action?: string;
  href?: string;
  contacts?: boolean;
  sections: readonly GuideSection[];
  faqs?: readonly (readonly [question: string, answer: string])[];
  note?: string;
};
