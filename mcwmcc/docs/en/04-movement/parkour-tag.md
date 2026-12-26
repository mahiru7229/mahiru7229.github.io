---
document_id: parkour_tag
title: Parkour Tag
category: Movement
group: movement
order: 4
status: active
last_updated: 2026-12-26
description: Multi-Cycle Round-Robin chase, 1v1 alternation, Hunter Reach 1.75 and 8s initial lock, 3 Runner skills (Boost, Dash, Smoke), and scoring.
---

# Parkour Tag

| Field | Value |
| :--- | :--- |
| **Category** | Competitive Parkour Chase (Multi-Cycle Round-Robin) |
| **Rounds** | Automatic by team count `T` (`2-10` teams), max **`9` rounds** |
| **Duration** | `10s` Hunter select (**`5s`** in 1v1) + `60s` chase + `6s` Round Over per round |
| **Maps** | `10` parallel multi-tier parkour arenas with Slime bounce pads |
| **Reconnect** | Eliminated (Current Round) |
| **Enemy Visibility** | Hidden enemy Nametag & HP (Hunter permanently glowing) |

---

## Objective & Rules

Each round pairs two teams head-to-head: **`1` Hunter** from Team A chases Team B's **Runners** (and vice versa in parallel arenas). The team whose Hunter tags all opposing Runners faster (measured in milliseconds) earns the speed bonus. In single-arena mode, the Hunter team earns **`50%`** of that bonus when tagging all Runners in under **`40s`**.

---

## Multi-Cycle Round-Robin Schedule

Formula: `roundsPerCycle = (T % 2 == 0) ? (T - 1) : T`, `cycles = max(1, ceil(6.0 / (T - 1)))` (capped at `<= 9` total rounds):

| Teams `T` | Cycles | Total Rounds | Matches / Team | Byes |
| :---: | :---: | :---: | :---: | :---: |
| **`2` teams** | `6` | `6` | `6` | `0` |
| **`3` teams** | `3` | `9` | `6` | `3` |
| **`4` teams** | `2` | `6` | `6` | `0` |
| **`10` teams** | `1` | `9` | `9` | `0` |

---

## Roles & Abilities

- **Hunter signup (`10s`, or `5s` in 1v1):** On teams of `2` or more, players receive an Iron Sword to volunteer for Hunter. In **1v1**, the upcoming role is announced directly at prep start with no voting sword.
- **Fair rotation:**
  - **1v1:** Strictly alternates **`A -> B -> A -> B -> A -> B`** (each player gets `3/6` Hunter turns); the opening round favors the player with fewer historical Hunter turns in the session, or flips **`50/50`** on a tie.
  - **Teams of `2+`:** Without a manual vote, prioritizes fewest hunts in the match, avoids repeating the previous round's Hunter, and balances long-term history.
- **Dynamic hunt cap:** `ceil(matchesPerTeam / teamSize) + 1` (hard max `4` hunts per player).
- **Hunter:** Always **glowing**; no Speed I. Tag **reach** is **`1.75` blocks** (slight lag forgiveness to `1.85`), with an **`8s`** opening lock shown on the hotbar:
  - <img class="wiki-item-icon" src="./media/items/pkt_runner_vision.png" width="28" height="28" alt="pkt_runner_vision"> **Runner Vision** (**`16s`** cooldown): Makes all living Runners glow for **`2.5s`**.
  - <img class="wiki-item-icon" src="./media/items/pkt_hunter_leap.png" width="28" height="28" alt="pkt_hunter_leap"> **Hunter Leap** (**`14s`** cooldown): Leaps forward along look direction (impulse `0.80 / 1.02`).
- **Runners (`3` active skills):** Start with **Speed I for `4s`** for initial spacing. Cooldowns appear on the hotbar, Sidebar (`B | D | S`), and Client HUD ability strip:
  - <img class="wiki-item-icon" src="./media/items/pkt_runner_boost.png" width="28" height="28" alt="pkt_runner_boost"> **Runner Boost** (slot `0`, **`16s`** cooldown, `4s` initial lock): Grants **Speed II for `3.5s`**.
  - <img class="wiki-item-icon" src="./media/items/pkt_runner_dash.png" width="28" height="28" alt="pkt_runner_dash"> **Parkour Dash** (slot `1`, **`14s`** cooldown, `5s` initial lock): Dashes along look direction (`0.85 / 0.58`) to cross gaps or climb ledges.
  - <img class="wiki-item-icon" src="./media/items/pkt_smoke_bomb.png" width="28" height="28" alt="pkt_smoke_bomb"> **Smoke Bomb** (slot `2`, **`24s`** cooldown, `6s` initial lock): Releases `3` dense smoke bursts, grants **invisibility for `2s`** (hiding armor safely while active), and applies **Slowness II (`2.5s`) + Blindness (`1.5s`) + light knockback** to Hunters within **`5.0` blocks**.

---

## Scoring (Base Coins)

- **Runners:** **`+2` coins** per `10s` survived; **`+65` coins** for surviving the full `60s` (prorated by elapsed time if the Hunter disconnects early).
- **Hunter:** **`+10` coins** tapering down to **`+6` coins** per tag over time; **`+30` coins** tapering down to **`+15` coins** for tagging the entire opposing team; **`+80` coins** to the faster team (split evenly on exact millisecond tie).

---

## Notes

- The Hunter switches to Spectator automatically when the chase ends, and interaction reach always resets to normal (`3.0` blocks).
- Slime pads ignore players in Spectator mode.
- All Hunter and Runner ability cooldowns reset at the start of every round.
