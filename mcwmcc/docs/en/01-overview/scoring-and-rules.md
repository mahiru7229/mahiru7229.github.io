---
document_id: scoring_and_rules
title: Scoring, General Rules & Reconnect
category: Overview
group: overview
order: 4
status: active
last_updated: 2026-12-26
description: Coin Multiplier table, Global Border Standard, match fairness rules, Christmas Lobby & music, Server Resource Pack, and Reconnect policies.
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

- **Pre-teleport announcement (`3s`), `Round Over` (`6s`), and Title rule:** Every in-plugin Title has **no subtitle (`Component.empty()`)**, including game selection, **Dodgebolt** round wins, and the champion ceremony (team names and scores appear on the main Title line). After each round or match ends, the server holds **`Round Over` (`6s`)**. After the next minigame is selected (via Decision Dome or Random), a Title and **`3s`** countdown appear on screen, BossBar, and Client Mod before teleporting players into the arena.

---

## Global Border Standard

Applies uniformly to **`4` games**: **Sky Battle**, **Survival Games**, **Meltdown (Center Room)**, and **Rocket Spleef Rush**.

- **Linear shrink to `0m`:** Border radius shrinks linearly to exactly **`0.0m`** at **`92%`** of match/round duration.
- **Damage by phase (`True Damage`, ignores armor):**

| Phase | Time / Radius | Damage |
| :--- | :--- | :---: |
| **Phase 1** | `0%-35%` duration | `1.2 HP/s` |
| **Phase 2** | `35%-65%` duration | `2.2 HP/s` |
| **Phase 3** | `65%-92%` duration | `3.5 HP/s` |
| **Endgame 0m** | `>= 92%` duration or radius `<= 0.5m` | `5.0 HP/s` |

- **No-Flinch mechanism:** Border damage subtracts directly from `Absorption` and then `Health` without firing vanilla damage events, avoiding screen-shake animations and `noDamageTicks` that drop PvP hits. Players still hear manual hurt audio; Client Mod `mcc_hud` shows `⚠ OUTSIDE BORDER!` on the Top Banner plus a warning screen vignette.

---

## Match Fairness & Protection Rules

- **Pre-start action lock:** Throughout `GAME_INTRO` and `COUNTDOWN`, horizontal movement and jumping are locked (camera rotation remains enabled), along with chest opening, block placing/breaking, and item usage.
- **Symmetric spawns:** When fewer teams compete than map capacity, starting positions are spaced symmetrically.
- **Hidden enemy Nametag & HP:** Applies in **`8` games**: `Battle Box`, `Sky Battle`, `Survival Games`, `Meltdown`, `Sands of Time`, `Parkour Tag`, `Rocket Spleef Rush`, and `Dodgebolt`. Players see only teammate nametags and HP; **Observer** sees all teams.
- **Visibility Boots:** Provided in **`3` games**: `Ace Race`, `Hole in the Wall`, and `Parkour Warrior`. Default mode is **`TEAM_ONLY`**. Right-click cycles `TEAM_ONLY -> HIDE_ALL -> SHOW_ALL`.
- **Permanent Night Vision:** Infinite particle-free Night Vision throughout matches for players and spectators in **Meltdown** and **Sands of Time**; removed automatically when the match ends.
- **Disabled mob drops & XP:** All non-player entities (zombies, skeletons, creepers, spiders, pillagers, ravagers, chickens, etc.) drop zero items and zero XP across the entire MCC server.
- **Hunger & inventory lock:** Hunger drains ONLY in `Sky Battle`, `Survival Games`, and `Sands of Time`; all other games lock hunger to full and prevent removing/modifying armor slots (except Creative). In Hub/Lobby/Decision Dome/Results/Ceremony, water/lava buckets and block breaking/placing are blocked for non-staff players.

---

## Reconnect Policies

| Policy | Behavior on Disconnect and Rejoin | Applicable Minigames |
| :--- | :--- | :--- |
| **`RESUME_ACTIVE`** | Preserves active progress (lap, checkpoint, current room) and resumes immediately on rejoin. | `Ace Race`, `Grid Runners`, `TGTTOSAWAF`, `Parkour Warrior` |
| **`ELIMINATE_CURRENT_ROUND`** | Eliminated from the active round (including disconnects during countdown) and spectates until the next round. | `Battle Box`, `Sky Battle`, `Meltdown`, `Hole in the Wall`, `Parkour Tag`, `Rocket Spleef Rush`, `Dodgebolt` |
| **`ELIMINATE_MATCH`** | Marked eliminated for the remainder of the match. | `Survival Games`, `Sands of Time` |

