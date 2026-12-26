---
document_id: sands_of_time
title: Sands of Time
category: Team
group: team
order: 1
status: active
last_updated: 2026-12-26
description: Instanced MCC 31 team dungeon, independent hourglass (180s cap / 600s max), 99 Sand, 24 Rusty Keys, Spawner Hybrid, and Combat Room Lockdown.
---

# Sands of Time

| Field | Value |
| :--- | :--- |
| **Category** | Cooperative Dungeon Exploration (PvE / Time Management) |
| **Rounds** | `1` match |
| **Duration** | Independent team timer: starts **`120s`** (teams `<= 2` players: **`150s`**); **`+10s`/Sand** (teams `<= 2` players: **`+13s`**); **Hourglass Cap `180s`**; **Hard Match Cap `600s` (`10` min)** |
| **Maps** | **Instanced dungeon per team** built on the **MCC 31** layout (`sands_of_time_<slot>`, spaced `360` blocks on Z-axis; `4` pre-generated copies, extra built for `5-10` teams) |
| **Reconnect** | `ELIMINATE_MATCH` |
| **Enemy Visibility** | Hidden other-team Nametag & HP; **permanent Night Vision** |

---

## Objective & Rules

Each team owns a completely independent dungeon instance and hourglass. Members collect coins, sand, and keys across `4` dungeon branches, then bank coins at the **Sphinx Altar** or exit through the **Exit Portal** before their hourglass hits `0s` (or the `10`-minute hard cap). When time expires, anyone still inside is locked in and loses all unbanked/unextracted coins.

---

## Starting Gear

- **`Iron Chestplate`** + team-colored Leather Armor.
- **`Iron Sword`**, **`Iron Pickaxe`**, **`Bow` + `16` arrows**.
- **`16` Cooked Beef**, **`32` Torch**.

---

## Hub Layout (`35x35`) & MCC 31 Distribution

The central Hub features a circular water moat, `4` diagonal bridges, and `3` landmarks with guide holograms:

- **Hourglass (Hub Center):** Hold Sand and **right-click** to deposit **one block at a time** (no automatic pickup when walking past). Always refillable whenever below the **`180s`** cap.
- **Sphinx Altar:** Early coin banking to secure funds; charges a **`20%` fee**.
- **Exit Portal:** **Stand inside for `2.5s`** to safely extract and retain **`100%` of carried coins** (shows progress bar and separate warning if carrying keys).
- **Glass Cage & Emerald Pedestal:** Holds downed teammates; spend **`1` Sand** at the Emerald pedestal to rescue them.

Total dungeon resources equal **`99` Sand** and **`24` Rusty Keys** distributed across `6` zones per MCC 31 (`HUB`: `20` Sand / `17` Rusty Keys, `HUB_SIDE`: `8` Sand, `RED_PATH`: `14` Sand / `1` Rusty Key, `BLUE_PATH`: `27` Sand / `3` Rusty Keys, `GOLD_PATH`: `14` Sand, `SOUTH_PATH`: `16` Sand / `3` Rusty Keys).

---

## Dungeon Mechanics

- **`4` Vault Rooms & Keys:**
  - <img class="wiki-item-icon" src="./media/items/sot_key_blue.png" width="26" height="26" alt="sot_key_blue"> `Blue Vault Key` (`mcc:sot_key_blue`), <img class="wiki-item-icon" src="./media/items/sot_key_red.png" width="26" height="26" alt="sot_key_red"> `Red Vault Key` (`mcc:sot_key_red`), <img class="wiki-item-icon" src="./media/items/sot_key_green.png" width="26" height="26" alt="sot_key_green"> `Green Vault Key` (`mcc:sot_key_green`): unlocks Vault for **`+180` coins**.
  - <img class="wiki-item-icon" src="./media/items/sot_key_gold.png" width="26" height="26" alt="sot_key_gold"> **`Gold Vault Key`** (`mcc:sot_key_gold`): unlocks Gold Vault for **`+350` coins**.
  - <img class="wiki-item-icon" src="./media/items/sot_key_rusty.png" width="26" height="26" alt="sot_key_rusty"> **`Rusty Key`** (`mcc:sot_key_rusty`): opens **Rusty Doors** throughout the dungeon (retains custom texture even when dropped as a stack).
