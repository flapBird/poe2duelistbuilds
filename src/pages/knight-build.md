---
layout: ../layouts/GuideMarkdown.astro
guide: knight-build
lead: >-
  The Knight is the Duelist ascendancy that fights with a Squire, a companion you gear yourself,
  and with banners powered by Glory. This PoE2 Duelist Knight build guide covers two working
  setups for patch 1.0: a Squire Knight and a Blood Cyclone Knight.
---

## What a Knight build does

A Knight Duelist is two characters. You fight with your sword skills as normal, and a **Squire** fights beside you using skills you socketed into him. Around that, you plant banners that cost **Glory** and spend it to become **Honourbound**.

That gives the ascendancy two distinct ways to play:

- **Squire Knight.** The Squire does a large share of the damage. You gear him carefully and pick skills that set up his kills.
- **Blood Cyclone Knight.** You do the damage with `Cyclone`, and the **Vaal Standard** turns every banner into Blood Fields that supercharge the spin.

Both are covered below. If you have not met the other ascendancy yet, the [ascendancy comparison](/duelist-ascendancy/) explains why the Knight wants more gear than the [Master-at-Arms](/master-at-arms/).

| | Squire Knight | Blood Cyclone Knight |
|---|---|---|
| Your job | Set up, stay alive | Spin |
| Standard | Any. `Karui` if you use Warcries | `Vaal` |
| Main damage | The Squire | `Cyclone`, Blood-Enhanced |
| Gear needed | Two sets | One set |
| Best as | Second character | First or second character |

## Setup 1: the Squire Knight

### How the Squire works

`Esteemed Mentor` grants **Summon Squire**, "a Reviving Companion" who follows you permanently. You give him equipment in the Skills panel, and he uses the skill gems you socket into his summon skill.

The rules that matter for building around him:

| Rule | What it means for you |
|---|---|
| Only non-talisman melee martial weapons | Swords, axes, maces, spears, daggers and similar |
| Only Melee Attacks, Warcries and Marks | No spells, no movement skills, no buffs |
| Cannot use Skills granted by Equipment | His skills come from the gems you socket |
| 20% more Damage per different Skill used in the past 8 seconds | Give him three or four skills, not one |
| Takes 80% less Damage, +30% to all Elemental Resistances | He is hard to kill, but not unkillable |
| Revives 15 seconds after dying | Expect downtime if he goes down on a boss |

His damage comes from his weapon more than from anything else. A Squire with an outdated sword cannot keep up in the later acts, so budget for his upgrade every few levels.

### What to socket

Reports from launch put the Squire's sockets at up to five gems, depending on your level. Three melee attacks plus a Warcry or a Mark is the shape most guides agree on.

| Squire's weapon | Gems | Why it works |
|---|---|---|
| Spear | `Blood Hunt`, `Bloodhound's Mark` | `Blood Hunt` causes a blood explosion and consumes Bleeding when he hits an enemy that has Blood Loss. Mark the target, let your sword skills bleed it, and the Squire detonates it |
| Sword | `Haemorrhage`, `Perforate`, `Intimidate` | `Haemorrhage` makes your Bleeding land faster. `Intimidate` buffs both of you |
| Sword | `Earthrend`, `Charged Slash` | He buries blades and charges them, and repeats both for steady clearing damage |
| Mace | `Boneshatter`, `Armour Breaker` | A sturdy physical option if you find a good mace |

`Seismic Cry` and `Infernal Cry` can go on any compatible weapon, and they count toward his variety bonus.

### Your own skills

Your job is to apply what the Squire detonates. For the spear setup, that is Bleeding and Blood Loss:

- `Perforate`, for its rapid Bleeding hits
- `Bloodied Blade`, for its explosion against Parried targets
- `Engage`, to consume Parried and generate Frenzy Charges
- `Herald of Blood`, the spirit gem that boosts Bleeding magnitude

This is the same core as the [bleed build](/duelist-bleed-build/), with a companion on top.

<figure class="diagram flow diagram--blood">
<ol>
<li><span class="flow__n">1</span><strong>Mark</strong> <span>The Squire casts <code>Bloodhound's Mark</code> on the target</span></li>
<li><span class="flow__n">2</span><strong>Bleed</strong> <span>Your <code>Perforate</code> stacks Bleeding, which becomes Blood Loss</span></li>
<li><span class="flow__n">3</span><strong>Detonate</strong> <span>His <code>Blood Hunt</code> hits a target that has Blood Loss, causing a blood explosion and consuming it</span></li>
</ol>
<figcaption>The Squire Knight loop: you apply the damage over time, he detonates it.</figcaption>
</figure>

### Ascendancy priorities

Your route through the tree is whatever is shortest to the next node. This is the order to aim for.

1. `Esteemed Mentor`. The Squire is the build.
2. `Bannerlord`, and take the `Karui` Standard if you gave him Warcries. Otherwise any Standard works.
3. `Glorious Entrance`, for a banner on demand from `Liberator's Chariot`.
4. `Honourbound` and `Oathsworn`, for Valour and the Shrine buff.
5. `Lead the Crusade`. Take Crusade of Justice for bosses.
6. `Righteous Bastion`, if you build Block.

## Setup 2: the Blood Cyclone Knight

This setup keeps the damage on your character. You spin `Cyclone` through packs, and the Vaal Standard makes the ground beneath you work for you.

### The loop

