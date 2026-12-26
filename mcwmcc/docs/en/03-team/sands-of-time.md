---
document_id: sands_of_time
title: Sands of Time
category: Team
group: team
order: 1
status: active
last_updated: 2026-12-26
description: Instanced MCC 31 team dungeon, independent hourglass (180s cap / 600s max), 99 Sand, 24 Rusty Keys, vaults, puzzles, and Combat Room Lockdown.
---

# Sands of Time

| Field | Value |
| :--- | :--- |
| **Category** | Cooperative Dungeon Exploration (PvE / Time Management) |
| **Rounds** | `1` match |
| **Duration** | Independent team timer: starts **`120s`** (teams `<= 2` players: **`150s`**); **`+10s`/Sand** (teams `<= 2` players: **`+13s`**); **Hourglass Cap `180s`**; **Hard Match Cap `600s` (`10` min)** |
| **Maps** | **Instanced dungeon per team** built on the **MCC 31** layout |
| **Reconnect** | Eliminated (Full Match) |
| **Enemy Visibility** | Hidden other-team Nametag & HP; **permanent Night Vision** |

---

## Objective & Rules

Each team explores its own dungeon instance and independent hourglass. Members gather coins, sand, and keys across `4` dungeon branches, then bank coins at the **Sphinx Altar** or escape through the **Exit Portal** before their hourglass hits `0s` (or the `10`-minute hard cap). When time expires, anyone still inside is locked in and loses all unbanked coins.

---

## Starting Gear

- **Iron Chestplate** + team-colored Leather Armor.
- **Iron Sword**, **Iron Pickaxe**, **Bow + `16` arrows**.
- **`16` Cooked Beef**, **`32` Torches**.

---

## Hub Layout (`35x35`) & MCC 31 Distribution

The central Hub features a circular water moat, `4` diagonal bridges, and `3` landmarks with guide holograms:

- **Hourglass (Hub Center):** Hold Sand and **right-click** to deposit **one block at a time**. Always refillable whenever below the **`180s`** cap.
- **Sphinx Altar:** Early coin banking to secure coins; charges a **`20%` fee**.
- **Exit Portal:** **Stand inside for `2.5s`** to safely extract and retain **`100%` of carried coins** (shows a progress bar and warns if carrying keys).
- **Glass Cage & Emerald Pedestal:** Holds downed teammates; spend **`1` Sand** at the Emerald pedestal to rescue them.

Across the dungeon, **`99` Sand** and **`24` Rusty Keys** are distributed across `6` zones:

| Zone | Sand | Rusty Keys |
| :--- | :---: | :---: |
| **Hub** | `20` | `17` |
| **Hub Side** | `8` | `0` |
| **Red Path** | `14` | `1` |
| **Blue Path** | `27` | `3` |
| **Gold Path** | `14` | `0` |
| **South Path** | `16` | `3` |

---

## Dungeon Mechanics

- **`4` Vault Rooms & Keys:**
  - <img class="wiki-item-icon" src="./media/items/sot_key_blue.png" width="26" height="26" alt="sot_key_blue"> **Blue Vault Key**, <img class="wiki-item-icon" src="./media/items/sot_key_red.png" width="26" height="26" alt="sot_key_red"> **Red Vault Key**, <img class="wiki-item-icon" src="./media/items/sot_key_green.png" width="26" height="26" alt="sot_key_green"> **Green Vault Key**: Unlocks the matching Vault for **`+180` coins**.
  - <img class="wiki-item-icon" src="./media/items/sot_key_gold.png" width="26" height="26" alt="sot_key_gold"> **Gold Vault Key**: Unlocks the Gold Vault for **`+350` coins**.
  - <img class="wiki-item-icon" src="./media/items/sot_key_rusty.png" width="26" height="26" alt="sot_key_rusty"> **Rusty Key**: Opens **Rusty Doors** throughout the dungeon.
- **Doors & puzzles:** Includes Rusty Doors, Sand Sacrifice gates (`1` Sand), a Red Key target puzzle, lever gates, a 2-tier piston staircase, a 2-switch gold vault, switch-unlocked secret stashes, Piston Parkour, Water Tower, Door Maze, Trapdoors, Cracked Walls, a spiral staircase ladder, and ceiling-drop mobs. All switches show guide holograms and toggle state visually.
- **Spawners (disabled by Torch):** Mobs spawn when entering rooms; in the deep mob pits and dark chamber, Spawners trigger up to `2` extra waves every **`12s`** while an active player is inside that room. Placing a Torch within **`2` blocks** disables the Spawner.
- **Combat Room Lockdown:** When mobs spawn inside a room with an active player inside, all connecting doorways seal with unbreakable red glass until every mob in the room is defeated (or Creepers detonate; Magma Cubes do not split). Clearing the room restores every doorway to its prior state, including unopened Rusty Doors, Cracked Walls, and Trapdoors.
- **Coin piles:** <img class="wiki-item-icon" src="./media/blocks/gold_ore.png" width="22" height="22" alt="gold_ore"> **Small (`+15` coins)**, <img class="wiki-item-icon" src="./media/blocks/deepslate_gold_ore.png" width="22" height="22" alt="deepslate_gold_ore"> **Medium (`+30` coins)**, <img class="wiki-item-icon" src="./media/blocks/raw_gold_block.png" width="22" height="22" alt="raw_gold_block"> **Large (`+50` coins)**.
- **Item protection & Coin Bag:**
  - On death, caging, or disconnect, **Vault Keys, Rusty Keys, and Sand** relocate onto nearby dry floor to keep them out of lava pits.
  - Dying deducts **`20%`** of carried coins and drops a <img class="wiki-item-icon" src="./media/items/sot_coin_bag.png" width="26" height="26" alt="sot_coin_bag"> **Coin Bag (`80%`)** that **only teammates can pick up**.
- **Traps & room resets:** Silverfish tripwires vanish immediately after triggering once; arrow dispensers can be broken with a pickaxe. If every player inside a locked room goes down or disconnects, the doors unlock automatically and remaining mobs clear.
- **Even team split:** All coins banked at the Sphinx Altar or extracted via Exit Portal split evenly into every teammate's individual score (including the Sand Keeper).

---

## Notes

- **Permanent Night Vision** (no particles) stays active throughout the match (including after cage rescue, reconnect, and spectating) and clears when the match ends.
- PvP is disabled; players may only break or place designated resource blocks and torches.
- Mobs drop no junk items or XP (only coin rewards by mob type).
- A team's run ends immediately once all members have extracted, been caged, or been eliminated.
- **Hunger** is **enabled** in Sands of Time.
- Inside Vault rooms, mobs spawn only in the entrance foyer (never behind a locked Vault door).
