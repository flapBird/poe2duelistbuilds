---
layout: ../layouts/GuideMarkdown.astro
guide: duelist-guide
lead: >-
  The Duelist is the Strength/Dexterity sword class that arrived with Path of Exile 2's 1.0
  launch. This Duelist PoE2 guide covers where it starts on the tree and the mechanics every
  Duelist build is assembled from: stances, Parry, Frenzy Charges, Buried Blades and Blood Loss.
---

## Duelist class overview

The Duelist launched with Path of Exile 2's 1.0 full release on **December 11, 2026**. It is a hybrid Strength/Dexterity melee class that starts at the bottom of the Passive Skill Tree, beside the Mercenary, and patch 1.0 added 140 passive nodes to that part of the tree.

Its signature weapon is the sword. Launch added more than 40 new sword bases, split roughly evenly between one-handed and two-handed, along with 23 new skill gems that all require one.

| | |
|---|---|
| Attributes | Strength and Dexterity |
| Weapons | One-handed swords, two-handed swords, dual wield |
| Tree start | Bottom of the Passive Skill Tree, shared with the Mercenary |
| New passives in 1.0 | 140 nodes in the Duelist and Mercenary section |
| Skill gems | 23, from `Bloodied Blade` at level 1 to `Rain of Steel` at level 52 |
| Ascendancies | `Knight` and `Master-at-Arms` |
| Defences | Parry with a buckler, targe or off-hand sword; Armour and Evasion; Guard |
| Difficulty | High. Several buttons, and most skills have a timing condition |

What sets the class apart is that its skills come in two versions. There is the basic one, and a stronger one you unlock by meeting a condition mid-fight: being in a stance, landing a Parry, or spending a Frenzy Charge. The rest of this guide explains those conditions, one at a time.

## Ready, Sand and Blood: the three stances

Stances are the Duelist's core mechanic. You do not pick a stance from a menu. You hold down a stance skill, and what that skill just did decides which stance you land in.

| Stance | How you get there | What changes |
|---|---|---|
| <span class="chip chip--ready">Ready</span> | Hold `Bloodied Blade` or `Sand Scour` after using it | Each sword skill gains an improved version |
| <span class="chip chip--sand">Sand</span> | Heavy-stun an enemy with `Sand Scour`, or let it consume a Frenzy Charge, then hold it | Sand disks fly out from your skills |
| <span class="chip chip--blood">Blood</span> | Hit a Parried enemy with `Bloodied Blade`, or spend a Frenzy Charge, then hold it | Your hits bleed, and skills gain blood waves |

**Ready Stance** is a channel: "Channel to maintain a readied stance that causes many Sword Skills to have stronger effects." It lasts as long as you hold the button, at the cost of half your movement speed while channelling. Using another skill ends it, with two exceptions. Warcries and Marks keep it, and `Rending Dash` can be used from Ready Stance without breaking it.

**Blood Stance and Sand Stance** are upgrades to the same channel. The skill you held checks what it just consumed. `Bloodied Blade` puts you in Blood Stance if it consumed Parried or spent a Frenzy Charge. `Sand Scour` puts you in Sand Stance if it heavy-stunned an enemy or spent a Frenzy Charge.

<figure class="diagram stance-map">
<ol>
<li class="stance-map__ready"><strong><span class="chip chip--ready">Ready</span></strong> <span>Hold <code>Bloodied Blade</code> or <code>Sand Scour</code> after using it. Every sword skill gets a stronger version</span></li>
<li class="stance-map__to-blood"><span>Parried, or a Frenzy Charge, consumed by <code>Bloodied Blade</code>. Then hold it</span></li>
<li class="stance-map__blood"><strong><span class="chip chip--blood">Blood</span></strong> <span>Your hits Bleed, and skills gain blood waves</span></li>
<li class="stance-map__mid" aria-hidden="true">or</li>
<li class="stance-map__to-sand"><span>A Heavy Stun, or a Frenzy Charge, from <code>Sand Scour</code>. Then hold it</span></li>
<li class="stance-map__sand"><strong><span class="chip chip--sand">Sand</span></strong> <span>Sand disks fly out from your skills</span></li>
</ol>
<figcaption>Stances are not picked from a menu. The skill you hold checks what it just did, and that decides where you land.</figcaption>
</figure>

