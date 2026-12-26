---
document_id: overview
title: The MCW '26: MC Championship
category: Overview
group: overview
order: 1
status: active
last_updated: 2026-12-26
description: Official gameplay reference overview for The MCW '26: MC Championship, standard 8-game flow, and quick summary table of all 13 minigames.
---

# The MCW '26: MC Championship

Official gameplay reference for rules, maps, gear, operating mechanics, and scoring formulas across **13 minigames** and shared tournament systems in **The MCW '26: MC Championship**. Content is synchronized with the active codebase (`ArenaManager` Schema **`v27`**, Plugin `MCChampionship v1.0.0`, `MCCReplay v1.0.0`, Server Resource Pack **`202` entries: `62` SFX + `2` Christmas songs + `32` Custom Item Models + `4` World Block Textures + `13` HUD sprites**, and Client Mod **`mcc_hud v2.1.4`**).

> [!NOTE]
> **Client Support:** Players using Client Mod **`mcc_hud v2.1.4`** (Fabric `26.4.1`) receive the anti-clutter esports HUD:
> - **Player:** `DEFAULT` / `COMPACT` modes, compact top-left Team Pill, Bottom Ability Strip (including **`BOOST • DASH • SMOKE`** for Parkour Tag Runners), Kill Feed (up to `3` cards), 1-line Kill Banner, custom Health/Armor/Food bars, Top Banner, outside-border warning, Ace Race F1 Timing Tower stacked below the Team/Observer Pill, Dodgebolt banner without Shot Clock, **`HUD Editor` on key `K`** (left-drag to move, right-click to toggle visibility, locked preview), automatic Vanilla background music mute by default (`/mcchud vanillamusic`), and audio pack check (`/mcchud musiccheck`).
> - **Observer:** Multi-layer Level A/B/C HUD with keys `H`, `M`, `O`, `[`, `K`, and live telemetry (right-side Event tab removed).
>
> **Vanilla `26.4.1`** players have full access to all gameplay features via BossBar, Scoreboard (`<= 15` lines), and ActionBar.

---

## Standard Tournament Flow

A standard tournament runs **`8` minigames** selected through the **Decision Dome**, followed by the **Dodgebolt** finale and the **Ceremony**. (Admins may configure between `1` and the number of enabled games in the pool, up to `12` games via Decision Dome plus Dodgebolt, or switch game selection to Random.)

```mermaid
flowchart TD
    Lobby["Tournament Lobby (15s countdown)"] --> Dome["Decision Dome (30s)"]
    Dome --> Prep["Pre-teleport Announcement (3s)"]
    Prep --> Intro["Game Intro (6s)"]
    Intro --> Game["Minigame (1 to 8)"]
    Game --> RoundOver["Round Over (6s)"]
    RoundOver --> Results["Game Results (12s)"]
    Results -->|"Under 8 games"| Dome
    Results -->|"8 games complete"| Finale["Dodgebolt Finale"]
    Finale --> Ceremony["Ceremony (20s)"]
```

All in-plugin Titles display **without subtitles (`Component.empty()`)**, including game selection, **Dodgebolt** round wins, and the champion ceremony (team names and scores appear directly on the main Title line). After each round or match ends, the server holds a **`Round Over` phase (`6s`)** before advancing to the next round or scoreboard. After the next game is selected, a Title and **`3s`** countdown run on screen, BossBar, and Client Mod before teleportation.

---

## Summary Table of 13 Minigames

