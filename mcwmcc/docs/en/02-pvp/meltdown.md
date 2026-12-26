---
document_id: meltdown
title: Meltdown
category: PvP
group: pvp
order: 4
status: active
last_updated: 2026-12-26
description: 3x3 closed-room freeze-bow PvP, 30s freeze, Heater active and cooldown cycle, dual elimination condition, melting waves, and scoring.
---

# Meltdown

| Field | Value |
| :--- | :--- |
| **Category** | Tactical Freeze-Bow PvP |
| **Rounds** | `3` rounds |
| **Duration** | `180s`/round (**`130s`** when `<= 4` teams) + `6s` Round Over |
| **Maps** | **`3x3` closed room grid** (`8` outer rooms + **Center Room**) with small and large coin crates |
| **Reconnect** | Eliminated (Current Round) |
| **Enemy Visibility** | Hidden enemy Nametag & HP; **permanent Night Vision** |

---

## Objective & Rules

Teams move through rooms to mine coins from treasure crates and freeze opponents with **freeze bows**. Landing an arrow freezes the target for **`30s`** instead of dealing normal health damage.

---

## Gear, Freeze & Heater Mechanics

- **Starting gear:** Team-colored Leather Armor, <img class="wiki-item-icon" src="./media/items/meltdown_bow.png" width="28" height="28" alt="meltdown_bow"> **Meltdown Bow** (Infinity + `1` arrow; allows close-range tap-shooting without a full draw), **Iron Pickaxe** (mines small coin crates <img class="wiki-item-icon" src="./media/blocks/gold_ore.png" width="22" height="22" alt="gold_ore"> **`+15` coins**, large coin crates <img class="wiki-item-icon" src="./media/blocks/raw_gold_block.png" width="22" height="22" alt="raw_gold_block"> **`+35` coins**, and breaks enemy Heaters), and <img class="wiki-item-icon" src="./media/items/meltdown_heater.png" width="32" height="32" alt="meltdown_heater"> **`1x` Heater**.
- **Freeze visual:** Frozen players show the Vanilla Minecraft frosted screen overlay and take no freeze damage.
- **Heater rules:**
  - Each player holds at most **`1` Heater** at a time.
  - Placed Heaters stay active for **`20s`** with a **`5.5m`** melt radius.
  - Thaw progress runs from **`0%` to `100%`**: standing close (`d <= 2.0m`) adds **`+10%/s`** (thaws in about **`10s`**); speed tapers linearly toward the `5.5m` edge (about **`7%/s`**, or **`14.3s`**).
  - **`20s` cooldown:** Cooldown begins **only after the previous Heater expires** (`20s` active timer ends, broken by an enemy pickaxe, or its room melts) - total cycle **`40s`** - after which `1` Heater is granted again automatically.
  - Heaters in melted rooms are disabled and removed, and placing new Heaters in melted rooms is blocked.
- **After thawing:** Restores full `20` HP and grants **`2s` of freeze immunity**.

---

## Dual Elimination Condition & Melting Waves

- A team is eliminated **only if both conditions** are met at the same time:
  1. All team members are currently frozen; **and**
  2. No friendly Heater is actively thawing any member of the team.
- Outer rooms melt in symmetric waves with visual warning changes, particles, and room direction cues (including connecting doorways).
- The **Center Room** shrinks to **`0m`** under the **Global Border Standard** (phased True Damage, no flinch). Placement prioritizes **elimination order**.

---

## Scoring (Base Coins)

- Elimination (freeze-out): **`+45` coins** per kill.
- Small coin crate: **`+15` coins**; large coin crate: **`+35` coins**.
- Team placement bonus (`10`-team table, scaled when `< 10` teams): **`240 / 195 / 160 / 130 / 105 / 85 / 65 / 45 / 25 / 10` coins**.

---

## Notes

- **Permanent Night Vision** (no particles) persists across all `3` rounds (including after thawing and while spectating) and clears when the match ends.
- Normal PvP health damage does not exist in Meltdown; all arrows apply freeze state.
- Heaters can only be placed on floor blocks (not stacked on pillars).
- When `<= 4` teams compete, coin crates in unoccupied outer rooms are reduced or locked.
- Disconnecting during the pre-start intro or countdown eliminates the player from the round immediately.
