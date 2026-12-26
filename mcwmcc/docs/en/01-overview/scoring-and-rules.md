---
document_id: scoring_and_rules
title: Scoring, General Rules & Reconnect
category: Overview
group: overview
order: 4
status: active
last_updated: 2026-12-26
description: Coin Multiplier table, Global Border Standard, match fairness rules, Custom Items & Resource Pack, and Reconnect policies.
---

# Scoring, General Rules & Reconnect

All minigame pages list **base coins** (before multiplier). At the end of each tournament game, earned team coins are multiplied by that game's **Coin Multiplier**.

---

## Coin Multiplier & Round Transitions

- A standard tournament has **`8` minigames** (configurable from `1` up to the enabled pool, max `12` via Decision Dome plus Dodgebolt).
- Two multiplier modes exist:
  - **Progressive (Default):** Scales up as the tournament advances.
  - **Flat:** Fixed **`1.0x`** for every game.

| Game | Game 1 | Game 2 | Game 3 | Game 4 | Game 5 | Game 6 | Game 7 | Game 8 |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **Coin Multiplier (Progressive)** | `1.0x` | `1.5x` | `1.5x` | `2.0x` | `2.0x` | `2.5x` | `2.5x` | `3.0x` |

- **Round & game transitions:** All in-game Titles display on a single main line without subtitles, including game selection, **Dodgebolt** round wins, and the champion ceremony. After each round or match ends, a **`6s` Round Over** pause runs. After the next minigame is selected, a **`3s`** countdown appears on screen, BossBar, and Client Mod before teleporting players into the arena.

---

## Global Border Standard

Applies uniformly to **`4` games**: **Sky Battle**, **Survival Games**, **Meltdown (Center Room)**, and **Rocket Spleef Rush**.

- **Linear shrink to `0m`:** Border radius shrinks linearly to exactly **`0.0m`** at **`92%`** of match or round duration.
- **Damage by phase (True Damage, ignores armor):**

| Phase | Time / Radius | Damage |
| :--- | :--- | :---: |
| **Phase 1** | `0%-35%` duration | `1.2 HP/s` |
| **Phase 2** | `35%-65%` duration | `2.2 HP/s` |
| **Phase 3** | `65%-92%` duration | `3.5 HP/s` |
| **Endgame 0m** | `>= 92%` duration or radius `<= 0.5m` | `5.0 HP/s` |

- **No-Flinch damage:** Border damage subtracts directly from Absorption and then Health without screen-shake animations or interrupting PvP hits. Players still hear hurt audio; `mcc_hud` shows **`OUTSIDE BORDER!`** on the Top Banner plus a warning screen vignette.

---

## Match Fairness & Protection Rules

- **Pre-start action lock:** During the pre-start intro and countdown, horizontal movement and jumping are locked (camera rotation remains enabled), along with chest opening, block placing/breaking, and item usage.
- **Symmetric spawns:** When fewer teams compete than map capacity, starting positions are spaced symmetrically.
- **Hidden enemy Nametag & HP:** Applies in **`8` games**: Battle Box, Sky Battle, Survival Games, Meltdown, Sands of Time, Parkour Tag, Rocket Spleef Rush, and Dodgebolt. Players see only teammate nametags and HP; **Observer** sees all teams.
- **Visibility Boots:** Provided in **`3` games**: Ace Race, Hole in the Wall, and Parkour Warrior. Default mode is **Team Only**. Right-click cycles **Team Only -> Hide All -> Show All**.
- **Permanent Night Vision:** Infinite particle-free Night Vision throughout matches for players and spectators in **Meltdown** and **Sands of Time**; removed automatically when the match ends.
- **Disabled mob drops & XP:** Non-player mobs and animals drop no items and no XP across the MCC server.
- **Hunger & inventory lock:** Hunger drains **only** in Sky Battle, Survival Games, and Sands of Time; all other games lock hunger to full and prevent removing or modifying armor slots. In Hub, Lobby, Decision Dome, Results, and Ceremony, water/lava buckets and block breaking/placing are blocked for non-staff players.

---

## Reconnect Policies

| Policy | Behavior on Disconnect and Rejoin | Applicable Minigames |
| :--- | :--- | :--- |
| **Resume Active** | Preserves active progress (lap, checkpoint, current room) and resumes immediately on rejoin. | Ace Race, Grid Runners, TGTTOSAWAF, Parkour Warrior |
| **Eliminated (Current Round)** | Eliminated from the active round (including disconnects during countdown) and spectates until the next round. | Battle Box, Sky Battle, Meltdown, Hole in the Wall, Parkour Tag, Rocket Spleef Rush, Dodgebolt |
| **Eliminated (Full Match)** | Marked eliminated for the remainder of the match. | Survival Games, Sands of Time |

---

## Custom Items & Resource Pack

The server Resource Pack supplies custom sound effects, custom item icons, and coin block visuals for both **Vanilla `26.4.1`** and **`mcc_hud v2.1.4`** players. If a player declines the pack, items fall back to standard Vanilla icons.

![Custom Item Textures for PvP minigames: Battle Box, Sky Battle, and Meltdown](./media/sheet_items_pvp_en.png)

![Custom Item Textures for Movement minigames: Parkour Tag, Ace Race, Parkour Warrior, TGTTOSAWAF, Hole in the Wall, and Rocket Spleef Rush](./media/sheet_items_movement_en.png)

![Custom Item Textures for Team, Decision Dome, and Finale: Sands of Time keys and Coin Bag, Decision Dome Power-ups, and Champion Crown](./media/sheet_items_team_dome_en.png)

![World and Placed Block Textures: Meltdown Heater and 3 MCC Gold Coin blocks](./media/sheet_world_blocks_en.png)