| # | Minigame | Category | Rounds / Stages | Duration | Maps | Reconnect | Visibility / Key Notes |
| :---: | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| 1 | [Battle Box](../02-pvp/battle-box.md) | PvP | `3-9` rounds (`6` when `3-4` teams) | `12s` Bonus Kit select (hidden map) + `60s`/round | `3` maps (`Canal Bridges`, `Sunken Fortress`, `Twin Towers`), `5` separate arenas, map-specific kits | Eliminate round | Hidden enemy Nametag & HP; natural regen disabled |
| 2 | [Sky Battle](../02-pvp/sky-battle.md) | PvP | `3` rounds | `120s` (Solo) / `150s` (`<= 4` teams) / `210s` (`>= 5` teams) | Rotating `3` maps (`Medieval`, `Candy Land`, `Mesa`), `4`-tier chests | Eliminate round | Hidden enemy Nametag & HP; `0m` border + vertical border |
| 3 | [Survival Games](../02-pvp/survival-games.md) | PvP | `1` match | `360s` (`225s` when `<= 4` teams; `12s` Grace) | `4`-biome map + Airdrop | Eliminate match | Hidden enemy Nametag & HP; `0m` border |
| 4 | [Meltdown](../02-pvp/meltdown.md) | PvP | `3` rounds | `180s`/round (`130s` when `<= 4` teams) | `3x3` closed room grid | Eliminate round | Hidden enemy Nametag & HP; Night Vision; `0m` center border |
| 5 | [Sands of Time](../03-team/sands-of-time.md) | Team | `1` match | `120s` base (`150s` Duo), cap `180s` / `600s` | Instanced MCC 31 dungeon per team | Eliminate match | Hidden enemy Nametag & HP; Night Vision |
| 6 | [Grid Runners](../03-team/grid-runners.md) | Team | `6` sequential rooms | `300s` | Separate lane per team | Resume active | Normal |
| 7 | [Ace Race](../04-movement/ace-race.md) | Movement | `3` laps | `300s` (`60s` Grace) | **Clouds** (Custom `v27`, `12` CP) | Resume active | Visibility Boots (`TEAM_ONLY`); Trident retained |
| 8 | [TGTTOSAWAF](../04-movement/tgttosawaf.md) | Movement | `6` random stages | `90s`/stage (`45s` Double Time / `120s` RLGL) | `9` maps (`6` build / `3` no-build), `8` Modifiers (`60%`) & Karma | Resume active | Normal |
| 9 | [Hole in the Wall](../04-movement/hole-in-the-wall.md) | Movement | `3` rounds | `160s`/round | Rotating `3` maps (`Classic`, `Beach`, `Medieval`), `15` walls & `15` Traps | Eliminate round | `Shift+Space` `1`-block jump; `MAGENTA` Sike |
| 10 | [Parkour Tag](../04-movement/parkour-tag.md) | Movement | Max `9` rounds | `10s` (`5s` 1v1) + `60s`/round | `10` parallel arenas, standard 1v1 alternation | Eliminate round | Reach `1.75`; Runner `3` skills (`Boost`/`Dash`/`Smoke`) |
| 11 | [Parkour Warrior](../04-movement/parkour-warrior.md) | Movement | `15` stages + `3` Bonus | `420s` (`60s` Grace) | Branching course with `3` ending towers | Resume active | Visibility Boots (`TEAM_ONLY`) |
| 12 | [Rocket Spleef Rush](../04-movement/rocket-spleef-rush.md) | Movement | `3` rounds | `150s`/round | Rotating `3` maps (`Classic`, `Journey`, `Temple`) + dynamic islands | Eliminate round | Hidden enemy Nametag & HP; Elytra Stamina & Final Rush; `0m` border |
| 13 | [Dodgebolt](../05-finale/dodgebolt.md) | Finale | `BO5` (or `BO1/3/7`) | `30s`/`23s` floor shrink; `6s` round over; no Shot Clock | **Dodgebolt** (Custom) | Eliminate round | Hidden enemy Nametag & HP; `hasArrow` visible to team + OBS |

---

## Further Reading in Overview

- [10 Teams, Roles & Replay](teams-and-roles.md)
- [Decision Dome & Power-ups](decision-dome.md)
- [Scoring, General Rules & Reconnect](scoring-and-rules.md)
- [Credits & Legal](credits-and-legal.md)