---

## Christmas Lobby & Synchronized Music

- **Snowfall in the Hub:** Light `SNOWFLAKE` + `WHITE_ASH` particles around Hub `mcc_arena` (Admin toggle: `/mcc christmas snow`, config `christmas.snow-particles`).
- **Synchronized server-wide music:** **`2` full tracks** bundled in the Resource Pack (`"stream": true`, `44.1 kHz` Stereo, auto-replayed after client pack load, distance `0` with no 3D falloff):
  1. ***Last Christmas* - WHAM!** (`mcc:music.last_christmas`, `04:38` / `278s`).
  2. ***Em Trang Tri* - Ngot** (`mcc:music.em_trang_tri`, `03:28` / `208s`).
- **Controls & track voting:** Right-click the music disc in **slot `7`** at the Hub or run `/mcc music` (opens GUI; click the center **Jukebox** to replay/resync). Track switching requires at least `ceil(n/2)` votes. Commands: `/mcc music skip`, `/mcc music vote <last_christmas|em_trang_tri>`, `/mcc music mute` (personal toggle), `/mcc music resync`.

---

## Audio & Custom Item Textures (Server Resource Pack)

Packaged standalone in **`resource-pack/mc-championship-resource-pack.zip`** (**`202` entries**: `15` base `pack.mcmeta`/`pack.png`/`13` vanilla HUD sprites, `assets/mcc/sounds.json`, `62` SFX `.ogg`, `2` Christmas songs `.ogg`, `32` `items/*.json`, `35` `models/item/*.json`, `35` `textures/item/*.png`, and **`20` World/Placed Block files**). Available to both **Vanilla `26.4.1`** and **Client Mod `mcc_hud v2.1.4`**.

- **62 Custom SFX (`mcc:*`, flag `audio.custom-sfx: true`) & 2 Music Tracks (`music.*`):**
  - Balanced loudness across `4` scopes (`PERSONAL`, `TEAM_MATCH` filtered by team for **Observer**, `POSITIONAL_3D` MONO `.ogg`, `GLOBAL`) and `3` `SoundCategory` channels (`PLAYERS`, `BLOCKS`, `RECORDS`).
  - Combat audio protections: coin throttle **`70ms`** (combo pitch `1.0 -> 1.24`, resets after `1200ms`), `core.kill` -> coin delay **`3` ticks (`150ms`)**, and border damage audio cooldown **`>= 950ms`**.
  - Disabling `audio.custom-sfx` in `config.yml` falls back cleanly to `minecraft:*` sounds.
- **32 Custom Item Models (`mcc:*`, flag `textures.custom-models: true`) & 4 World/Placed Block Textures:**
  - Applied via Paper `26.4.1` `item_model` (`meta.setItemModel(new NamespacedKey("mcc", "<id>"))`), including **`3` 3D JSON cuboid models** (`rsr_rocket_launcher`, `meltdown_heater`, `champion_crown`), **`4` bow pull frames** for `meltdown_bow` (`standby`, `pulling_0..2`), **`3` added textures** (`sot_coin_bag`, `pkt_runner_dash`, `pkt_smoke_bomb`), and **`4` world blocks** with `blockstates/`, `models/block/`, `textures/block/`, and `assets/minecraft/items/` (`copper_bulb` -> 3D Heater when placed, `gold_ore`, `deepslate_gold_ore`, `raw_gold_block`) so both dropped items and placed blocks render MCC textures.
  - Disabling `textures.custom-models` or declining the Resource Pack falls back to vanilla `Material` icons.

![Custom Item Textures for PvP minigames: Battle Box, Sky Battle, and Meltdown](./media/sheet_items_pvp_en.png)

![Custom Item Textures for Movement minigames: Parkour Tag, Ace Race, Parkour Warrior, TGTTOSAWAF, Hole in the Wall, and Rocket Spleef Rush](./media/sheet_items_movement_en.png)

![Custom Item Textures for Team, Decision Dome, and Finale: Sands of Time keys and Coin Bag, Decision Dome Power-ups, and Champion Crown 3D](./media/sheet_items_team_dome_en.png)

![World and Placed Block Textures: Meltdown Heater 3D and 3 MCC Gold Coin blocks](./media/sheet_world_blocks_en.png)
