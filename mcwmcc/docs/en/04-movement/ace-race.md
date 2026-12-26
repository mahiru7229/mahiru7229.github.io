---
document_id: ace_race
title: Ace Race
category: Movement
group: movement
order: 1
status: active
last_updated: 2026-12-26
description: 3-lap time trial on Clouds (300s + 60s Grace), Auto-Pilot and free Jump Pads, Elytra rules, persistent Trident, and Scale-Aware scoring.
---

# Ace Race

| Field | Value |
| :--- | :--- |
| **Category** | Individual Time Trial / Obstacle Race |
| **Laps** | **`3` laps** |
| **Duration** | `300s` (`5` min) + **`60s` Grace Timer** after `#1` finishes |
| **Maps** | Primary: **Clouds** (custom map, `12` checkpoints; map credit: [Agnor](https://www.planetminecraft.com/member/agnor/), Planet Minecraft); fallback Demo map (`8` checkpoints) |
| **Reconnect** | Resume Active |
| **Enemy Visibility** | **Visibility Boots** (default **Team Only**) |

---

## Objective & Rules

All racers start simultaneously and complete **`3` laps** as fast as possible across **Jump Pads**, speed pads, water tunnels (Dolphin's Grace), and **Elytra** sections. On **Clouds**, racers must pass the final checkpoint to count a completed lap. Once `#1` finishes, the **Grace Timer** caps remaining time to **`60s`** (or ends immediately when all online racers finish).

---

## Special Mechanics

- **Jump Pad types:**
  - **`3` chained Jump Pad clusters (`17` pads / `21` links):** Use **Auto-Pilot** guidance to the next pad when looking within **`+/-65°`** (`3`-pad NW cluster, `5`-pad SW climb, and `9`-pad East zigzag tower).
  - **`8` standalone Jump Pads** (and Demo map pads): Use **free-jump physics** with no forced speed floor or fall damping, allowing full `WASD` and air-strafe control.
- **Elytra rules:** Removes Elytra immediately upon touching any solid block after **`500ms`** of receiving it, and blocks boost angles reversed beyond `90°` at Elytra rings. The flight ceiling in the water-to-Elytra section reaches `Y = 85`.
- **Persistent Riptide Trident:** Every racer receives an **Ace Riptide Trident** at the start and on reconnect; it stays in the inventory even when leaving water or respawning at checkpoints, keeping the player's chosen slot.
- **Checkpoint Return & dynamic fall threshold:** <img class="wiki-item-icon" src="./media/items/checkpoint_return.png" width="28" height="28" alt="checkpoint_return"> Every racer carries **Checkpoint Return** (**`3s`** cooldown, undroppable). The fall threshold adjusts dynamically between the current and next checkpoint to avoid false resets when dropping into water tunnels.
- **Timing Tower & Sector colors:** Along the course, the Timing Tower displays `INTERVAL`, `EST`, `LDR` (laps behind the leader), and **`4` Sector states** (`PURPLE`: event fastest, `GREEN`: personal best, `YELLOW`: completed slower than PB, `PENDING`: not passed). Players see **Top `4`**; Observers see **Top `10`**.

---

## Scoring (Scale-Aware)

With `N` participating racers:

- **Finish base coins:** `round(60 + 290 x (1 - (rank - 1) / (N - 1)))` (`#1`: **`350`**, last: **`60`** coins).
- **Podium Bonus** *(when `N >= 6`)*: `#1: +100`, `#2: +60`, `#3: +30` coins.
- **Extended Top-10 Bonus** *(when `N >= 16`)*: `#4-#5: +20`, `#6-#10: +10` coins.
- **Fastest Lap Bonus:** **`+25` coins** awarded at match end for the fastest single lap overall.
- **DNF (unfinished when timer ends):** `round((60 - 5) x progressRatio)` based on course progress (max **`55` coins**, always below the `60`-coin finish floor).

---

## Notes

- Racers who have finished remain on the Timing Tower even if they disconnect afterwards.
- The final sector color of a just-completed lap stays briefly visible before resetting for the next lap.

*(Map and resource attribution details: [Credits & Legal](../01-overview/credits-and-legal.md).)*
