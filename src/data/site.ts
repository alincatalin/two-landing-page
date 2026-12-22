export type Author = { name: string; role: string; bio: string; sameAs: string[] };

// The person who signs the posts. While null, posts stay signed "the Two team".
export const author: Author | null = null as Author | null;

export const site = {
  name: 'Two',
  url: 'https://trytwo.app',
  tagline: 'Drink less. Not never.',
  description: 'Two helps you drink less without quitting: two drinks, two days a week, never back to back.',
  appStore: 'https://apps.apple.com/app/two-drink-less-tracker/id6756267811',
  // App Store Connect provider token (pt). Without it Apple ignores the ct campaign tag on store links.
  appStoreProviderToken: '127837885',
  playStore: 'https://play.google.com/store/apps/details?id=co.betafocus.two',
  appStoreId: '6756267811',
  email: 'contact@trytwo.app',
  twitter: '@trytwoapp',
  // Flip to true when Together (groups) is live in the stores.
  togetherLive: false,
};
