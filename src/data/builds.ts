/**
 * Duelist builds covered on the site. Values describe the launch-patch (1.0) state and
 * are deliberately qualitative: exact numbers change with every hotfix, the shape of a
 * build does not.
 */
export type Ascendancy = 'Master-at-Arms' | 'Knight';
export type Tone = 'blood' | 'sand' | 'ready';
/** How well a build performs as a first character in a fresh league. */
export type LeagueStart = 'Best' | 'Good' | 'Fair' | 'Risky';

export interface Build {
  id: string;
  name: string;
  tagline: string;
  ascendancy: Ascendancy;
  /** Short damage-type label used on the card chip. */
  damage: string;
  tone: Tone;
  core: string[];
  weapon: string;
  /** When the core loop comes online, e.g. `Level 14`. */
  online: string;
  /** Active skills in the full rotation, e.g. `Low · 2–3`. */
  buttons: string;
  leagueStart: LeagueStart;
  blurb: string;
  href: string;
  featured?: boolean;
}

export const LEAGUE_START_ORDER: Record<LeagueStart, number> = {
  Best: 0,
  Good: 1,
  Fair: 2,
  Risky: 3,
};

export const BUILDS: Build[] = [
  {
    id: 'bleed-perforate',
    name: 'Bleed Duelist (Perforate)',
    tagline: 'The league starter',
    ascendancy: 'Master-at-Arms',
    damage: 'Bleed',
    tone: 'blood',
    core: ['Perforate', 'Rending Dash', 'Haemorrhage', 'Herald of Blood'],
    weapon: 'Two-handed sword',
    online: 'Level 14',
    buttons: 'Low · 2–3',
    leagueStart: 'Best',
    blurb:
      'Perforate stacks bleeding and Blood Loss, Rending Dash spends it for burst. No Parry timing, and every core gem is in hand by level 14.',
    href: '/duelist-bleed-build/',
    featured: true,
  },
  {
    id: 'cyclone',
    name: 'Cyclone Duelist',
    tagline: 'One-button mapping',
    ascendancy: 'Master-at-Arms',
    damage: 'Elemental',
    tone: 'sand',
    core: ['Cyclone', 'Worldcutter', 'Blade Conduit', 'Intimidate'],
    weapon: 'Two-handed sword',
    online: 'Level 22',
    buttons: 'Low · 1–2 to clear',
    leagueStart: 'Good',
    blurb:
      'Spin Cyclone through packs, then channel Worldcutter for bosses. Crossing Shocked Ground or Blood Ground changes what the spin does.',
    href: '/cyclone/',
    featured: true,
  },
  {
    id: 'buried-blade',
    name: 'Lightning Buried Blade',
    tagline: 'Big burst windows',
    ascendancy: 'Master-at-Arms',
    damage: 'Lightning',
    tone: 'ready',
    core: ['Earthrend', 'Charged Slash', 'Blade Conduit', 'Blade Plunge'],
    weapon: 'Two-handed sword',
    online: 'Level 6, full kit at 31',
    buttons: 'High · 5+',
    leagueStart: 'Good',
    blurb:
      'Bury blades with Earthrend, electrify them with Blade Conduit, then detonate. The loudest opener in the kit, and the one most likely to be tuned.',
    href: '/duelist-skills/',
  },
  {
    id: 'squire-knight',
    name: 'Squire Knight',
    tagline: 'A second character',
    ascendancy: 'Knight',
    damage: 'Companion',
    tone: 'ready',
    core: ['Summon Squire', 'Charged Slash', 'Earthrend', 'Haemorrhage'],
    weapon: '1H sword + targe',
    online: 'Act 2 ascendancy',
    buttons: 'Medium · 3–4',
    leagueStart: 'Fair',
    blurb:
      'You gear a Squire who repeats your sword skills. High ceiling, but it wants two sets of gear, so it shines as a second character.',
    href: '/knight-build/',
  },
  {
    id: 'blood-cyclone-knight',
    name: 'Blood Cyclone Knight',
    tagline: 'Spin inside blood pools',
    ascendancy: 'Knight',
    damage: 'Physical',
    tone: 'blood',
    core: ['Cyclone', 'Vaal Standard', 'War Banner', "Liberator's Chariot"],
    weapon: 'Two-handed sword',
    online: 'Level 22',
    buttons: 'Medium · 3–4',
    leagueStart: 'Fair',
    blurb:
      'Bannerlord with the Vaal Standard turns your banners into blood pools that Cyclone absorbs to empower itself. Glory-hungry until maps.',
    href: '/knight-build/',
  },
  {
    id: 'trinity-cyclone',
    name: 'Trinity Cyclone',
    tagline: 'The endgame scaler',
    ascendancy: 'Master-at-Arms',
    damage: 'Fire, cold, lightning',
    tone: 'sand',
    core: ['Cyclone', 'Blade Conduit', 'Lessons in War', 'Trinity'],
    weapon: 'Two-handed sword',
    online: 'Early maps',
    buttons: 'Medium · 3–4',
    leagueStart: 'Fair',
    blurb:
      'Elemental Cyclone gains 50% of its damage as the matching element. Lessons in War supplies a second and third element; Trinity rewards all three.',
    href: '/master-at-arms/',
  },
];

export const FEATURED = BUILDS.filter((build) => build.featured);
