---
layout: ../layouts/GuideMarkdown.astro
guide: duelist-skills
lead: >-
  Every Duelist skill in PoE2 patch 1.0, listed by gem tier and level and grouped by the mechanic
  it feeds: stances, Parry, Blood Loss, Buried Blades, Frenzy Charges or Glory. Includes the
  Duelist's spirit gems and the new sword supports.
---

## All 23 gems by level

Duelist skills in PoE2 are 23 new gems added in patch 1.0. Twenty-one are skill gems that drop as Uncut Skill Gems in odd-numbered tiers, and two are spirit gems. All of them require a sword.

| Gem | Level | Cost | What it does |
|---|---|---|---|
| `Bloodied Blade` | 1 | 9 mana | Two slashes. Hitting a Parried target consumes it for an explosion of gore that inflicts Bleeding. Hold for Ready Stance or Blood Stance |
| `Sand Scour` | 1 | 8 mana | Steps back and slashes sand, Blinding enemies. Heavy-stuns enemies that are Primed for Stun. Hold for Ready Stance or Sand Stance |
| `Engage` | 1 | 10 mana | A stab with Knockback and Stun buildup. Consuming Parried causes an explosion and grants 1 to 3 Frenzy Charges |
| `Charged Slash` | 1 | 4 mana | A Shocking slash. From Ready Stance it becomes a spinning slash with chaining electric projectiles |
| `Haemorrhage` | 6 | 5 mana | Three slashes that Rupture Bleeding so it lands faster. Cannot inflict Bleeding itself |
| `Earthrend` | 6 | 6 mana | Gouges a fissure with a blade erupting at its end. From Ready Stance, a line of blades |
| `Intimidate` | 6 | 24 mana | Warcry. Intimidated enemies take 10% increased damage and deal 10% reduced damage |
| `Perforate` | 14 | 7 mana | Three stabs ending in a drilling Final Strike with rapid Bleeding hits |
| `Rending Dash` | 14 | 23 mana | Dash through enemies. Consumes Blood Loss, culls, and grants Frenzy Charges on kill |
| `Blade Plunge` | 14 | 13 mana per second | Channel to plant Buried Blades, release to detonate them. Needs a single two-handed sword |
| `Cyclone` | 22 | 15.5 mana per second | Channel to spin while moving. Takes on the element of the ground it crosses |
| `Skewer` | 22 | 38 mana | Dash to a target and inflict Weakness, scaled by Heavy Stun |
| `Slicing Winds` | 22 | 27 mana | Spend all Frenzy Charges to wrap your sword in wind for added Physical damage and Wind Blades |
| `Blade Conduit` | 31 | 48 mana | A lightning nova through your sword that leaves Shocked Ground. Converts 100% of its Physical damage to Lightning |
| `Echoing Strikes` | 31 | 39 mana | Spend all Frenzy Charges. One afterimage, plus one per charge spent, repeats your next Strike |
| `Gladiator's Prowess` | 31 | 24 mana | A dual-sword whirl with a Bleeding explosion on Parried targets. Hold for Ready Stance |
| `Bloodhound's Mark` | 31 | | Mark. Triggers when the target is Heavy Stunned or killed with enough Blood Loss |
| `Worldcutter` | 41 | 65 mana | Channel into a cleave that gains area and damage per Stage |
| `Eviscerate` | 41 | 40 mana | Spend Frenzy Charges on teleporting Strikes. Each kill makes the rest stronger |
| `Rain of Steel` | 52 | 41 mana | Drops a hail of swords, each leaving a Buried Blade. Heavy Stuns fill its Glory |
| `Shock and Awe` | 52 | 43 mana | Extra Lightning damage, and Melee Hits fire Charged Bolts. Shocks fill its Glory |
| `Sandblast` | 52 | 33 mana | Surrounds you with a damaging Sand Disk. Attack Hits fill its Glory |

