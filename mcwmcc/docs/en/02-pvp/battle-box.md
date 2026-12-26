---
document_id: battle_box
title: Battle Box
category: PvP
group: pvp
order: 1
status: active
last_updated: 2026-12-26
description: 9/9 wool capture rules, 12s hidden-map Bonus Kit selection, map-variant Sparks and Orbs, Wool Clutch, Mid Pads, and scoring.
---

# Battle Box

| Field | Value |
| :--- | :--- |
| **Category** | Team Round-Robin PvP |
| **Rounds** | `3-4` teams: **Double Round-Robin (`6` rounds)**; `5-10` teams: **Single Round-Robin (`5-9` rounds)** |
| **Duration** | `12s` Bonus Kit select + `60s` combat + `6s` Round Over per round |
| **Maps** | Randomly rotated (hidden pre-round) across `3` themes on `5` arenas: **Canal Bridges** (lava moat + `4` narrow bridges), **Sunken Fortress** (recessed center + `4` corner bunkers with doors), **Twin Towers** (`2` watchtowers + upper bridge) |
| **Reconnect** | Eliminated (Current Round) |
| **Enemy Visibility** | Hidden enemy Nametag & HP |

---

## Objective & Rules

Two teams fight in an enclosed arena. The **sole win condition** for a round is **filling all `9/9` center wool slots with your team's color**.

- If `60s` expire before either team fills `9/9` wool, the round is a **Draw** - **even if one team eliminated the entire opposing team**.
- If both teams are eliminated before `9/9` wool is placed, the round is a **Draw**.
- With an odd number of teams, `1` team receives a **Bye Round** each round.

---

## Bonus Kit Selection (`12s`, Hidden Map) & Loadouts

During the `12s` kit phase, players move freely inside a sealed lobby behind opaque concrete gates and **cannot see the map**. The map is revealed only when the gates open for combat. As teammates pick or switch kits, the team's hotbar updates live to show which kits are taken.

- **Shared Base Kit (Unbreakable):** Full team-colored Leather Armor, Stone Sword, Bow + `6` arrows, **Shears (Efficiency V)**, and **`64` infinite team-colored Wool** starting in the off-hand (freely movable to the hotbar with `F`; auto-refills to `64` after placing in the `3x3` pit).
- **`4` unique Bonus Kits per team** *(auto-assigned in order `Ranged -> Assault -> Healer -> Flanker` if time expires; kit items adapt to the revealed map)*:

| Bonus Kit | Canal Bridges | Sunken Fortress | Twin Towers |
| :--- | :--- | :--- | :--- |
| **Ranged** | Crossbow (Quick Charge I) + `8` arrows + `1x` Spark of Levitation | Crossbow (Piercing II, Quick Charge I) + `6` arrows + `3x` Spectral Arrow | Bow (Power I) + Crossbow (Multishot) + `8` arrows |
| **Assault** | `1x` Orb of Harming + `2x` Wind Charge | `2x` Splash Harming I + `2x` Cobweb (expires `6s`) | `1x` Orb of Harming + `1x` Orb of Levitation |
| **Healer** | `1x` Splash Healing II + `1x` Spark of Regeneration | `1x` Orb of Regeneration + `1x` Splash Healing I | `2x` Splash Healing II |
| **Flanker** | `2x` Spark of Speed + Sword (Knockback I) | `2x` Spark of Speed + Chainmail Chestplate | `1x` Spark of Speed + `1x` Spark of Levitation + Boots (Feather Falling III) |

---

## Special Mechanics

- **Sparks (instant activation):**
  - <img class="wiki-item-icon" src="./media/items/spark_speed.png" width="28" height="28" alt="spark_speed"> **Spark of Speed:** Right-click grants **Speed II** (`6s`).
  - <img class="wiki-item-icon" src="./media/items/spark_regen.png" width="28" height="28" alt="spark_regen"> **Spark of Regeneration:** Right-click heals **`+1.5 HP/s` for `4s` (`+6 HP`)** directly, bypassing the No-Regen rule.
  - <img class="wiki-item-icon" src="./media/items/spark_levitation.png" width="28" height="28" alt="spark_levitation"> **Spark of Levitation:** Right-click self-levitates (**Levitation III**, `2.0s`); left-click hit lifts an enemy (**Levitation II**, `2.5s`).
- **Orbs (thrown AoE, `3.5`-block radius):**
  - <img class="wiki-item-icon" src="./media/items/orb_regen.png" width="28" height="28" alt="orb_regen"> **Orb of Regeneration:** Creates a healing zone restoring **`+1.5 HP/s` for `5s`** to **teammates only**.
  - <img class="wiki-item-icon" src="./media/items/orb_harming.png" width="28" height="28" alt="orb_harming"> **Orb of Harming:** **`0.5s`** telegraph, then deals **`5.0` HP** damage to **enemies only**.
  - <img class="wiki-item-icon" src="./media/items/orb_levitation.png" width="28" height="28" alt="orb_levitation"> **Orb of Levitation:** Applies **Levitation II** (`3s`) to **enemies only**.
- **Timed Cobweb:** Placeable inside the combat zone outside the `3x3` wool pit and spawn rooms; disappears automatically after **`6s`** (drops nothing if broken).
- **Wool Clutch:** Placing wool in the `3x3` pit plays a rising audio cue from `1/9` to `8/9`, triggers a steal warning sound and ActionBar alert for the enemy team at **`6/9`, `7/9`, and `8/9`**, and plays a capture sound at **`9/9`**.
- **Natural regen disabled:** Players do not regenerate health naturally. Health recovers **only** from healing potions or Spark/Orb of Regeneration.
- **Contested Mid Pads:** `2` pedestals sit `6-7` blocks on either side of the `3x3` pit with glowing bases, particle columns, glowing items, and countdown holograms.
  - **Unlock time:** **`13s`** after combat starts (`1v1` opens `1` alternating pedestal after **`11s`**).
  - **Map-specific pairs:**

| Map Theme | Pedestal 1 (Healing) | Pedestal 2 (Tactical) |
| :--- | :--- | :--- |
| **Canal Bridges** | `1x` Splash Healing II | `2x` Wind Charge |
| **Sunken Fortress** | `1x` Splash Healing II | `1x` Splash Slowness I + `3x` Spectral Arrow |
| **Twin Towers** | `1x` Splash Healing II | `1x` Splash Instant Damage I |

---

## Scoring

Normalized by matches per team: `scale = clamp(9.0 / matchesPerTeam, 1.0, 2.0)`.

- **Round win:** `round(160 x scale)` team coins, split evenly. Examples: `10` teams = `160`; `4` teams = `240`; `3` teams = `320`.
- **Round draw:** `round(60 x scale)` team coins, split evenly. Examples: `10` teams = `60`; `4` teams = `90`; `3` teams = `120`.
- **Elimination:** `round(60 x scale / enemyTeamSize)` individual coins (before `scale`: `4v4 = 15`, `3v3 = 20`, `2v2 = 30`).

---

## Notes

- If a team has more than `4` players, extra members beyond the `4` unique Bonus Kits receive **Ranged**.
- Disconnecting during kit selection releases that kit for teammates to claim and removes the player from the round.
- Kill credit lasts **`10s`**, including enemy self-damage from splash potions, Orbs, or falling into lava after taking a hit.
- Any active fire is extinguished immediately when combat starts.
