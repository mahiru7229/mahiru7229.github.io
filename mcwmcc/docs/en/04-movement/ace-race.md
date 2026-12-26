---
document_id: ace_race
title: Ace Race
category: Movement
group: movement
order: 1
status: active
last_updated: 2026-12-26
description: 3-lap time trial on Clouds (300s + 60s Grace), Auto-Pilot vs Free Jump Pads, Elytra rules, persistent Trident, and Scale-Aware scoring.
---

# Ace Race

| Field | Value |
| :--- | :--- |
| **Category** | Individual Time Trial / Obstacle Race |
| **Laps** | **`3` laps** |
| **Duration** | `300s` (`5` min) + **`60s` Grace Timer** after `#1` finishes |
| **Maps** | Primary: **`mcc_ace_race` (Clouds, Schema `v27`, `12` checkpoints - excess diamond frame removed at water section; map credit: [Agnor](https://www.planetminecraft.com/member/agnor/), Planet Minecraft)**; fallback Demo map (`8` checkpoints) |
| **Reconnect** | `RESUME_ACTIVE` (preserves lap & checkpoint) |
| **Enemy Visibility** | **Visibility Boots** (default **`TEAM_ONLY`**) |

---

## Objective & Rules

All racers start simultaneously and complete **`3` laps** as fast as possible across **Jump Pads**, speed pads, water tunnels (Dolphin's Grace), and **Elytra** sections. On `Clouds`, racers MUST pass the final checkpoint **`cp_11`** to count a completed lap. Once `#1` finishes, the **Grace Timer** caps remaining time to **`60s`** (or ends immediately when all online racers finish).

---

## Special Mechanics

- **Jump Pad split:**
  - **`3` chained Jump Pad clusters (`17` pads / `21` links):** Keep **Auto-Pilot** ballistic guidance to the next pad when the player looks within **`+/-65°`** (`3`-pad NW cluster, `5`-pad SW climb, and `9`-pad East zigzag tower).
  - **`8` standalone Jump Pads** (and Demo map pads): Use **free-jump physics** with no forced speed floor or fall damping, allowing full `WASD` / air-strafe control.
- **Elytra rules:** Strips Elytra immediately upon touching any solid block after **`500ms`** grace from grant; blocks boost angles reversed beyond `90°` at Elytra rings. Flight ceiling between water and Elytra (`cp_6` / `cp_7`) is raised to `Y = 85`.
- **Persistent Riptide Trident:** Every racer receives **`Ace Riptide Trident`** at `prepare()` and on reconnect; it is **never stripped when leaving water or respawning at checkpoints** (prevents lag loss). The server scans full inventory and off-hand, preserving the player's chosen slot.
- **Checkpoint Return & dynamic `void_y`:** <img class="wiki-item-icon" src="./media/items/checkpoint_return.png" width="28" height="28" alt="checkpoint_return"> Every racer receives **Checkpoint Return** (`mcc:checkpoint_return`, **`3s`** cooldown, undroppable). Fall threshold `void_y` computes dynamically from the minimum height between the current and next checkpoint to avoid false spawn resets during drops into water tunnels.
- **`4 Hz` Telemetry & `4` Sector colors:** Along the continuous spline, the Timing Tower displays `INTERVAL`, `EST`, `LDR` (exact laps down), and **4 Sector states** (`PURPLE`: event fastest, `GREEN`: personal best, `YELLOW`: completed slower than PB, `PENDING`: not passed). Players see **Top `4`**; Observers see **Top `10`**.

---

## Scoring (Scale-Aware)

With `N` participating racers:

- **Finish base coins:** `round(60 + 290 x (1 - (rank - 1) / (N - 1)))` (`#1`: **`350`**, last: **`60`** coins).
- **Podium Bonus** *(ONLY IF `N >= 6`)*: `#1: +100`, `#2: +60`, `#3: +30` coins.
- **Extended Top-10 Bonus** *(ONLY IF `N >= 16`)*: `#4-#5: +20`, `#6-#10: +10` coins.
- **Fastest Lap Bonus:** **`+25` coins** awarded at match end for the fastest single lap overall.
- **DNF (unfinished when timer ends):** `round((60 - 5) x progressRatio)` based on spline progress (max **`55` coins**, always below the `60`-coin finish floor).

---

## Notes

- Racers who have finished remain on the `Timing Tower` even if they disconnect afterwards.
- Sector `S3` color of the just-completed lap stays briefly visible before resetting for the next lap.
- `void_y` automatically resets `airControlUntilMs` when returning a racer to their checkpoint.

*(Map and resource attribution details: [Credits & Legal](../01-overview/credits-and-legal.md).)*
