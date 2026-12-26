---
document_id: parkour_warrior
title: Parkour Warrior
category: Movement
group: movement
order: 5
status: active
last_updated: 2026-12-26
description: 15 main stages (+10 coins each), 3 Bonus Medals (+30/+45/+60), 60s Grace Timer, and team multiplier capped at 2.00x.
---

# Parkour Warrior

| Field | Value |
| :--- | :--- |
| **Category** | Obstacle Parkour & Branching Difficulty |
| **Rounds** | `1` marathon course |
| **Duration** | `420s` (`7` min) + **`60s` Grace Timer** when `>= 75%` of online players finish |
| **Maps** | **`15` main stages** (`pw_cp_0..15`, `pw_cp_15` at Ending Hub) + `3` **Bonus Medal** branches + `3` **Ending** towers |
| **Reconnect** | `RESUME_ACTIVE` (preserves current stage) |
| **Enemy Visibility** | **Visibility Boots** (default **`TEAM_ONLY`**) |

---

## Objective & Rules

Complete up to **`15` main stages**, optional **`3` Bonus Medals** on side branches, and **`1` of `3` Ending towers** (`Easy`, `Medium`, `Hard`) before time runs out. Collecting a Bonus Medal automatically teleports the player back to the main checkpoint. <img class="wiki-item-icon" src="./media/items/checkpoint_return.png" width="28" height="28" alt="checkpoint_return"> Every player carries **Checkpoint Return** in slot `9` (`LIGHT_BLUE_DYE`, `mcc:checkpoint_return` - shared with Ace Race, **`1s`** cooldown).

---

## Scoring

- **Each main stage:** **`+10` coins** *(automatically grants skipped intermediate checkpoints)*.
- **`3` Bonus Medals:** **`+30` / `+45` / `+60` coins** (`135` coins max total).
- **Team total multiplier normalized by team size `S`:**
  `teamMult = 1.0 + sum(endingBonus) / S` *(uniformly capped at **`2.00x`** for all team sizes `2 / 3 / 4`)*:

| Ending Tower | Added `endingBonus` |
| :--- | :---: |
| **Easy** | **`+0.20`** |
| **Medium** | **`+0.50`** |
| **Hard** | **`+1.00`** |

---

## Notes

- There is no separate individual multiplier; all Ending tower bonuses feed into the team's `teamMult`.
- Falling from Ending towers respawns the player at `pw_cp_15` inside the Ending Hub.
- Once every online player finishes (excluding disconnected players), the match ends immediately.
- `LIGHT_BLUE_DYE` usage is locked outside `PLAYING`.