- **Doors & puzzles:** Supports `Rusty Key / Rusty Door`, `Sand Sacrifice` (`1` Sand), `Red Key Target Puzzle`, `Lever Gate`, **2-tier Piston staircase** (`hub_piston_puzzle_tower`), **2-switch gold vault** (`hub_piston_puzzle`), **switch-unlocked secret stashes** (`hub_sw_water`, `blue_creeper_lever`, `blue_south_cross`), `Piston Parkour`, `Water Tower`, `Door Maze`, `Trapdoor`, `Cracked Wall`, spiral staircase with `EAST` ladder, and ceiling-drop mobs `Z(o)`. All switches display guide holograms and toggle active state visually.
- **Hybrid Spawner (disabled by Torch):** Mobs spawn on room entry; specifically in `red_mob_pit`, `south_mob_pit`, and `gold_dark_chamber`, **Spawners trigger up to `2` extra waves every `12s`** (ONLY IF an active player is inside that exact room) - placing a `TORCH` / `WALL_TORCH` within **`2` blocks** disables the Spawner.
- **Combat Room Lockdown:** When mobs spawn inside a room (from entry, Tripwire trap, or Spawner wave) **and at least `1` active player is clearly inside the room** (`>= 1.6` blocks past doorway), all connecting doorways lock with unbreakable, non-interactable **`RED_STAINED_GLASS`** until all mobs in the room are defeated (or Creepers detonate; `Magma Cube` does not split). Clearing the room restores every doorway to its exact pre-lock state (including unopened `Rusty Door`, `Cracked Wall`, and `Trapdoor`).
- **Gold blocks / coin piles** *(custom texture both placed and dropped)*: <img class="wiki-item-icon" src="./media/blocks/gold_ore.png" width="22" height="22" alt="gold_ore"> **`GOLD_ORE` (`+15` coins)**, <img class="wiki-item-icon" src="./media/blocks/deepslate_gold_ore.png" width="22" height="22" alt="deepslate_gold_ore"> **`DEEPSLATE_GOLD_ORE` (`+30` coins)**, <img class="wiki-item-icon" src="./media/blocks/raw_gold_block.png" width="22" height="22" alt="raw_gold_block"> **`RAW_GOLD_BLOCK` (`+50` coins)**.
- **Item protection & Coin Bag:**
  - On death/caging/disconnect, **`Vault Key`, `Rusty Key`, and `Sand`** relocate to a **safe dry floor** (avoiding lava pits in the North tunnel at `y/y-1/y-2`).
  - Dying deducts **`20%`** of carried coins and drops <img class="wiki-item-icon" src="./media/items/sot_coin_bag.png" width="26" height="26" alt="sot_coin_bag"> **`Coin Bag` (`80%`, `GOLD_INGOT`, `mcc:sot_coin_bag`)** - **pickable only by teammates**.
- **Silverfish tripwire, Dispenser & lava fixes:**
  - `TRIPWIRE` (`String`) spawning **Silverfish** **vanishes immediately when stepped on** (prevents infinite spawns); arrow **`DISPENSER`** blocks can be **broken with a pickaxe**.
  - If every player inside a locked room goes down/disconnects, **doors unlock automatically and remaining mobs clear (clean room reset)**.
  - Standing on lava no longer causes movement freezing/stalling.
- **Even team split (`awardTeamSplit`):** All coins banked at the Sphinx Altar or extracted via Exit Portal split evenly into every teammate's individual score (including the Sand Keeper).

---

## Notes

- **Permanent Night Vision** (no particles) stays active throughout the match (including after cage rescue, reconnect, and Spectator) and clears at match end.
- PvP is disabled; players may only break/place designated resource blocks and torches.
- Mobs drop zero junk items or XP (only coin rewards by mob type).
- A team's run ends immediately once all members have extracted, been caged, or been eliminated.
- **Hunger** is **enabled** in Sands of Time.
- If all players inside a locked room are caged/disconnected, the lockdown lifts automatically to prevent soft-locks and re-locks if another player enters while mobs remain alive.
- Inside `Vault` rooms, mobs spawn only in the entrance foyer (never behind a locked Vault door).
