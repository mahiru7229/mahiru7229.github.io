---
document_id: survival_games
title: Survival Games
category: PvP
group: pvp
order: 3
status: active
last_updated: 2026-12-26
description: Battle Royale PvP rules, 12s Grace Period, 75s Airdrop with 4s capture, Global Border Standard, and scoring.
---

# Survival Games

| Field | Value |
| :--- | :--- |
| **Category** | Large-scale Battle Royale PvP |
| **Rounds** | `1` match |
| **Duration** | `360s` (**`225s`** when `<= 4` teams), including **`12s` Grace Period** |
| **Maps** | `4`-biome map with natural cover and `6` Airdrop landing points |
| **Reconnect** | `ELIMINATE_MATCH` |
| **Enemy Visibility** | Hidden enemy Nametag & HP |

---

## Objective & Rules

Teams loot chests scattered across the map to become the last team standing. During the first **`12s` (`Grace Period`)**, PvP and hot-floor (`HOT_FLOOR`) damage are completely disabled. Winner ranking prioritizes **elimination order** (no tied `#1` at timeout; resolved by alive count and total HP).

---

## Special Mechanics

- **Terrain & loot tiers:** `4` biomes include cover obstacles (trees, ruin walls, stone pillars, mounds) that do not obstruct spawn pads or Airdrop points. Chest tiers are `Cornucopia` (center), `Outer` (outer ring), and `Airdrop` - helmets are included in regular chest loot.
- **Airdrop (`75s` interval):** Supply chest drops to **`Y = 65`**, showing `X / Y / Z` coordinates directly on the HUD. To unlock and claim, a team must **hold continuously for `4s`** at the crate (capture progress displayed on HUD).
- **Border:** Applies **Global Border Standard** shrinking to **`0m`** (`4`-phase True Damage, no flinch).

---

## Scoring (Base Coins)

- Survival per elimination of another player: **`+3` coins**.
- Elimination: **`+65` coins** per kill.
- Airdrop capture: **`+125` team coins**.
- Last team standing bonus: **`+100` coins**.
- Team placement bonus (`10`-team table, scaled when `< 10` teams): **`550 / 430 / 340 / 270 / 215 / 170 / 130 / 100 / 75 / 50` coins**.

---

## Notes

- Players **cannot place or break blocks** during the match.
- All chest interactions and item usage are locked before the match begins.
- **Hunger** and natural regeneration are **enabled**.
- Disconnecting during `COUNTDOWN` / `GAME_INTRO` immediately marks the player eliminated from the match.
