import type { FaqItem } from '../lib/schema';

/** Per-page FAQs. Rendered at the bottom of the article and emitted as FAQPage structured data. */
export const FAQS: Record<string, FaqItem[]> = {
  'duelist-guide': [
    {
      q: 'When did the Duelist come to PoE2?',
      a: 'December 11, 2026, with the 1.0 full release. It arrived with 23 new sword skill gems, two ascendancies in Knight and Master-at-Arms, and 140 new passive nodes.',
    },
    {
      q: 'Is the Duelist a good class for beginners?',
      a: 'It is strong from Act 1, but it is one of the harder classes to play well. Most of its skills have a stronger version that needs a Parry, a stance or a Frenzy Charge. The <a href="/duelist-bleed-build/">bleed build</a> avoids all three and is the best place to start.',
    },
    {
      q: 'What does Parried do in PoE2?',
      a: 'Parried is a debuff applied when you Parry a hit. A Parried enemy takes 50% more Attack damage and cannot evade attacks for 2 seconds. Duelist skills such as Engage and Bloodied Blade consume it for an explosion.',
    },
    {
      q: 'Can a Duelist use axes, maces or spears?',
      a: 'The 23 new Duelist gems all require a sword, so every build on this site uses one. The class can still equip other martial weapons and their skills, but it gives up its own kit by doing so. A Knight\'s Squire is the exception: it can carry any non-talisman melee martial weapon.',
    },
  ],

  'duelist-ascendancy': [
    {
      q: 'Which Duelist ascendancy is better in PoE2?',
      a: 'For a first character, <a href="/master-at-arms/">Master-at-Arms</a>. Every point gives you a bonus you chose, and it needs only one set of gear. The <a href="/knight-build/">Knight</a> is built around a Squire companion that needs its own weapon and armour.',
    },
    {
      q: 'How many ascendancy points does a Duelist get in the campaign?',
      a: 'Four. The Trial of the Sekhemas in Act 2 grants the first two, and the Trial of Chaos in Act 3 grants two more. All eight points come from four sets of two.',
    },
    {
      q: 'What does Manifold Master do?',
      a: 'It adds a third Weapon Set, grants a free Weapon Mastery for each set, converts 6 passive points into Weapon Set Skill Points, and gives Martial Weapons 20% reduced Attribute Requirements. A hotfix on December 12, 2026 made it possible to unallocate.',
    },
    {
      q: 'Which Standard should a Knight pick?',
      a: 'It depends on the build. The Vaal Standard creates Blood Fields when you place a banner, which suits Cyclone. Karui suits Warcry builds, Ezomyte suits curse builds, and Maraketh and Kalguuran add whirlwinds and Electrocution runes.',
    },
  ],

  'master-at-arms': [
    {
      q: 'Is Master-at-Arms a good league starter?',
      a: 'Yes. It is the safer of the two Duelist ascendancies for a first character, because every node gives a bonus immediately and nothing on the tree needs a second set of gear.',
    },
    {
      q: 'Which background should Master-at-Arms pick?',
      a: 'Blood of the Arena for Physical and bleed builds, Blades of the Blackguard for lightning and Buried Blade builds, and Sand of the Dunes for stun and Sand Stance builds.',
    },
    {
      q: 'Which Warband should I choose for Lessons in War?',
      a: 'Redblade for fire and Ignite, Mutewind for cold and Freeze, and Brinerot for lightning and Shock. Each branch ends by adding 30% of the thrown weapon\'s damage to your attacks as that element.',
    },
    {
      q: 'How many Weapon Masteries can Master-at-Arms have?',
      a: 'Three. Manifold Master grants a free Weapon Mastery for each Weapon Set, and it adds a third set. Determination, Conviction and Pinpoint are the most common picks for sword builds.',
    },
  ],

  'knight-build': [
    {
      q: 'Is the Knight a good league starter?',
      a: 'It works, but it is better as a second character. The Squire needs its own weapon and armour, and a Squire with an outdated weapon cannot keep up in the later acts. Start with <a href="/master-at-arms/">Master-at-Arms</a> if this is your first character of the league.',
    },
    {
      q: 'What weapon should the Squire use?',
      a: 'A spear with Blood Hunt and Bloodhound\'s Mark, so the Squire detonates the Blood Loss your sword skills apply. A sword with Haemorrhage, Perforate and Intimidate also works, as does a mace with Boneshatter and Armour Breaker.',
    },
    {
      q: 'How many gems can the Squire use?',
      a: 'Launch reports put it at up to five gems, depending on your level. Three melee attacks plus a Warcry or a Mark is the usual shape, because the Squire deals 20% more damage for each different skill it has used in the past 8 seconds.',
    },
    {
      q: 'What does Honourbound do?',
      a: 'At maximum Valour, 40 by default, you become Honourbound and your Strikes consume 5 Valour each to trigger Waves of Justice. The Oathsworn node adds a random non-damaging Shrine buff for 20 seconds when it starts.',
    },
  ],

  'duelist-leveling': [
    {
      q: 'What is the fastest way to level a Duelist in PoE2?',
      a: 'The <a href="/duelist-bleed-build/">Perforate bleed build</a>. All of its core gems are available by level 14, it clears with one button, and it does not need a Parry or a stance to deal damage.',
    },
    {
      q: 'What level does the Duelist get Cyclone?',
      a: 'Cyclone is a Tier 7 skill gem that requires level 22. Worldcutter, its usual partner for bosses, is Tier 11 and requires level 41.',
    },
    {
      q: 'Where do Duelist ascendancy points come from while leveling?',
      a: 'The Trial of the Sekhemas in Act 2 gives the first two points, and the Trial of Chaos in Act 3 gives two more.',
    },
    {
      q: 'Should I level a Duelist with one-handed or two-handed swords?',
      a: 'Start with two one-handed swords. Blade Plunge at level 14 and Worldcutter at level 41 need a two-handed sword, so keep one on your second weapon set. Cyclone accepts either, with 35% less Attack Speed while dual wielding.',
    },
  ],
  'duelist-skills': [
    {
      q: 'How many Duelist skills are there in PoE2?',
      a: 'Patch 1.0 added 23 Duelist gems, and all of them require a sword. Twenty-one are skill gems, from Bloodied Blade at level 1 to Sandblast at level 52, and two are spirit gems: Arcane Parry and Seething Metal.',
    },
    {
      q: 'What is the best Duelist skill in PoE2?',
      a: 'There is no single best one. Perforate is the strongest league-start skill, because it inflicts Bleeding from level 14. Cyclone is the best for clearing, and Worldcutter is the best for single target once you reach level 41.',
    },
    {
      q: 'What are Buried Blades?',
      a: 'Buried Blades are swords left standing in the ground by Earthrend, Blade Plunge and Rain of Steel. Up to ten can be active and each lasts 8 seconds. Charged Slash and Blade Conduit charge them with lightning, and Blade Plunge detonates them.',
    },
    {
      q: 'When does the Duelist get Worldcutter?',
      a: 'Worldcutter is a Tier 11 skill gem that requires level 41. It is channelled to build stages and released for a cleave that grows in area and damage with each stage.',
    },
  ],

  'duelist-bleed-build': [
    {
      q: 'Is a bleed Duelist good in PoE2?',
      a: 'Yes. Patch 1.0 doubled the base Magnitude of Bleeding and stretched its duration on monsters to 8 seconds, while removing bleed from the passive tree. The Duelist is the class with skills built for the new version.',
    },
    {
      q: 'How does Blood Loss work in PoE2?',
      a: 'All Physical damage over time a target has taken, Bleeding included, accumulates as Blood Loss. It is capped at the Life the target is missing. Rending Dash consumes it and makes the target lose Life equal to 35% to 50% of the amount consumed.',
    },
    {
      q: 'What weapon should a bleed Duelist use?',
      a: 'A two-handed sword. Perforate and Haemorrhage both deal 20% less damage while dual wielding, and Perforate\'s drill has 100% more Area of Effect with two-handed weapons.',
    },
    {
      q: 'Does a bleed Duelist need to Parry?',
      a: 'No. Perforate, Rending Dash and Haemorrhage all work without a Parried target. Parry is only useful as an optional way to enter Blood Stance.',
    },
  ],

  'cyclone': [
    {
      q: 'What level can a Duelist use Cyclone in PoE2?',
      a: 'Cyclone is a Tier 7 skill gem that requires level 22, with 24 Strength and 24 Dexterity. Its usual boss partner, Worldcutter, requires level 41.',
    },
    {
      q: 'Can Cyclone be used with two weapons?',
      a: 'Yes. Cyclone works with dual one-handed swords or a two-handed sword. It has 35% less Attack Speed while dual wielding, so most builds use a two-handed sword.',
    },
    {
      q: 'What does Blood-Enhanced Cyclone do?',
      a: 'Cyclone becomes Blood-Enhanced when it spins over Blood Ground. It then inflicts Bleeding and sends out one wave every 0.62 seconds in a spiral.',
    },
    {
      q: 'How do you start Cyclone from Sand Stance?',
      a: 'Heavy-stun an enemy with Sand Scour, or let Sand Scour consume a Frenzy Charge, then hold the skill. Your next Cyclone throws sand disks for its first six seconds.',
    },
  ],
};