Every sword skill reacts to Ready Stance in its own way. These are the ones you meet first:

| Skill | From Ready Stance |
|---|---|
| `Charged Slash` | Becomes a spinning slash that fires chaining electric projectiles |
| `Perforate` | Performs its Final Strike immediately |
| `Haemorrhage` | Performs its Final Strike immediately |
| `Earthrend` | Raises a line of blades along the fissure instead of one at its end |

Cyclone benefits for six seconds after you start it from either advanced stance. The gem reads: "Using this Skill from Blood or Sand Stances causes blood waves or sand disks to fly out for the first few seconds of Channelling." We cover the numbers on the [Cyclone build page](/cyclone/).

<aside class="callout callout--tip">
<span class="callout__label">If it sounds like too much</span>

You can ignore stances for the whole campaign. `Perforate` and `Rending Dash` do their jobs without one, which is why the [bleed build](/duelist-bleed-build/) is our starter pick.
</aside>

## Parry and the Parried debuff

Parry is a skill, not a passive stat. The gem reads: "Ready your Buckler or Targe to parry the next Hit you would take." You activate it, and the next incoming hit is turned aside.

There are two ways to get it:

- **A parrying shield.** Bucklers and targes grant Parry. Patch 1.0 changed targes so they grant Parry instead of Raise Shield.
- **An off-hand sword.** "Wielding a One-Handed Sword in your Off Hand grants Parry."

Landing one applies **Parried** to the attacker. A Parried enemy takes 50% more Attack damage and cannot evade attacks. The debuff lasts 2 seconds by default, and the Master-at-Arms Determination mastery extends it by a second.

Patch 1.0 also buffed the skill itself. Its counterattack now scales with gem level, from 65% to 171% damage across levels 1 to 20, and it gains added Physical damage from the Armour and Evasion Rating of your shield.

Parried is a resource. Three Duelist skills consume it for a bonus effect:

| Skill | When it consumes Parried |
|---|---|
| `Engage` | Causes an explosion and grants 1 to 3 Frenzy Charges |
| `Bloodied Blade` | Causes an explosion of gore that inflicts Bleeding |
| `Gladiator's Prowess` | Causes a Bleeding explosion |

Two rules keep this from looping forever. Consuming a debuff makes the enemy immune to that debuff for 1 second, and only one consumption benefit can happen at a time.

<figure class="diagram flow flow--cols-4 diagram--ready">
<ol>
<li><span class="flow__n">1</span><strong><code>Parry</code></strong> <span>Ready your buckler, targe or off-hand sword. The next hit is turned aside</span></li>
<li><span class="flow__n">2</span><strong>Parried</strong> <span>The attacker takes 50% more Attack damage and cannot evade. 2 seconds</span></li>
<li><span class="flow__n">3</span><strong>Payoff</strong> <span><code>Engage</code>, <code>Bloodied Blade</code> or <code>Gladiator's Prowess</code> consume it for an explosion</span></li>
<li><span class="flow__n">4</span><strong>Frenzy Charge</strong> <span><code>Engage</code> grants 1 to 3. Spend one on a stance skill to skip the Parry next time</span></li>
</ol>
<figcaption>Parry is a loop, and the Frenzy Charge is its shortcut.</figcaption>
</figure>

<aside class="callout callout--warn">
<span class="callout__label">Heads-up</span>

Parrying builds Heavy Stun buildup on you. Your Evasion rating gives you a chance to avoid that buildup, so a Parry build wants Evasion on the shield, not only Armour.
</aside>

## Frenzy Charges

Frenzy Charges are the Duelist's skip button. The game's keyword text is blunt about them: they "do not grant any inherent benefits, but can be consumed to fuel many skills and other effects." You hold up to three, and they last 15 seconds.

Spending one triggers a skill's bonus effect without the usual condition. `Bloodied Blade` produces its bleeding explosion on every target it hits. `Sand Scour` fires its sand disks and puts you in Sand Stance with no heavy stun required.

