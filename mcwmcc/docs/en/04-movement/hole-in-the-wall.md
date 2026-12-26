---
document_id: hole_in_the_wall
title: Hole in the Wall
category: Movement
group: movement
order: 3
status: active
last_updated: 2026-12-26
description: 3 rotating maps (Classic, Beach, Medieval), 15 Wall Types, 4 difficulty tiers, 15 Traps & Tricks, Shift Crawl, Shift + Space 1-block jump, and scoring.
---

# Hole in the Wall

| Field | Value |
| :--- | :--- |
| **Category** | Reflex Wall-Dodging Survival |
| **Rounds** | `3` rounds |
| **Duration** | `160s`/round + `8s` intermission + `5s` countdown |
| **Maps** | Rotating randomly across **`3` MCC Island maps** (`Classic`, `Beach`, `Medieval`), floating `13x13` platform |
| **Reconnect** | `ELIMINATE_CURRENT_ROUND` |
| **Enemy Visibility** | **Visibility Boots** (default **`TEAM_ONLY`**); temporarily reveals all players during PvP Item Traps |

---

## Objective & Rules

Walls with cutouts slide across the platform from multiple directions at increasing speed and difficulty. Players move, jump (**`Jump Boost II`**), or crawl through gaps to stay on the platform. Every player who **survives the full `160s`** receives **full Top 1 bonus**.

---

## Rotating Maps (`schema v24`)

- **Classic:** `13x13` square platform with colored rings (`Lime` / `Yellow` / `Orange` / `Quartz`). Exclusive trap: **`Sticky Shoes`**.
- **Beach:** Chamfered wood-and-sand octagon above decorative water below `void_y`.
- **Medieval:** Ancient stone `4`-arm cross; at **`80s`**, outer cross connectors warn and collapse.

---

## `15` Wall Types

- Each round starts with **`3` wall types** (`Standard`, `Sike`, and `1` random `Normal`). At **`50s`**, a `4th` `Normal` type unlocks; at **`105s`**, a `5th` type unlocks (may be `Special`). **`10%`** chance of a **`Showdown`** round (`Standard` + `1` `Normal` type for the whole round).
- **Default (`2`):**
  - **Standard:** Slides evenly across the platform.
  - **Sike** (**`MAGENTA_STAINED_GLASS`**): Always spawns paired with a real wall from another direction; pauses at the platform edge, then **`50%` vanishes** or **`50%` waits for clear floor** before continuing (fixed bug where non-colliding state still pushed players).
- **Normal (`10`):** **Dance** (steps back `2-3` beats randomly), **Dash** (sudden `4`-step burst), **Ender** (teleports to opposite side at platform edge), **Ghost** (dark `GRAY_STAINED_GLASS`, passes through with zero push), **Returning** (crosses floor then reverses in yellow), **Rush** (sprints to edge then slows), **Sandwich** (`2` opposite walls collide at center and vanish), **Trick** (speeds up near edge then breaks before pushing), **Waltz** (`3/4` beat: `2` quick steps, `1` pause), **Warp** (waits then teleports straight to edge).
- **Special (`3`):** **Hidden** (invisible while approaching, plays piston audio only until near edge), **Possessed** (rotates `2-4` directions before charging), **Bulldoze** (smashes through an oncoming wall).

---

## Difficulty Tiers & Floor Shrinking

| Time | Difficulty | Wall Spawn Spacing | Trap Cadence |
| :--- | :---: | :---: | :---: |
| `0-35s` | **Easy** | `16` blocks | `25s` (`0-45s`) |
| `35-75s` | **Medium** | `15` blocks | `18s` (`45-85s`) |
| `75-115s` | **Hard** | `14` blocks | `12s` (`85-120s`) |
| `115-160s` | **Extreme** | `13` blocks | `8s` (`120s+`) |

