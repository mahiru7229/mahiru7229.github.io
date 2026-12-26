---
document_id: parkour_tag
title: Parkour Tag
category: Movement
group: movement
order: 4
status: active
last_updated: 2026-12-26
description: Multi-Cycle Round-Robin chase, 1v1 alternation, Hunter Reach 1.75 & 8s initial lock, 3 Runner skills (Boost/Dash/Smoke), and scoring.
---

# Parkour Tag

| Field | Value |
| :--- | :--- |
| **Category** | Competitive Parkour Chase (**Multi-Cycle Round-Robin**) |
| **Rounds** | Automatic by team count `T` (`2..10` teams), max **`9` rounds** |
| **Duration** | `10s` Hunter select (**`5s`** in pure 1v1 without voting) + `60s` chase + `6s` rest (`Round Over`) per round |
| **Maps** | `10` parallel multi-tier parkour arenas with Slime bounce pads |
| **Reconnect** | `ELIMINATE_CURRENT_ROUND` |
| **Enemy Visibility** | Hidden enemy Nametag & HP (Hunter permanently glowing) |

---

## Objective & Rules

Each round pairs two teams head-to-head: **`1` Hunter** from Team A chases Team B's **Runners** (and vice versa in parallel arenas). The team whose Hunter tags all opposing Runners faster (measured in milliseconds `ms`) earns the speed bonus. In **`singleArenaMode`**, the Hunter team receives **`50%` of `hunterFasterTeamBonus`** when tagging all Runners in under **`40s`**.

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

## Roles & Hunter / Runner Abilities

- **Hunter signup (`10s`, or `5s` in pure 1v1):** Teams with **`>= 2` players** assigned to hunt receive **`IRON_SWORD`** to volunteer (`1s` anti-spam). In **`1v1`** mode, **no misleading sword is given**, and the upcoming role is announced immediately at prep start.
- **Fair rotation (`selectFairSingleArenaHunterTeam` & `selectFairRandomHunter`):**
  - **1v1 (`singleArenaMode`):** Fixed double-flip with `RoundRobinScheduler`. Alternates strictly **`A -> B -> A -> B -> A -> B`** (each player gets exactly **`3/6` Hunter turns**); opening round favors the team with fewer historical Hunter turns in the session, or **`50/50` random** on a tie.
  - **Teams `>= 2`:** Without manual vote, prioritizes fewest hunts in the match -> excludes the previous round's Hunter -> balances long-term match history.
- **Dynamic hunt cap:** `ceil(matchesPerTeam / teamSize) + 1` (configured hard max `4` hunts/player).
- **Hunter *(nerfed reach & cooldowns)*:** Always has **permanent `Glowing`**; **no `Speed I`**. **Reach** tightened to **`1.75` blocks** (`Attribute.ENTITY_INTERACTION_RANGE`), server AABB check **`1.75 + 0.10 = 1.85` blocks**. **`8s`** initial round lock (shown on hotbar cooldown overlay):
  - <img class="wiki-item-icon" src="./media/items/pkt_runner_vision.png" width="28" height="28" alt="pkt_runner_vision"> **`Runner Vision`** (`CLOCK`, `mcc:pkt_runner_vision` - **`16s`** cooldown): makes all living Runners glow for **`2.5s`** (`50` ticks).
  - <img class="wiki-item-icon" src="./media/items/pkt_hunter_leap.png" width="28" height="28" alt="pkt_hunter_leap"> **`Hunter Leap`** (`FEATHER`, `mcc:pkt_hunter_leap` - **`14s`** cooldown): leaps along look vector (impulse **`0.80 / 1.02`**).
- **Runners *(buffed Pack `1A` - `3` active skills)*:** Start with **`Speed I` for `4s`** for initial spacing; all skills display **hotbar cooldown overlays**, Sidebar (`B | D | S`), and **`BottomAbilityStripRenderer`** on Client HUD `v2.1.4`:
  - <img class="wiki-item-icon" src="./media/items/pkt_runner_boost.png" width="28" height="28" alt="pkt_runner_boost"> **`Runner Boost`** (slot `0`, `SUGAR`, `mcc:pkt_runner_boost` - **`16s`** cooldown, `4s` initial lock): triggers **`Speed II` for `3.5s`** (`70` ticks).
  - <img class="wiki-item-icon" src="./media/items/pkt_runner_dash.png" width="28" height="28" alt="pkt_runner_dash"> **`Parkour Dash`** (slot `1`, `WIND_CHARGE`, `mcc:pkt_runner_dash` - **`14s`** cooldown, `5s` initial lock): dashes along look direction (**`0.85 / 0.58`**) to cross gaps or climb ledges (cancels default projectile).
  - <img class="wiki-item-icon" src="./media/items/pkt_smoke_bomb.png" width="28" height="28" alt="pkt_smoke_bomb"> **`Smoke Bomb`** (slot `2`, `GRAY_DYE`, `mcc:pkt_smoke_bomb` - **`24s`** cooldown, `6s` initial lock): releases `3` dense smoke bursts, grants **invisibility + temporary armor removal for `2s`** (re-equips safely if still alive), and applies **`Slowness II` (`2.5s`) + `Blindness` (`1.5s`) + light knockback** to Hunters within **`5.0` blocks**.

---

## Scoring (Base Coins)

- **Runners:** **`+2` coins** per `10s` survived; **`+65` coins** for surviving the full `60s` (prorated by elapsed time if the Hunter disconnects early).
- **Hunter:** **`+10` coins** tapering down to **`+6` coins** per tag over time; **`+30` coins** tapering down to **`+15` coins** for tagging the entire opposing team; **`+80` coins** to the faster team (split evenly on exact `ms` tie).

---

## Notes

- Hunter switches to `SPECTATOR` automatically when the chase ends; `Attribute.ENTITY_INTERACTION_RANGE` always resets to **`3.0`** via `PlayerStateResetter`.
- Slime pads ignore players in `SPECTATOR`.
- Skill cooldown maps (for both Hunters and Runners) clear at the start of every round.
