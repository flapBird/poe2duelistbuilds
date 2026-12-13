---
layout: ../layouts/GuideMarkdown.astro
guide: duelist-bleed-build
lead: >-
  A Duelist bleed build for PoE2 patch 1.0. Perforate inflicts the Bleeding, Rending Dash turns
  it into Life loss, and Haemorrhage makes it land early. The core gems arrive by level 14, the
  rotation is two buttons, and nothing in it needs a Parry.
---

## Why bleed is the Duelist's best league start

Three things make this the Duelist PoE2 bleed build we point new characters at:

- **It is complete early.** `Haemorrhage` arrives at level 6, `Herald of Blood` at 10, and `Perforate` and `Rending Dash` at 14. Nothing after that is required.
- **It has no timing.** There is no Parry to land and no stance to maintain. You press two buttons.
- **It ignores enemy defences.** Bleeding is damage over time, and the burst is Life loss, which Armour and resistances do not stop.

It is also the build least hurt by patch 1.0's rework. Bleeding got stronger, and harder to inflict from gear. The Duelist inflicts it with skills.

## How bleeding changed in 1.0

| | Before 1.0 | In 1.0 |
|---|---|---|
| Base Magnitude | 15% of the hit's Physical damage | 30% |
| Base duration on monsters | 5 seconds | 8 seconds |
| Inflicting it from the passive tree | Possible | Removed, along with Incision |
| Bleed support gems | Bleed I to IV, Incision | No longer obtainable |
| `Herald of Blood` | 43% to 59% chance to Aggravate Bleeding | 10% to 26% increased Magnitude of Bleeding you inflict |

The trade is clear. You can no longer assemble bleed from random passives and supports. You bring skills that Bleed by design and scale their Magnitude.

One rule to remember: **Aggravated Bleeding deals double damage**, because it treats the target as moving.

## Blood Loss, in one paragraph

**Blood Loss** is new in 1.0. All Physical damage over time a target has taken, Bleeding included, accumulates as Blood Loss. It is capped at the Life the target is missing.

That cap matters in play. A boss at full Life has no Blood Loss to consume, however much it is Bleeding. Let the Bleeding tick until the boss has lost some Life before you spend it.

<figure class="diagram flow flow--loop flow--cols-4 diagram--blood">
<ol>
<li><span class="flow__n">1</span><strong><code>Perforate</code></strong> <span>The drill's rapid hits inflict Bleeding</span></li>
<li><span class="flow__n">2</span><strong>Bleeding</strong> <span>Physical damage over time. 8 seconds on monsters</span></li>
<li><span class="flow__n">3</span><strong>Blood Loss</strong> <span>Bleeding and other Physical damage over time pile up here, capped at the Life the target is missing</span></li>
<li><span class="flow__n">4</span><strong><code>Rending Dash</code></strong> <span>Consumes it. The target Loses Life equal to 35% to 50% of the amount, at 10% of its maximum Life per second</span></li>
</ol>
<figcaption>The bleed loop. <code>Haemorrhage</code> is the accelerator: its hits Rupture Bleeding so step 2 pays out sooner. Every kill refunds a Frenzy Charge, and the loop rolls on into the next pack.</figcaption>
</figure>

## Core skills

| Skill | Level | Role | Numbers that matter |
|---|---|---|---|
| `Perforate` | 14 | Main damage. Inflicts Bleeding | The drill has 400% more Magnitude of Bleeding inflicted, hits every 0.15 seconds and is 3.2 metres long |
| `Rending Dash` | 14 | Spends Blood Loss | Targets Lose Life equal to 35% to 50% of consumed Blood Loss. Culls, and grants 1 to 3 Frenzy Charges per kill |
| `Haemorrhage` | 6 | Makes Bleeding land early | Ruptures Bleeding equal to 200% of Physical Hit damage, 400% on the Final Strike |
| `Herald of Blood` | 10 | Scaling | 10% to 26% increased Magnitude of Bleeding you inflict. Reserves 30 Spirit |
| `Bloodied Blade` | 1 | Stance entry | Hold for Ready Stance. Consuming Parried or a Frenzy Charge gives Blood Stance |
| `Bloodhound's Mark` | 31 | Single target | Triggers when the target is Heavy Stunned or killed with enough Blood Loss |