- Floor shrinks at **`40s` (`11x11`)**, **`80s` (`9x9`)**, **`115s` (`7x7`)**, and random tiles crack from **`120s+`**.
- Max **`2` active walls** simultaneously (except `Sandwich` pairs), filtered by difficulty tier and guaranteed to contain **at least `1` hole fully inside the active floor radius**.

---

## `15` Traps & Tricks (Balance Pack `3A`)

Active from **`12s`** until **`8s`** before round end (`games.hole_in_the_wall.traps-enabled: true`); all Traps deal **`0` health damage**:

- **Movement:** `Low Gravity` (`Slow Falling II`, `7s`), `Springy Shoes` (`Jump Boost IV`, `7s`, reverts to `Jump Boost II`), `Super Speed` (`Speed III`, `7s`), `Leg Day` (`Slowness II`, `6s`).
- **Projectile:** `Matrix` (`4` slow fireballs, punch-deflectable), `Arrow Storm` (`10` arrows in `3` waves), `Sandfall` (`6` falling sand blocks lasting `6s`).
- **Mob:** `Revenge` (`3` light-knockback Slimes, `10s`), `Chicken Storm` (`8` chickens, `8s`), `Jack Frost` (`2` Snow Golems throwing snowballs, `10s`).
- **Item (reveals all players for `9-10s`, does not overwrite `Visibility Boots` in slot `8`):** <img class="wiki-item-icon" src="./media/items/hot_potato.png" width="28" height="28" alt="hot_potato"> `Hot Potato` (`mcc:hot_potato`, pass within `7s` before knockback blast), `Blast-Off` (`1`-shot firework crossbow), `Fishing Rod` (`2` pulls), `Snowball Fight` (`16` snowballs).
- **Map-Specific:** `Sticky Shoes` (temporary `5s` `Cobweb` ring, **`Classic`** only).

---

## `Shift` Crawl & **`Shift + Space` Vanilla `1`-Block Jump**

- **Normal jump (`Space`):** Always has **`Jump Boost II`** (~`2.5` blocks high; raised to `Jump Boost IV` for `7s` during `Springy Shoes`, then restored to `Jump Boost II`).
- **`Shift + Space` (low `1`-block jump):** Holding `Shift` while pressing `Space` temporarily strips `Jump Boost` (clamping `vy <= 0.42`) to jump **Vanilla height (~`1.25` blocks)** - works even while Crawl is on cooldown, stands back up to `SCALE = 1.0` if overhead is clear, and **refunds Crawl cooldown** if `Shift` was held `<= 450ms`.
- **`Shift` Crawl:** Hold `Shift` to shrink (`Attribute.SCALE = 0.45`) through `1`-block gaps. Max **`2.5s`** per activation with **`1.8s`** cooldown (auto-stands only when overhead blocks are clear; status shown on Sidebar/HUD).

---

## Scoring (Scale-Aware)

- Passing each real wall: **`+2` coins**.
- Survival per other player eliminated: `max(2, round(50 / (N - 1)))` coins (`N = 6`: `+10`, `N = 12`: `+5`, `N = 40`: `+2`).
- **Round-end Top Bonus** (by total players `N`):

| Scale `N` | Top 1 | Top 2 | Top 3 |
| :--- | :---: | :---: | :---: |
| `N <= 8` | `+80` | `+40` | - |
| `N = 9..16` | `+90` | `+55` | `+25` |
| `N >= 17` | `+100` | `+70` | `+30` |

---

## Notes

- `Attribute.SCALE` always resets to `1.0` at round end or upon elimination.
- Wall push cooldown is `80ms`.
- `Hot Potato`, `Fishing Rod`, and `Snowball Fight` only appear when at least `2` players remain alive.
- Temporary reveal during Item Traps does not override a Tournament Observer's team filter.
- Disconnecting during `COUNTDOWN` / `GAME_INTRO` immediately removes the player from the round's alive list.
- Run `/mcc arena generate hole_in_the_wall` (or allow auto-regeneration on `schema v24`) to update all `3` maps.