You get them from:

- `Engage`, which grants 1 to 3 when it consumes Parried
- `Rending Dash`, which grants one per kill, more for Rare and Unique enemies
- `Combat Frenzy`, a spirit gem, when your crowd control lands
- **Bait and Switch**, a Master-at-Arms Defensive Style, when you deflect a hit

This is why builds that never Parry still work. Feed charges into the stance skill and you reach the same place.

## Buried Blades and Primed for Stun

**Buried Blades** are swords left standing in the ground. `Earthrend`, `Blade Plunge` and `Rain of Steel` create them, up to ten at a time, and each lasts 8 seconds.

They start inert. Hit one with a lightning beam and it charges for 4 seconds, converts fully to Lightning damage, and starts zapping up to three nearby enemies. `Charged Slash` and `Blade Conduit` are the usual charging tools. `Blade Plunge` detonates every blade in reach, and channelling it longer doubles the damage.

The loop is therefore: bury, charge, detonate. The [skills list](/duelist-skills/) breaks down which gems play each part.

**Primed for Stun** is the other new keyword you will see on tooltips. An enemy is Primed for Stun once its Heavy Stun buildup passes a threshold: 40% on Normal enemies, 50% on Magic, 60% on Rare and 70% on Unique. `Sand Scour` and `Gladiator's Prowess` heavy-stun any enemy that is Primed, which is how you reach Sand Stance on demand.

## Blood Loss and bleeding in patch 1.0

Patch 1.0 reworked bleeding, and the Duelist is the class built to use the new version.

**Bleeding** now deals Physical damage over time equal to 30% of the pre-mitigation Physical damage of the hit that caused it, up from 15%. It lasts 8 seconds on monsters, up from 5. In exchange, bleed was removed from the passive tree, and the Bleed and Incision support gems can no longer be obtained. You are meant to inflict it with skills, not gear.

**Blood Loss** is the mechanic built on top. The game defines it as all Physical damage over time a target has taken, bleeding included, accumulated into one number. It is capped at the Life the target is missing.

Blood Loss matters because skills consume it. `Rending Dash` makes its targets lose Life equal to a share of the Blood Loss it consumes. That is Life loss, not damage, so Armour, resistances and Energy Shield do nothing against it. The [bleed build guide](/duelist-bleed-build/) walks through the full combo.

## Swords, weapon sets and what goes in your off hand

All 23 new gems require a sword, and most accept either kind. Three have a firm requirement:

- `Blade Plunge` needs a single two-handed sword
- `Gladiator's Prowess` needs two one-handed swords
- `Cyclone` accepts both, but has 35% less Attack Speed while dual wielding

Two-handed swords are the damage choice. Patch 1.0 set them at about 1.3 times the damage of one-handed swords, down from 1.4. Nearly all critical strike chance was also removed from the passive tree, so crit now comes from your weapon.

A one-handed sword leaves the off hand free, and that is where the class gets interesting:

| Off hand | What it gives you | Who wants it |
|---|---|---|
| Second one-handed sword | More Attack Speed, `Gladiator's Prowess` | Dual-wield builds |
| Buckler or targe | Parry and Block | Parry-driven builds, bosses |
| Nothing yet | Swap to a two-handed sword on weapon set two | Everyone, by Act 3 |

PoE 2 gives every character two weapon sets, and skills switch sets automatically. The standard leveling arrangement is two one-handed swords on set one for clearing and a two-handed sword on set two for bosses. Master-at-Arms adds a third set.

## Which Duelist build should you play first?

The class has one build that asks nothing of you and several that ask a lot.

Start with the [Perforate bleed build](/duelist-bleed-build/). Its three core gems are all available by level 14, it clears with one button, and it never needs a Parry or a stance.

From there, the [Cyclone build](/cyclone/) is the step up in speed, and the [Squire Knight](/knight-build/) is the build to roll once you have a second set of gear. The [ascendancy comparison](/duelist-ascendancy/) explains which of the two classes each build wants, and the [leveling guide](/duelist-leveling/) covers the campaign act by act.
