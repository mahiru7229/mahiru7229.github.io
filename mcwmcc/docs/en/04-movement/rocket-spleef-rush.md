---
document_id: rocket_spleef_rush
title: Rocket Spleef Rush
category: Movement
group: movement
order: 6
status: active
last_updated: 2026-12-26
description: 3 dynamic island maps (Classic, Journey, Temple), Elytra Stamina, Rocket Launcher 0.95s (+25% Direct Hit), Final Rush 30s, and Y-height tie-break.
---

# Rocket Spleef Rush

| Field | Value |
| :--- | :--- |
| **Category** | Aerial Elytra Combat & Island Destruction |
| **Rounds** | `3` rounds |
| **Duration** | `150s`/round + `6s` rest (`Round Over`) + `5s` countdown |
| **Maps** | Rotating randomly across **`3` MCC maps** (`Classic`, `Journey`, `Temple`), each with `10` symmetric spawn islands + neutral center island and **dynamic spawning & decaying islands** |
| **Reconnect** | `ELIMINATE_CURRENT_ROUND` |
| **Enemy Visibility** | Hidden enemy Nametag & HP |

---

## Objective & Rules

Players use **Elytra (with Stamina)**, **Rocket Launcher**, and **Updraft** to blast blocks beneath opponents while islands crumble from the outside in. Also uses the **Global Border Standard** shrinking to **`0m`** and a hard flight ceiling at **`centerY + 32`**.

---

## Rotating Maps & Dynamic Islands (`schema v23`)

- **Classic:** Center island + `4` elevated mid pads + `10` ring islands. Every `20s`, spawns `1` high-altitude island (orange warning `+22s`, red `+26s`, collapse `+29s`); outer blocks crumble every `12s`.
- **Journey:** Center island + `10` launch islands. Every `16s`, spawns `2` rotating islands (orange `+18s`, red `+22s`, collapse `+25s`); outer blocks crumble every `10s`.
- **Temple:** Center temple island with `4` stone pillars + arch beams, `4` mid cliff ruins, and `10` outer islands. Every `24s`, spawns `1` ruin island with cover pillars (orange `+24s`, red `+28s`, collapse `+31s`); outer blocks crumble every `12s`.
- Island spawning stops once the border drops below `9m` or remaining time drops below `18s`.

---

## Gear & Special Mechanics

- **Team-colored Leather Helmet** + **Unbreakable Elytra** (auto-synced if missing).
- **Elytra Stamina** (shown on XP bar):
  - Gliding drains `100% -> 0%` in ~`13s`; landing on solid blocks refills fully in ~`2.5s`.
  - Being hit by an enemy rocket locks Stamina regen for **`2s`**.
  - Hitting `0%` Stamina mid-glide auto-stalls Elytra for **`1.5s`** (landing or using **Updraft** cancels Stall and immediately restores `+25%` of the current Stamina cap).
  - Max Stamina cap declines over round progress: **`100%`** (`0-45%`) -> **`85%`** (`45-78%`) -> **`70%`** (`78-100%`).
- <img class="wiki-item-icon" src="./media/items/rsr_rocket_launcher.png" width="36" height="36" alt="rsr_rocket_launcher"> **Rocket Launcher (3D Model `mcc:rsr_rocket_launcher`):** **`0.95s`** cooldown, zero-gravity rocket with firework/flame/smoke trail, breaks blocks in `2.2` radius and knocks back in `4.4m` radius (supports **Rocket Jumping**; friendly fire disabled). Direct hit or within **`1.8m`** (`Direct Hit`) boosts horizontal knockback by **`+25%`** with confirmation sound and particles.
- <img class="wiki-item-icon" src="./media/items/rsr_updraft.png" width="28" height="28" alt="rsr_updraft"> <img class="wiki-item-icon" src="./media/items/rsr_updraft_empty.png" width="28" height="28" alt="rsr_updraft_empty"> **Updraft (`mcc:rsr_updraft` / empty `mcc:rsr_updraft_empty`) & Final Rush:**
  - Starts with **`2` charges**, auto-regenerates **`1` charge every `10s`** even mid-air, and grants **`+1` charge immediately on kill** (ONLY IF the killer is still alive).
  - **`Final Rush` (last `30s`):** Max cap drops to **`1` charge** and time-based regen stops (kills still restore `+1`, capped at `1`).
- **Kill Credit:** **`15s`** window. If the shooter falls before the victim, the shooter still receives full kill coins.
- **Hard flight ceiling:** Exceeding `centerY + 32` triggers `⚠ CAO!` warning and prevents infinite stalling.

---

## Scoring (Scale-Aware) & Height Tie-break

- Survival per other player eliminated: `max(3, round(72 / (N - 1)))` coins (`2x2`: `+24`, `3x2`: `+14`, `4x3`: `+7`, `10x4`: `+3`).
- Elimination: **`+20` coins** per kill.
- **Round-end Top Bonus** (by total players `N`):

| Scale `N` | Top Bonus Distribution |
| :--- | :--- |
| `N <= 5` | `75 / 35` |
| `N = 6..8` | `75 / 45 / 25` |
| `N = 9..16` | `75 / 55 / 40 / 25 / 15` |
| `N >= 17` | `65 / 50 / 40 / 30 / 25 / 20 / 15 / 10 / 8 / 5` |

- When the round ends (at `150s` or with `1` surviving team of multiple teammates), living players are **ranked by descending `Y` height**; players within **`<= 0.15` blocks** split the average of their occupied Top Bonus slots.

---

## Notes

- With `>= 2` teams, the round ends immediately once at most `1` team has living members.
- Rockets do not break blocks or apply knockback outside `PLAYING`.
- The center island is neutral; no team spawns there.
- Disconnecting during `COUNTDOWN` / `GAME_INTRO` immediately eliminates the player from the round.
- Run `/mcc arena generate rocket_spleef_rush` (or allow auto-regeneration on `schema v23`) to update all `3` maps.
