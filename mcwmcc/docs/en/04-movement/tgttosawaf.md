---
document_id: tgttosawaf
title: TGTTOSAWAF
category: Movement
group: movement
order: 2
status: active
last_updated: 2026-12-26
description: 6 random stages from 9 maps, 8 Modifiers (60%), Time Skip 45s/30s/20s, Karma, and Scale-Aware scoring with Team Completion Bonus.
---

# TGTTOSAWAF

*(To Get To The Other Side And Whack A Fan / Chicken)*

| Field | Value |
| :--- | :--- |
| **Category** | Obstacle Race & Fast Bridging |
| **Rounds** | **`6` stages** (drawn without repeats from **`9` maps**) |
| **Duration** | **`90s`/stage** (`45s` `Double Time`, `120s` `Red Light, Green Light`) + `6s` rest + `5s` countdown |
| **Maps** | **`9` maps** (`6` build-enabled / `3` build-disabled), fenced finish chicken pen |
| **Reconnect** | `RESUME_ACTIVE` (preserves stage & `Mid-Checkpoint`) |
| **Enemy Visibility** | Normal (punch deals `0`-damage knockback; **Karma** enabled) |

---

## Objective & Rules

Cross the terrain to the far side and **punch `1` Chicken** inside the finish pen to complete the stage. Completion time tracks to **milliseconds** (e.g., `14.32s`) with a Top Speed board shown at stage end.

**Time Skip:**

- `#1` finishes: remaining time caps to **`45s`**.
- `>= 50%` of online players finish: caps to **`30s`**.
- `>= 80%` of online players finish: caps to **`20s`**.
- Stage ends immediately when all online players finish (or `DNF` under `One Life`).

---

## `9` Maps (`schema v26`)

| Map | Building | Terrain Notes |
| :--- | :---: | :--- |
| **Skybridge Chaos** | Yes (`allow_build`) | `3` quartz/gold lanes converging on a central stone fortress |
| **Split Pillars & Ice Drift** | No | `2` wide ice/quartz side routes (`<= 2` gap) and `1` narrow center route (`<= 3` gap) |
| **Twin Walls & Climb** | No | `3` parallel staircases climbing `+22` blocks with ice cross-bridges |
| **Slime & Bridge Gamble** | Yes (`allow_build`) | Low bridging route or upper emerald-trimmed Slime pad chain |
| **Siege Walls** | Yes (`allow_build`) | Castle stone corridor with `2` `3`-block-thick concrete walls to mine through; sides walled by `BARRIER` |
| **Skydive Gauntlet** | Yes (`allow_build`) | High drop pad `cy + 28` with guide rings dropping onto center/outer Slime pads (disables `TNT Time` & `RLGL`) |
| **Cliff** | Yes (`allow_build`) | Stepped cliff climb `cy -> cy + 20` with narrow ledges (disables `RLGL`) |
| **Shallow Lava** | Yes (`allow_build`) | `LAVA` basin beneath basalt/nether brick; touching lava respawns immediately (`0` fire damage) |
| **Treetop** | No | Persistent jungle-leaf parkour (`persistent = true`, no decay) with `15`-pad main line + `3` side branches and treehouse Mid-CP; verified vanilla jumps (`airGapX <= 1` at `+1Y`, `airGapX <= 2` level/down, aligned Z-axis) |

---

## `8` Modifiers (MCC Island Standard - `60%`/stage)

Each stage has a **`60%`** chance (`games.tgttos.modifier-chance`) to activate `1` Modifier (no back-to-back repeats, filtered by map attributes):

- **Crack Shot:** Grants **`Punch III` bow** + `2` arrows (auto-refills `+1` every `5s`, max `2`, `0` health damage).
- **Crumbling Blocks** *(build maps only)*: Player-placed blocks turn `RED_CONCRETE` after `2s` and break after `3s`.
- **Double Time:** Grants **`Speed III`**, stage duration shrinks to **`45s`**.
- **Early Birds:** Spawns **`2-3` glowing golden Chickens** early along the course.
- **One Life:** **`1` life** per player - falling into void or lava counts as **`DNF`** immediately.
- **Red Light, Green Light** *(disabled on `Skydive` & `Cliff`)*: Duration extends to **`120s`**. Green runs freely -> Yellow warns -> Red freezes movement (punching and placing/breaking blocks remain legal; violations blast back to start and clear checkpoint).
- **Slap Stick:** <img class="wiki-item-icon" src="./media/items/slap_stick.png" width="28" height="28" alt="slap_stick"> Grants **`Knockback III` stick** (`mcc:slap_stick`, `0` health damage).
- **TNT Time** *(disabled on `Skydive`)*: Drops `3` primed TNT every `3s` along the course (protects spawn and finish pen; `0` health damage, all blocks restored after the stage).

---

## Gear, Shield & Karma System

- **Blocks & Pickaxe:** On the **`6/9` maps with `allow_build = true`**, grants **`Efficiency III` Pickaxe** (slot `0`) and **`64` infinite team-colored Concrete defaulting to `OFF_HAND`** (freely movable / press `F`; void respawn scans both off-hand and inventory to refill existing stack without duplicating).
- **Spawn punch shield:** First **`3s`** after start grant full knockback immunity; afterwards, punches knock back **opponents only** (`0` damage, teammates blocked).
- **Karma (anti-punch-spam):** Persists across all `6` stages of a match and decays toward `0.0` every second. Repeatedly punching raises negative Karma (taking up to **`+35%`** extra knockback); repeatedly being punched grants temporary **`-35%`** knockback taken.
- **Mid-Checkpoint & build bounds:** Void respawn uses the mid-stage checkpoint (except `One Life`); block placement is restricted by `build_bounds`.

---

## Scoring (Scale-Aware)

- **Individual finish coins** (with `N` players): `round(8 + 40 x (1 - (rank - 1) / (N - 1)))` (`#1`: **`48`**, last: **`8`** coins).
- **Podium Bonus** *(when `N >= 6`)*: `#1: +12`, `#2: +8`, `#3: +4` coins.
- **DNF:** **`0` coins**.
- **Team Completion Bonus** (for teams whose full starting roster finishes first, by team count `T`):

| Teams `T` | Completion Bonus |
| :--- | :--- |
| `T <= 3` | `#1: +50` |
| `T = 4` | `#1: +60`, `#2: +25` |
| `T = 5..7` | `#1: +80`, `#2: +50`, `#3: +25` |
| `T >= 8` | `#1: +100`, `#2: +75`, `#3: +50`, `#4: +25` |

---

## Notes

- Roster for **Team Completion Bonus** is snapshotted at stage start - members who disconnect mid-stage do **not** count as finished.
- Finish Chickens have AI disabled so they stay inside the pen or `Early Birds` spots.
- Players who finish (or `DNF`) switch to `SPECTATOR` and are not re-granted concrete blocks.
- Reconnecting during `INTERMISSION` places the player in `SPECTATOR` with no items.
- Run `/mcc arena generate tgttos` (or allow auto-regeneration on `schema v26`) to update all `9` maps, including the new `Treetop` build.
