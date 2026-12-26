---
document_id: meltdown
title: Meltdown
category: PvP
group: pvp
order: 4
status: active
last_updated: 2026-12-26
description: 3x3 closed-room bow-freeze PvP, 30s freeze, Heater active/cooldown cycle, dual elimination condition, melting waves, and scoring.
---

# Meltdown

| Field | Value |
| :--- | :--- |
| **Category** | Tactical Freeze-Bow PvP |
| **Rounds** | `3` rounds |
| **Duration** | `180s`/round (**`130s`** when `<= 4` teams) + `6s` rest (`Round Over`) |
| **Maps** | **`3x3` closed room grid** (`8` outer rooms + **Center Room `room_8`**) with small & large coin crates |
| **Reconnect** | `ELIMINATE_CURRENT_ROUND` |
| **Enemy Visibility** | Hidden enemy Nametag & HP; **permanent Night Vision** |

---

## Objective & Rules

Teams enter rooms to mine coins from treasure crates and neutralize opponents with **freeze bows**. Landing an arrow freezes the target for **`30s`** instead of dealing normal health damage.

---

## Gear & Heater / Freeze Mechanics

- **Starting gear:** Team-colored Leather Armor, <img class="wiki-item-icon" src="./media/items/meltdown_bow.png" width="28" height="28" alt="meltdown_bow"> **`Meltdown Bow` (`Infinity`)** + `1` arrow (`mcc:meltdown_bow`, `4` draw frames: <img class="wiki-item-icon" src="./media/items/meltdown_bow_pulling_0.png" width="22" height="22" alt="pull_0"> <img class="wiki-item-icon" src="./media/items/meltdown_bow_pulling_1.png" width="22" height="22" alt="pull_1"> <img class="wiki-item-icon" src="./media/items/meltdown_bow_pulling_2.png" width="22" height="22" alt="pull_2"> - *tap-shooting at close range is allowed without full draw*), **`Iron Pickaxe`** *(mines small coin crates <img class="wiki-item-icon" src="./media/blocks/gold_ore.png" width="22" height="22" alt="gold_ore"> **`+15` coins**, large crates <img class="wiki-item-icon" src="./media/blocks/raw_gold_block.png" width="22" height="22" alt="raw_gold_block"> **`+35` coins**, and breaks enemy Heaters)*, and <img class="wiki-item-icon" src="./media/items/meltdown_heater.png" width="36" height="36" alt="meltdown_heater"> **`1x Heater` (`COPPER_BULB`, 3D Model `mcc:meltdown_heater` / block `mcc:block/meltdown_heater`)** rendered in 3D both held and placed.
- **Vanilla Frozen overlay:** Frozen players display the native Vanilla Minecraft freeze overlay (`setFreezeTicks` / locked freeze overlay; `FREEZE` damage canceled).
- **Heater rules:**
  - Each player holds at most **`1` Heater** at a time.
  - Placed Heaters remain active for **`20s`** with a **`5.5m`** melt radius.
  - Thaw progress runs **`0% -> 100%`**: standing close (`d <= 2.0m`) adds **`+10%/s`** (thaws in ~**`10s`**); speed tapers linearly toward the `5.5m` edge (~`7%/s` ≈ `14.3s`).
  - **`20s` cooldown:** Cooldown begins ONLY **after the previous Heater expires on the floor** (`20s` active window ends, broken by an enemy pickaxe, or its room melts) - total cycle **`40s`** - then `1` Heater is re-granted automatically.
  - Heaters in melted rooms are **automatically disabled/removed**, and placing new Heaters in melted rooms is blocked.
- **After thawing:** Restores full `20` HP, grants **`2s` freeze immunity**, and clears `lastFreezer`.

---

## Dual Elimination Condition & Melting Waves

- A team is marked eliminated **ONLY IF both conditions** are met simultaneously:
  1. All team members are currently frozen; **and**
  2. No friendly Heater is actively thawing any member of the team.
- Outer rooms melt in symmetric waves (showing lamp/block `WARNING -> MELTED` changes, particles, and room direction, including **doorways** at `x = +/-10, z = +/-10`).
- **Center Room (`room_8`)** shrinks to **`0m`** under the **Global Border Standard** (phased True Damage, no flinch). Placement prioritizes **elimination order**.

---

## Scoring (Base Coins)

- Elimination (freeze-out): **`+45` coins** per kill.
- Small coin crate: **`+15` coins**; large coin crate: **`+35` coins**.
- Team placement bonus (`10`-team table, scaled when `< 10` teams): **`240 / 195 / 160 / 130 / 105 / 85 / 65 / 45 / 25 / 10` coins**.

---

## Notes

- **Permanent Night Vision** (no particles) persists through all `3` rounds (including after thawing and in Spectator) and is removed at match end.
- Normal PvP damage does not exist in Meltdown; all arrows apply freeze state.
- Heaters may only be placed on floor blocks (not stacked atop tall pillars).
- When `<= 4` teams compete, gold crates in unoccupied outer rooms are reduced or locked accordingly.
- Disconnecting during `COUNTDOWN` / `GAME_INTRO` immediately eliminates the player from the round.