### Perforate

"Stab forward three times in rapid succession. The Final Strike in the sequence drills forward, causing rapid additional Hits that inflict Bleeding."

The drill is the skill. Its hits each carry 400% more Magnitude of Bleeding, so one cast stacks a heavy Bleeding on everything along a 3.2-metre line. It has **100% more Area of Effect with two-handed weapons**.

From Ready Stance, `Perforate` skips the two stabs and performs the drill at once. In Blood Stance the drill's first hit on each enemy also releases a Blood Nova.

### Rending Dash

"Dash through an enemy or target location, dealing damage as you travel and Culling enemies with low enough Life."

It does four things on one 4.9-second cooldown:

1. Consumes Blood Loss, making the target Lose Life equal to 35% to 50% of it, at a rate of 10% of its maximum Life per second
2. Activates any **Wind Blades** on the target at once, as though they stored 300% to 375% more damage
3. Culls, and grants a Frenzy Charge per kill, more for Rare and Unique enemies
4. Can be used from Ready Stance without breaking it

### Haemorrhage

Three slashes that **Rupture** Bleeding, which means the remaining damage is dealt faster. The Final Strike ruptures more, reaches 4.8 metres, and comes out at once from Ready Stance. Any Bleeding target you hit also erupts in an explosion of gore.

## The rotation

### Clearing packs

1. `Perforate` into the pack. The drill Bleeds everything it touches.
2. `Rending Dash` through the same pack. It consumes the fresh Blood Loss and culls whatever is nearly dead.

Two buttons, and the dash refills your Frenzy Charges for the next pack.

### Bosses

1. `Perforate` to stack Bleeding.
2. `Haemorrhage` to Rupture it, so the damage lands now instead of over 8 seconds.
3. Repeat while the Bleeding builds.
4. `Rending Dash` once the boss has lost enough Life for there to be real Blood Loss. Save it for then.

From level 31, open with `Bloodhound's Mark`. It does not expire while the target is losing blood.

<aside class="callout callout--blood">
<span class="callout__label">Stance tip</span>

You can skip this entirely. If you want the extra damage, hold `Bloodied Blade` to enter Ready Stance and follow with `Perforate`. The drill comes out immediately.
</aside>

## Ascendancy: the Master-at-Arms choices

The [Master-at-Arms](/master-at-arms/) is the bleed build's ascendancy. Take these, in order:

| Point | Choice | Why |
|---|---|---|
| 1 | `Manifold Master`, with the `Conviction` mastery | Final Strikes can be used twice in a row, and 20% of Blood Loss is leeched on a killing blow |
| 2 | `Formative Years`: `Blood of the Arena` | 20% of Physical damage dealt by your Hits causes Blood Loss, and 11% to 20% of the Blood Loss you consume is leeched as Life |
| 3 | `Traditions of Combat`: `Karui Artefacts` | +200 to maximum Life |
| 4 | `Defensive Styles`: `Bait and Switch` | Deflecting a Hit grants a Frenzy Charge |

`Blood of the Arena` is the one that ties the build together. It makes every Physical hit add Blood Loss, not only the Bleeding ones, and its second line turns `Rending Dash` into a heal.

`Vaal Artefacts` is the alternative at point 3. Its 10% chance to Aggravate Bleeding is more damage than 200 Life is defence, once you are into maps. For the campaign, take the Life.

## Gems and supports

| Slot | Gem | Notes |
|---|---|---|
| Main | `Perforate` | Physical damage supports |
| Payoff | `Rending Dash` | 4.9-second cooldown at gem level 5 |
| Rupture | `Haemorrhage` | |
| Stance | `Bloodied Blade` | Optional |
| Mark | `Bloodhound's Mark` | From level 31 |
| Spirit | `Herald of Blood` | Reserves 30 Spirit. Look for it on body armour |