Costs are at the first gem level. The gem tier sets the level: Tier 1 at level 1, Tier 3 at 6, Tier 5 at 14, Tier 7 at 22, Tier 9 at 31, Tier 11 at 41 and Tier 13 at 52.

## Stance and Parry payoffs

Four skills carry the tags that drive the stance loop. Each has a basic version and a stronger one that needs a Parried enemy, a Frenzy Charge or a stance.

| Skill | Basic | With a Parried target | From Ready Stance |
|---|---|---|---|
| `Bloodied Blade` | Two slashes | Consumes Parried for a Bleeding explosion | Hold to channel the stance |
| `Engage` | Knockback stab | Consumes Parried for an explosion and 1 to 3 Frenzy Charges | |
| `Sand Scour` | Blind | | Hold to channel the stance |
| `Gladiator's Prowess` | Dual-sword whirl | Bleeding explosion | Hold to channel the stance |

Spending a Frenzy Charge triggers the same bonus as consuming Parried. That is the escape hatch for builds that never Parry.

## Bleed and Blood Loss

Patch 1.0 made Bleeding deal 30% of the hit's Physical damage over 8 seconds, and removed it from the passive tree. These four skills are how a Duelist inflicts and spends it.

| Skill | Role |
|---|---|
| `Perforate` | Inflicts Bleeding. Its drill carries 400% more Magnitude of Bleeding inflicted |
| `Haemorrhage` | Ruptures Bleeding on hit, equal to 200% of Physical Hit damage and 400% on the Final Strike |
| `Rending Dash` | Consumes Blood Loss. The target Loses Life equal to 35% to 50% of it |
| `Bloodhound's Mark` | Triggers on a target that is Heavy Stunned or killed with enough Blood Loss |

The [bleed build guide](/duelist-bleed-build/) turns these into a rotation.

## Buried Blades

**Buried Blades** are swords left standing in the ground. Up to ten can be active, and each lasts 8 seconds.

<figure class="diagram flow diagram--ready">
<ol>
<li><span class="flow__n">1</span><strong>Bury</strong> <span><code>Earthrend</code>, <code>Blade Plunge</code> and <code>Rain of Steel</code> leave blades standing in the ground</span></li>
<li><span class="flow__n">2</span><strong>Charge</strong> <span>Hit a blade with a lightning beam from <code>Charged Slash</code> or <code>Blade Conduit</code>. It converts fully to Lightning damage and zaps up to three enemies within 3.5 metres</span></li>
<li><span class="flow__n">3</span><strong>Detonate</strong> <span><code>Blade Plunge</code> sets off every blade in reach. Channel it longer to double the damage</span></li>
</ol>
<figcaption>The Buried Blade loop. <code>Seething Metal</code>, a spirit gem, animates nearby blades instead.</figcaption>
</figure>

<aside class="callout callout--ready">
<span class="callout__label">From Ready Stance</span>

`Earthrend` normally raises one blade at the end of its fissure. From Ready Stance it raises a line of them along the whole fissure. That is the difference between one charged blade and a minefield.
</aside>

## Frenzy Charges and mobility

Frenzy Charges have no benefit on their own. Skills consume them.

| Skill | Level | Relation to charges |
|---|---|---|
| `Engage` | 1 | Generates 1 to 3 by consuming Parried |
| `Rending Dash` | 14 | Generates 1 to 3 per kill, by monster rarity |
| `Slicing Winds` | 22 | Spends all of them |
| `Echoing Strikes` | 31 | Spends all of them |
| `Eviscerate` | 41 | Spends them on teleporting Strikes |

`Skewer` is the odd one out. It dashes to a target and inflicts Weakness, with the magnitude scaled by Heavy Stun.

## Channels and ground

### Cyclone

The spin. It channels while you move and cannot be interrupted by Knockback. Three things change what it does:

