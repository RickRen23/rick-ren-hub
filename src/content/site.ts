export type SocialLink = {
  label: string;
  href: string;
};

export const siteConfig = {
  name: "Rick Ren",
  title: "Rick Ren",
  description: "Notes on mathematics, logic, and the long way around.",
  url: "https://rickren23.github.io/rick-ren-hub/",
  github: "https://github.com/rickren23",
  notebook: "https://rickren23.github.io/Rick-s-Math-Note/",
  location: "Somewhere under the same sky",
  nav: [] as { label: string; href: string }[],
  socials: [] as SocialLink[],
  copyrightYear: 2026,
};