Patch 1.0 removed the old Bleed supports, so you scale with Physical damage, Attack Speed and gem levels.

**`Herald of Blood`** earns its 30 Spirit on clears. Every enemy with Blood Loss you kill explodes for flat Physical damage, 14 to 107 depending on gem level, plus 15% of the Blood Loss it had. The blast is 1.5 metres wide and cannot be evaded, and it does not use your weapon, so it stays relevant even when your sword lags.

**`Brutality`** is the support that follows from that. It is a Tier 1 support: 25% of your damage is gained as extra Physical damage, and supported skills deal 50% less Elemental damage. A bleed Duelist does no Elemental damage to lose, and Bleeding Magnitude is calculated from the Physical damage of the hit, so it is close to a free 25% more damage.

The one support worth planning around is **Wind Blades**. It supports melee attacks with bladed weapons and makes them store a share of each hit's Physical damage on the target, up to ten stacks. After 2 seconds the blades release. `Rending Dash` releases them at once, as though they held 300% to 375% more. It is a Tier 5 support that starts dropping around item level 55, so it is a maps upgrade rather than a leveling one.

## Passives

Bleeding was removed from the passive tree in 1.0. You scale through sword damage instead. These are the notables to path through on the way down from the Duelist start:

| Levels | Notables |
|---|---|
| 1 to 23 | `Remorseless`, `Devastation`, `Finality`, `Colossal Weapon`, `Overwhelm`, `Battle Dance` |
| 23 to 46 | `Curved Weapon`, `Ripping Blade`, `Spirit of Daresso`, `Crushing Judgement`, `Battle Trance` |
| 46 to 65 | `Blood Magic`, `Crushing Verdict`, `Tempered Defences`, `Tribal Fury`, `For Battle` |

Take Life on the way and cap resistances from gear. `Blood Magic` removes the mana cost of a build that spams two cheap skills.

## Gear

| Slot | Look for |
|---|---|
| Two-handed sword | High Physical damage, Attack Speed, melee skill levels |
| Body armour | Life, Armour or Evasion, and Spirit for `Herald of Blood` |
| Helmet, gloves, boots | Life and resistances |
| Rings, amulet | Physical damage to attacks, Life, resistances, attributes |

**Use a two-handed sword.** `Perforate` and `Haemorrhage` both deal 20% less damage while dual wielding, and the drill is twice as wide with a two-handed weapon. That is three reasons on two skills.

No unique item is required. The build is playable in Solo Self-Found from the campaign into early maps.

## Leveling the build

| Level | What changes |
|---|---|
| 1 | `Bloodied Blade` and `Engage`. Level as a normal Duelist |
| 6 | Add `Haemorrhage`. Open with `Bloodied Blade`, follow with `Haemorrhage` |
| 10 | Cut `Herald of Blood` when you have Spirit |
| 14 | `Perforate` becomes your main skill and `Rending Dash` your second |
| 22 | Act 2 ascendancy: `Manifold Master` with the `Conviction` mastery, then `Blood of the Arena` |
| 31 | `Bloodhound's Mark` for bosses |
| Act 3 | Second ascendancy: `Karui Artefacts`, then `Bait and Switch` |

The [leveling guide](/duelist-leveling/) has the act-by-act version with quest rewards and weapon swaps.

## Upgrades for maps

- **`Wind Blades`** on `Perforate`, once you are past item level 55. It is the largest single-target gain available to the build.
- **`Vaal Artefacts`** in place of `Karui Artefacts`, if respecs are cheap on your character.
- **A higher-level `Perforate`.** Gem level scales both the drill's damage and its Magnitude multiplier.

## Variations

- **[Squire Knight](/knight-build/).** Give the Squire a spear with `Blood Hunt` and `Bloodhound's Mark`. Your sword skills apply the Blood Loss, and the Squire detonates it.
- **[Cyclone bleed](/cyclone/).** A Blood-Enhanced `Cyclone` inflicts Bleeding with every wave. On a Knight with the Vaal Standard, each banner creates the Blood Fields you spin over.
