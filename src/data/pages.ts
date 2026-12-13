/**
 * Registry of every guide on the site. One entry = one page = one primary keyword.
 * Drives the header, the footer, the homepage index, related-guide blocks and OG images,
 * so a new page only needs to be added here once.
 */
export type GuideGroup = 'Builds' | 'Class';

export interface Guide {
  /** Route folder name, e.g. `duelist-leveling`. */
  slug: string;
  path: string;
  /** Short label used in the header nav and breadcrumbs. */
  nav: string;
  group: GuideGroup;
  /** The single query this page is written to rank for. */
  keyword: string;
  /** <title>, OG and Twitter title. */
  title: string;
  h1: string;
  description: string;
  /** Card blurb on the homepage index. */
  summary: string;
  /** Natural-language anchor text for footer and related links. */
  linkLabel: string;
  /** Alt text for the page emblem in src/assets/emblems/. */
  emblemAlt: string;
  /** Slugs shown as "related guides" at the bottom of the page. */
  related: string[];
}

export const GUIDES: Guide[] = [
  {
    slug: 'duelist-leveling',
    path: '/duelist-leveling/',
    nav: 'Leveling',
    group: 'Class',
    keyword: 'duelist leveling poe2',
    title: 'Duelist Leveling PoE2: Act-by-Act Guide to Maps (1.0)',
    h1: 'Duelist Leveling in PoE2: Act by Act to Maps',
    description:
      'How to level a Duelist in PoE2 patch 1.0: skills by act and gem tier, weapon swaps, ascendancy points, passives and quest rewards from the beach to maps.',
    summary:
      'The exact gem to use at every level, when to swap to a two-handed sword, and where your four campaign ascendancy points come from.',
    linkLabel: 'Duelist leveling guide',
    emblemAlt: 'Duelist leveling emblem: a winding path up a mountain to a flag',
    related: ['duelist-bleed-build', 'duelist-skills', 'duelist-ascendancy'],
  },
  {
    slug: 'duelist-ascendancy',
    path: '/duelist-ascendancy/',
    nav: 'Ascendancy',
    group: 'Class',
    keyword: 'duelist ascendancy poe2',
    title: 'Duelist Ascendancy PoE2: Knight vs Master-at-Arms (1.0)',
    h1: 'Duelist Ascendancy in PoE2: Knight or Master-at-Arms?',
    description:
      'Which Duelist ascendancy to pick in PoE2 1.0: every Knight and Master-at-Arms node explained, plus which one suits bleed, Cyclone and Squire builds.',
    summary:
      'Every node on both trees, what each choice does, and a straight answer on which ascendancy fits bleed, Cyclone and Squire playstyles.',
    linkLabel: 'Duelist ascendancy comparison',
    emblemAlt: 'Duelist ascendancy emblem: two shields, one with a banner and one with crossed swords',
    related: ['master-at-arms', 'knight-build', 'duelist-guide'],
  },
  {
    slug: 'duelist-bleed-build',
    path: '/duelist-bleed-build/',
    nav: 'Bleed',
    group: 'Builds',
    keyword: 'duelist poe2 bleed',
    title: 'Duelist PoE2 Bleed Build: Perforate & Rending Dash (1.0)',
    h1: 'Duelist PoE2 Bleed Build: Perforate, Rending Dash and Haemorrhage',
    description:
      'A PoE2 Duelist bleed build for patch 1.0: Perforate and Rending Dash with Herald of Blood, how Blood Loss works, plus gems, gear, passives and leveling.',
    summary:
      'The safest league start: core gems by level 14, no Parry timing, and a two-button rotation that carries you into maps.',
    linkLabel: 'Duelist bleed build',
    emblemAlt: 'Duelist bleed build emblem: a sword dripping blood',
    related: ['duelist-leveling', 'master-at-arms', 'duelist-skills'],
  },
  {
    slug: 'knight-build',
    path: '/knight-build/',
    nav: 'Knight',
    group: 'Builds',
    keyword: 'poe2 duelist knight build',
    title: 'PoE2 Duelist Knight Build: Squire, Banners & Glory (1.0)',
    h1: 'PoE2 Duelist Knight Build Guide: Squire, Banners and Glory',
    description:
      'A PoE2 Duelist Knight build for 1.0: how the Squire, faction standards, Glory and Honourbound work, with a Squire setup and a Blood Cyclone variant.',
    summary:
      'A second character that wears your hand-me-downs: socketing the Squire, picking a standard, and two working setups.',
    linkLabel: 'Knight (Squire) build',
    emblemAlt: 'Knight emblem: a banner above a shield',
    related: ['duelist-ascendancy', 'cyclone', 'duelist-leveling'],
  },
  {
    slug: 'duelist-skills',
    path: '/duelist-skills/',
    nav: 'Skills',
    group: 'Class',
    keyword: 'duelist skills poe2',
    title: 'Duelist Skills PoE2: Every Sword Gem by Tier (1.0)',
    h1: 'Duelist Skills in PoE2: Every Sword Gem Explained',
    description:
      'All Duelist skills in PoE2 1.0 by gem tier and level, from Bloodied Blade and Perforate to Cyclone and Worldcutter, with stances, Parry and Buried Blades.',
    summary:
      'All 23 gems with unlock levels and what they actually do, grouped by the mechanic they feed: stances, Parry, Buried Blades or Glory.',
    linkLabel: 'Duelist skills list',
    emblemAlt: 'Duelist skills emblem: three skill gems in blue, gold and red',
    related: ['duelist-guide', 'cyclone', 'duelist-bleed-build'],
  },
  {
    slug: 'cyclone',
    path: '/cyclone/',
    nav: 'Cyclone',
    group: 'Builds',
    keyword: 'cyclone poe2',
    title: 'Cyclone PoE2: Duelist Cyclone Build & Gem Setup (1.0)',
    h1: 'Cyclone in PoE2: The Duelist Spin-to-Win Build',
    description:
      'How Cyclone works in PoE2 patch 1.0 for the Duelist: gem stats, stances, elemental ground, the level 22 unlock, supports and a Master-at-Arms league start.',
    summary:
      'Exact gem numbers, how ground effects change your spin, and the Cyclone plus Worldcutter setup that clears maps with two buttons.',
    linkLabel: 'Cyclone Duelist build',
    emblemAlt: 'Cyclone emblem: three blades spinning around a centre',
    related: ['master-at-arms', 'duelist-skills', 'duelist-leveling'],
  },
  {
    slug: 'master-at-arms',
    path: '/master-at-arms/',
    nav: 'Master-at-Arms',
    group: 'Builds',
    keyword: 'master at arms',
    title: 'Master-at-Arms PoE2: Nodes, Choices & Best Builds (1.0)',
    h1: 'Master-at-Arms in PoE2: Every Node and the Best Setups',
    description:
      'Master-at-Arms explained for PoE2 1.0: Formative Years, Lessons in War, Traditions of Combat, Defensive Styles, all seven Weapon Masteries and the best combos.',
    summary:
      'Three backgrounds, three Warbands, three traditions and seven Weapon Masteries, with the combos bleed, Cyclone and lightning builds want.',
    linkLabel: 'Master-at-Arms guide',
    emblemAlt: 'Master-at-Arms emblem: a fan of swords, axes and spears',
    related: ['duelist-ascendancy', 'cyclone', 'duelist-bleed-build'],
  },
  {
    slug: 'duelist-guide',
    path: '/duelist-guide/',
    nav: 'Guide',
    group: 'Class',
    keyword: 'duelist poe2 guide',
    title: 'Duelist PoE2 Guide: Stances, Parry & Class Overview (1.0)',
    h1: 'Duelist PoE2 Guide: Stances, Parry and the Sword Kit',
    description:
      'A PoE2 Duelist class guide for 1.0: attributes and tree start, Ready, Sand and Blood stances, Parry, Buried Blades, Frenzy Charges, weapons and build picks.',
    summary:
      'Start here if the class is new to you: stats, where it sits on the tree, and the five mechanics every build is built on.',
    linkLabel: 'Duelist class guide',
    emblemAlt: 'Duelist class emblem: crossed swords ringed by three stance orbs',
    related: ['duelist-skills', 'duelist-ascendancy', 'duelist-leveling'],
  },
];

export const HOME_PATH = '/';

export function getGuide(slug: string): Guide {
  const guide = GUIDES.find((g) => g.slug === slug);
  if (!guide) throw new Error(`Unknown guide slug: ${slug}`);
  return guide;
}

export function getGuides(slugs: string[]): Guide[] {
  return slugs.map(getGuide);
}
