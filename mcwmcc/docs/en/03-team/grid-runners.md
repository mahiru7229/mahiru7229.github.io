---
document_id: grid_runners
title: Grid Runners
category: Team
group: team
order: 2
status: active
last_updated: 2026-12-26
description: Unbreakable loadout, 6 sequential team challenge rooms, team-split scoring, and notes for Grid Runners.
---

# Grid Runners

| Field | Value |
| :--- | :--- |
| **Category** | Cooperative Room Race (PvE / Puzzles / Parkour) |
| **Rounds** | `1` course of **`6` sequential rooms** |
| **Duration** | `300s` (`5` min) |
| **Maps** | Independent lane per team (gates use solid **`RED_STAINED_GLASS`**) |
| **Reconnect** | `RESUME_ACTIVE` (resumes current room) |
| **Enemy Visibility** | Normal |

---

## Objective & Rules

Teams complete `6` sequential challenge rooms inside their own lane. The red glass gate between rooms opens only when the current room's completion requirement is met; any leftover mobs from the prior room are cleared automatically before advancing.

---

## Per-Member Gear (All Unbreakable)

- Team-colored Leather Helmet & Boots, **`Iron Chestplate` (`Protection I`)**, **`Iron Leggings`**, **`Shield`** (off-hand).
- **`Iron Sword` (`Sharpness II`)**, **`Bow` (`Power II + Infinity`)** + `1` arrow, **`Iron Pickaxe` (`Efficiency III`)**.
- **`16` Cooked Beef**, **`2` Golden Apple**.

---

## 6 Challenge Rooms

| Room | Room Name | Completion Requirement |
| :---: | :--- | :--- |
| **1** | **Mob Clear (`2` Waves)** | Defeat `2` mob waves (wave `2` count scales with team size `2/3/4`). |
| **2** | **Co-op Target Shoot** | Hit **`8` targets** under fire from `2` ranged mobs; `2` elevated targets are enclosed by `5` red glass sides and require holding **pressure plates** (`1.5s`/`8s`) to expose. Hit targets turn green. |
| **3** | **Switch Maze** | Find and flip **`5` hidden levers** (randomized using **one shared seed** across all lanes per match; levers lock once `ON`) then activate the **Master lever** while avoiding `2` patrolling mobs. |
| **4** | **Team Parkour** | Cross staggered lava parkour (includes a support bridge lasting **`5s`**, cooldown **`10s`**). Requires **`100%` of online members** to touch the finish pad. |
| **5** | **Pressure Mining** | Mine the required number of ore blocks (<img class="wiki-item-icon" src="./media/blocks/gold_ore.png" width="20" height="20" alt="gold_ore"> <img class="wiki-item-icon" src="./media/blocks/deepslate_gold_ore.png" width="20" height="20" alt="deepslate_gold_ore"> <img class="wiki-item-icon" src="./media/blocks/raw_gold_block.png" width="20" height="20" alt="raw_gold_block">) while fighting **Guardians** and reinforcement waves (ore and mob counts scale with team size). |
| **6** | **Obstacle Gauntlet** | Cross Slime pads, lava pits, and `2` **Gatekeepers** to reach the finish. Requires **`100%` of online members** to enter the finish zone. |

---

## Scoring (Base Coins, Team Split)

- **First `5` rooms bonus** (rank `1 -> 10`, scaled by team count): **`120 / 105 / 90 / 75 / 60 / 50 / 40 / 30 / 20 / 15` coins**.
- **Room `6` finish bonus** (rank `1 -> 10`, scaled by team count): **`450 / 385 / 325 / 270 / 220 / 175 / 135 / 100 / 75 / 50` coins**.
- Teams that do not finish within `300s` (**DNF**) still receive progress points for completed rooms.

---

## Notes

- PvP is disabled; players who die inside a room respawn at the start of the current room.
- If the last member who has not touched the finish pad in Room `4` or Room `6` disconnects, the server re-checks immediately and opens/completes the room to avoid soft-locking the team.
- Mobs inside rooms drop zero junk items or XP.