- **Elemental ground.** Crossing Shocked Ground, Chilled Ground or Burning Ground makes the spin take on that element. An elemental Cyclone gains 50% of its damage as the matching type.
- **Sand Stance.** Sends out a sand disk every 0.33 seconds.
- **Blood Ground.** Spinning over it makes Cyclone Blood-Enhanced, which inflicts Bleeding and sends a wave every 0.62 seconds.

It has 35% less Attack Speed while dual wielding. The [Cyclone build guide](/cyclone/) has the full gem text.

### Worldcutter

`Worldcutter` is the boss partner. Channel it to build stages, then release a cleave that grows in area and damage with each. From Blood Stance it leaves Blood Ground behind.

### Blade Conduit

A lightning nova through your sword that leaves **Shocked Ground**. It is how a Cyclone build makes its own ground effect, and how a Buried Blade build charges its blades.

## The Glory skills

The last three gems are all spenders of **Glory**, a resource you build by meeting a condition.

| Skill | Fills its Glory from | Pays out |
|---|---|---|
| `Rain of Steel` | Heavy Stuns | A hail of swords, each leaving a Buried Blade |
| `Shock and Awe` | Shocks | Added Lightning damage, and Charged Bolts on Melee Hits |
| `Sandblast` | Attack Hits | A damaging Sand Disk around you |

## Spirit gems

Spirit gems reserve Spirit for a permanent effect. Five of them sit on the sword's gem page.

| Gem | Level | Cost | What it does |
|---|---|---|---|
| `Herald of Blood` | 10 | 30 Spirit | 10% to 26% increased Magnitude of Bleeding you inflict |
| `Arcane Parry` | 10 | 30 Spirit | Charges Parry over time. Fully imbued in 4 seconds, it adds 4 metres of Parry range and an Arcane Wave that inflicts Parried in a 4-metre radius |
| `Seething Metal` | 10 | 30 Spirit | Turns nearby Buried Blades into floating swords that fire when you act from Ready Stance |
| `War Banner` | 10 | Spirit | A banner you plant for 100 Glory. Lasts 10 seconds |
| `Combat Frenzy` | 26 | Spirit | Generates Frenzy Charges when your crowd control lands |

## Supports the Duelist uses

Support gem tiers are tied to **item level**, not character level. These are the new ones that matter for sword skills.

| Support | Tier | What it does |
|---|---|---|
| `Brutality` | 1 | 25% of damage gained as extra Physical damage, 50% less Elemental damage. A pure Physical build loses nothing |
| `Shattering Parry` | 1 | Supported skills Break Armour when they inflict Parried |
| `Defensive Stance` | 2, item level 16 | Entering Ready Stance with supported skills grants Guard for 4 seconds |
| `Cleaving Stance` | 3, item level 33 | Skills used from the supported Ready Stance have 25% increased Area of Effect |
| `Wind Blades` | 5, item level 55 | Melee attacks with bladed weapons inflict Wind Blades on Hit. Up to ten stack, each holding 20% of the hit's Physical damage, and release after 2 seconds |

`Shattering Parry` and `Wind Blades` are the two with build-defining interactions. The first turns Parry into Armour Break. The second turns `Rending Dash` into a detonator.

## Which skills each build uses

| Build | Clear | Single target | Support |
|---|---|---|---|
| [Bleed](/duelist-bleed-build/) | `Perforate` | `Haemorrhage`, `Rending Dash` | `Bloodhound's Mark`, `Herald of Blood` |
| [Cyclone](/cyclone/) | `Cyclone` | `Worldcutter` | `Blade Conduit`, `Intimidate`, `Echoing Strikes` |
| Lightning Buried Blade | `Charged Slash` | `Blade Plunge` | `Earthrend`, `Blade Conduit`, `Seething Metal` |
| [Squire Knight](/knight-build/) | Your choice | The Squire's skills | `Earthrend`, `Haemorrhage` on the Squire |
| Blood Cyclone Knight | `Cyclone` | `Cyclone`, Blood-Enhanced | `War Banner`, `Intimidate` |

For the mechanics behind these groupings, start with the [Duelist class guide](/duelist-guide/).