1. Build Glory. Your banner generates it as you hit, and a Knight passive generates 1 Glory every 2 seconds for Skills which require Glory.
2. Place a banner. It costs 100 Glory and, with the **Vaal Standard**, "Creates 2 Blood Fields".
3. Spin over the Blood Fields. `Cyclone` becomes **Blood-Enhanced** when it spins over Blood Ground. It then inflicts Bleeding and sends out one wave every 0.62 seconds in a spiral.

The enhancement lasts 6 seconds after you leave the blood, so keep a fresh field under you.

### Gems

| Slot | Gem | Role |
|---|---|---|
| Main | `Cyclone` | Clear. Accepts a two-handed sword or dual one-handed swords |
| Single target | `Worldcutter` | Channelled hit that leaves Blood Ground when used from Blood Stance |
| Stance | `Bloodied Blade` | Gets you into Blood Stance against a Parried boss |
| Warcry | `Intimidate` | Enemies take 10% increased damage |
| Charges | `Blood Rage` | Frenzy Charges, so you skip the Parry |
| Banner | `War Banner` | Your Glory spend and your Blood Fields |
| Spirit | `Herald of Blood` | 10% to 29% increased Magnitude of Bleeding you inflict |

`Cyclone` has 35% less Attack Speed while dual wielding, so a two-handed sword is the usual choice. The [Cyclone build guide](/cyclone/) has the full gem breakdown and the level 22 unlock.

### Ascendancy priorities

1. `Esteemed Mentor`. Even a lightly geared Squire is free damage.
2. `Bannerlord`, with the `Vaal` Standard.
3. `Lead the Crusade`, so your banners come back faster.
4. `Honourbound` and `Oathsworn`.
5. `Glorious Entrance`, then `Righteous Bastion`.

## Glory, Valour and Honourbound

The Knight's resources are worth understanding, because two of them gate your cooldowns.

**Glory** is spent by banners and by `Liberator's Chariot`. You build it by hitting enemies with a banner active, and the Knight's passives add a steady trickle: 1 Glory every 2 seconds from a small passive, 3 from `Lead the Crusade`.

**Valour** is what Glory turns into. It grants 1% more Armour and Evasion per point, with a default maximum of 40. `Honourbound` gives 4 Valour per 10 Glory consumed, so one banner fills the bar.

**Honourbound** is the payoff. At maximum Valour, your Strikes consume 5 Valour each to trigger Waves of Justice. `Oathsworn` adds a random non-damaging Shrine buff for 20 seconds when it starts.

<figure class="diagram flow">
<ol>
<li><span class="flow__n">1</span><strong>Glory</strong> <span>Build it by hitting enemies with a banner active. Knight passives add 1 every 2 seconds, 3 with <code>Lead the Crusade</code></span></li>
<li><span class="flow__n">2</span><strong>Valour</strong> <span>Placing a banner spends 100 Glory. <code>Honourbound</code> turns each 10 Glory into 4 Valour, so one banner fills the 40-point bar</span></li>
<li><span class="flow__n">3</span><strong>Honourbound</strong> <span>At maximum Valour your Strikes consume 5 Valour each to trigger Waves of Justice. <code>Oathsworn</code> adds a Shrine buff for 20 seconds</span></li>
</ol>
<figcaption>How a banner becomes damage.</figcaption>
</figure>

<aside class="callout callout--tip">
<span class="callout__label">Rotation tip</span>

Spend Glory in 100-point chunks. Each banner is a full Valour bar, so dumping two banners back to back wastes the second one while you are already Honourbound.
</aside>

## Choosing your Standard

`Bannerlord` is a permanent pick of one of five faction Standards. Each changes what appears when you place a banner.

| Standard | Effect | Take it for |
|---|---|---|
| <span class="chip chip--blood">Vaal</span> | Creates 2 Blood Fields | `Cyclone`. This is the Blood Cyclone pick |
| <span class="chip chip--sand">Karui</span> | Creates 3 earthen protrusions that Warcries shatter into Slams | `Intimidate` and other Warcries |
| <span class="chip chip--ready">Maraketh</span> | Creates 3 Whirlwinds | Blinding and slowing packs |
| <span class="chip chip--ready">Kalguuran</span> | Creates 6 Runemarks that apply Electrocution buildup | Lightning builds |
| <span class="chip chip--plain">Ezomyte</span> | Banner Auras also apply your socketed Curse Skills | Curse builds |

## Gear

You are gearing two characters, so priorities matter.

**The Squire's weapon comes first.** It is his damage. Upgrade it every few levels through the campaign, and put your best Physical or elemental sword on him if he is your main dealer.

**For the Squire's armour**, Life and resistances on helmet, body armour, gloves and boots. His 80% reduced damage taken means he survives most hits anyway.

**For yourself**, the usual melee list: Life and resistances to cap, Armour or Evasion, and Physical damage, Attack Speed and melee skill levels on the sword. Body Armour with Spirit reservation pays for `Herald of Blood`.

## Leveling a Knight

You cannot become a Knight until you finish the Trial of the Sekhemas in Act 2, so the first twenty levels are ordinary Duelist leveling. The [leveling guide](/duelist-leveling/) covers that stretch act by act.

Once `Esteemed Mentor` is allocated, the Squire appears with no gear. Give him your previous weapon and whatever armour you have spare, then socket one or two melee attack gems. He contributes from that moment.

## Is the Knight build right for you?

**Play a Knight if** you like companions, you have a stash of gear to hand down, or you want to spin `Cyclone` over your own blood fields.

**Play a [Master-at-Arms](/master-at-arms/) instead if** this is your first character of the league. It needs one set of gear and its bonuses are immediate.
