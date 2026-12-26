---
document_id: sky_battle
title: Sky Battle
category: PvP
group: pvp
order: 2
status: active
last_updated: 2026-12-26
description: 3 rotating maps (Medieval, Candy Land, Mesa), Solo vs Team, 4-tier chests, mobile Creeper bomb, TNT Jump, dual border, and scoring.
---

# Sky Battle

| Field | Value |
| :--- | :--- |
| **Category** | Aerial Survival PvP |
| **Rounds** | `3` rounds |
| **Duration** | **`120s`/round** in **Solo** (`1` player/team); **`150s`** for teams with `<= 4` teams; **`210s`** for `>= 5` teams (+ `6s` `Round Over` + `5s` countdown) |
| **Maps** | Rotating without repeats across **`3` MCC maps** (`sky_battle_0..2`): **`Medieval`** (2-tier castle), **`Candy Land`** (doughnut + `SOUL_SAND` bubble elevators), **`Mesa`** (multi-tier red canyon); each has `10` team islands, `10` mid islands, `4` Hub islands (`DIAMOND_ORE`), and Center (`2x DIAMOND_ORE`) |
| **Reconnect** | `ELIMINATE_CURRENT_ROUND` |
| **Enemy Visibility** | Hidden enemy Nametag & HP |

---

## Objective & Rules

Teams spawn on outer islands, gather resources from chests, and advance toward the center island while horizontal and vertical borders close in. Round placement prioritizes **elimination order**: the team with the **last eliminated member** wins `#1` (even if that member later dies in the finale). If time expires with multiple teams alive, ranking uses alive count and total HP (no tied `#1`).

---

## Starting Gear (`Unbreakable`)

- Team-colored Leather Helmet & Chestplate, **`Stone Sword`** (slot `0`), **`Iron Pickaxe` (`Efficiency II`)** (slot `1`), **`Bow`** (slot `2`), **`8x Cooked Beef`** (slot `3`), **`3` arrows** (slot `8`).
- **`64` infinite team-colored Concrete defaulting to `OFF_HAND`** (TGTTOS-style: freely movable / press `F`, auto-refills the existing stack on place and via periodic refill without duplicating into the hotbar; cannot be dropped).

---

## Special Mechanics

- **Empty island chest lock:** Only chests on spawn islands **with an assigned team** receive loot and can be opened; unoccupied island chests remain locked.
- **`4`-tier randomized chests (`Solo` vs `Team`):**
  - **Mode rule:** **`Sky Battle Solo`** activates ONLY IF every team has **`1` player (`maxTeamSize <= 1`)** (`120s`/round, solo Starter chests, **`Spark of Regeneration`** at Hub). From **`>= 2` players/team**, standard **Team Sky Battle** applies (full teammate Starter chests and AoE `Orb of Regeneration` at Hub).
  - **Tier 0 - Starter (Team island):** Light armor, `IRON_INGOT` (`1` Solo / `2` Team), wood/sticks, arrows (`4` Solo / `8` Team), `Golden Apple`, `1x TNT` (adds `Chainmail Chestplate` in Team mode).
  - **Tier 1 - Mid Island:** Random iron armor, `Iron Sword` or `Crossbow (Quick Charge I)`, arrows, `TNT`, `Cobweb`, `Splash Healing I`, <img class="wiki-item-icon" src="./media/items/spark_speed.png" width="22" height="22" alt="spark_speed"> **`Spark of Speed`** / <img class="wiki-item-icon" src="./media/items/spark_levitation.png" width="22" height="22" alt="spark_levitation"> **`Spark of Levitation`**, and `50%` **`Fishing Rod`** (hooked enemy sets `lastDamager` for `10s`).
  - **Tier 2 - Hub (`4` islands):** Iron armor, `Crossbow (Quick Charge I)` or `Bow (Power I)`, `Ender Pearl`, `Golden Apple`, `TNT`, and <img class="wiki-item-icon" src="./media/items/spark_regen.png" width="22" height="22" alt="spark_regen"> **`Spark of Regeneration`** *(Solo)* or <img class="wiki-item-icon" src="./media/items/orb_regen.png" width="22" height="22" alt="orb_regen"> **`Orb of Regeneration`** *(Team)* / <img class="wiki-item-icon" src="./media/items/orb_harming.png" width="22" height="22" alt="orb_harming"> **`Orb of Harming`** / <img class="wiki-item-icon" src="./media/items/spark_levitation.png" width="22" height="22" alt="spark_levitation"> **`Spark of Levitation`**.
  - **Tier 3 - Center (`4` Center chests, Hologram `★ CENTER LOOT ★`):** `Iron Chestplate (Prot I)`, `Iron Sword (Sharp I)`, `Diamond` armor piece, `2x Ender Pearl`, <img class="wiki-item-icon" src="./media/items/creeper_bomb.png" width="24" height="24" alt="creeper_bomb"> **`Creeper Bomb x1`** (`mcc:creeper_bomb`), `2x TNT`, and <img class="wiki-item-icon" src="./media/items/orb_harming.png" width="22" height="22" alt="orb_harming"> **`Orb of Harming`** / <img class="wiki-item-icon" src="./media/items/orb_levitation.png" width="22" height="22" alt="orb_levitation"> **`Orb of Levitation`** / `Splash Harming`.
- **Selective loot drop:** Eliminations **on islands** (not `VOID`) drop valuable items (filtering out infinite team concrete, leather armor, and `Unbreakable` starter gear).
- **Mobile Creeper bomb:** Immediately ignites on spawn (`setIgnited(true)` + `ignite()`, blast radius `3`, fuse **`38` ticks ≈ `1.9s`**). Immune to early death from hits or environmental damage; players can melee/shoot to launch it (horizontal velocity **`1.20`** walking / **`1.45`** sprinting, vertical arc **`0.45`**) and kill credit (`creeperOwnerTag`) transfers to the last attacker.
- **Enhanced TNT Jump:** Placed `TNT` ignites immediately (`40` ticks = **`2.0s`**). When exploding within **`5.0` blocks** of the owner, grants stronger knockback along escape/look direction, caps self-damage from `TNT` at **`4.0` raw HP**, and reduces landing fall damage within **`4.5s`** to `40%` (max **`2.0` HP**).
- **`Cobweb` auto-clear & zero-damage `Ender Pearl`:** Placed `Cobweb` despawns after **`12s`**; `Ender Pearl` teleports deal zero impact and fall damage (`200ms`).
- **Crafting & Auto-Smelt:** Maps retain `Crafting Table`, **`IRON_ORE`** (drops `IRON_INGOT` directly), and **`DIAMOND_ORE`** on Hub & Center islands (drops **`DIAMOND`** directly).
- **Dual Border:** Applies **Global Border Standard** shrinking horizontally to **`0m`** (no flinch) plus a **vertical border** with a **`15s`** HUD warning and ceiling/floor particles (`centerY - 5`).

---

## Scoring (Base Coins)

- Survival per elimination of another player: **`+2` coins** (scaled by participant count).
- Elimination: **`+40` coins** per kill.
- Round survival bonus: **`+50` coins**.
- Last team standing bonus: **`+50` coins**.
- Team placement bonus (`10`-team table, scaled when `< 10` teams): **`65 / 55 / 46 / 37 / 29 / 22 / 16 / 12 / 8 / 5` coins**.

---

## Notes

- During `GAME_INTRO` and `COUNTDOWN`, chest opening, running, jumping, placing/breaking blocks, and item usage are locked.
- **Hunger** and natural regeneration are **enabled** in Sky Battle.
- Disconnecting during `COUNTDOWN` eliminates the player from the round immediately.
- Infinite team concrete runs a periodic refill task as secondary protection; kill credit (`lastDamager`) lasts **`10s`**, including void knockbacks and border damage.
