---
document_id: battle_box
title: Battle Box
category: PvP
group: pvp
order: 1
status: active
last_updated: 2026-12-26
description: 9/9 wool capture rules, 12s hidden-map Bonus Kit selection, map-variant Sparks/Orbs, Wool Clutch, Split-Pedestal Mid Pads, and scoring.
---

# Battle Box

| Field | Value |
| :--- | :--- |
| **Category** | Team Round-Robin PvP |
| **Rounds** | `3-4` teams: **Double Round-Robin (`6` rounds)**; `5-10` teams: **Single Round-Robin (`5-9` rounds)**; config `min-rounds: 3`, `max-rounds: 9` |
| **Duration** | `12s` Bonus Kit select + `60s` combat + `6s` rest (`Round Over`) per round |
| **Maps** | Rotating randomly (hidden pre-round) across `3` themes on `5` separate arenas (`battle_box_0..4`): **`Canal Bridges`** (lava moat + `4` narrow bridges), **`Sunken Fortress`** (recessed center + `4` corner bunkers with doors), **`Twin Towers`** (`2` watchtowers + upper bridge) |
| **Reconnect** | `ELIMINATE_CURRENT_ROUND` |
| **Enemy Visibility** | Hidden enemy Nametag & HP |

---

## Objective & Rules

Two teams fight in an enclosed arena. The **sole win condition** for a round is **filling all `9/9` center wool slots with your team's wool color**.

- If `60s` expire before either team fills `9/9` wool, the round is a **Draw** - **even if one team eliminated the entire opposing team**.
- If both teams are eliminated before `9/9` wool is placed, the round is a **Draw**.
- With an odd number of teams, `1` team receives a **Bye Round** each round.

---

## Bonus Kit Selection (`12s`, Hidden Map) & Map-Variant Loadouts

During the `12s` kit phase, players move freely inside a sealed lobby behind opaque concrete gates (`RED_CONCRETE` / `BLUE_CONCRETE`) and **cannot see the map** (`midTheme = "???"` on the HUD). The map is revealed only when the gates open into `COMBAT`. Whenever a teammate picks or switches a Kit, the team's hotbar updates ownership live (`★ Selected by you`, `✗ Taken by <Name>`, `Bonus: <Name>`).

- **Shared Base Kit (all `Unbreakable`):** Full team-colored Leather Armor, `Stone Sword`, `Bow` + `6` arrows, **`Shears` (`Efficiency V`)**, and **`64` infinite team-colored Wool defaulting to `OFF_HAND`** (freely movable / press `F` to hotbar; auto-refills to `64` after placing in the `3x3` pit from either hand).
- **`4` unique Bonus Kits per team** *(auto-assigned in order `RANGED -> ASSAULT -> HEALER -> FLANKER` when time runs out; abilities adapt to the revealed map)*:

| Bonus Kit | `Canal Bridges` | `Sunken Fortress` | `Twin Towers` |
| :--- | :--- | :--- | :--- |
| **Xạ Thủ (`RANGED`)** | `Crossbow (Quick Charge I)` + `8` arrows + `1x Spark of Levitation` | `Crossbow (Piercing II, Quick Charge I)` + `6` arrows + `3x Spectral Arrow` | `Bow (Power I)` + `Crossbow (Multishot)` + `8` arrows |
| **Công Phá (`ASSAULT`)** | `1x Orb of Harming` + `2x Wind Charge` | `2x Splash Harming I` + `2x Cobweb (expires 6s)` | `1x Orb of Harming` + `1x Orb of Levitation` |
| **Hỗ Trợ (`HEALER`)** | `1x Splash Healing II` + `1x Spark of Regeneration` | `1x Orb of Regeneration` + `1x Splash Healing I` | `2x Splash Healing II` |
| **Cơ Động (`FLANKER`)** | `2x Spark of Speed` + `Sword (Knockback I)` | `2x Spark of Speed` + `Chainmail Chestplate` | `1x Spark of Speed` + `1x Spark of Levitation` + `Boots (Feather Falling III)` |

---

## Special Mechanics (`Sparks`, `Orbs`, `Wool Clutch`)

- **`Sparks` (instant activation):**
  - <img class="wiki-item-icon" src="./media/items/spark_speed.png" width="28" height="28" alt="spark_speed"> `Spark of Speed` (`mcc:spark_speed`): right-click grants **`Speed II` (`6s`)**.
  - <img class="wiki-item-icon" src="./media/items/spark_regen.png" width="28" height="28" alt="spark_regen"> `Spark of Regeneration` (`mcc:spark_regen`): right-click heals **`+1.5 HP/s` for `4s` (`+6 HP`)** directly (bypasses No-Regen).
  - <img class="wiki-item-icon" src="./media/items/spark_levitation.png" width="28" height="28" alt="spark_levitation"> `Spark of Levitation` (`mcc:spark_levitation`): right-click self-levitates (**`Levitation III`, `2.0s`**); left-click hit lifts an enemy (**`Levitation II`, `2.5s`**).
- **`Orbs` (thrown AoE, `3.5`-block radius):**
  - <img class="wiki-item-icon" src="./media/items/orb_regen.png" width="28" height="28" alt="orb_regen"> `Orb of Regeneration` (`mcc:orb_regen`): particle zone healing **`+1.5 HP/s` for `5s`** for **teammates only**.
  - <img class="wiki-item-icon" src="./media/items/orb_harming.png" width="28" height="28" alt="orb_harming"> `Orb of Harming` (`mcc:orb_harming`): **`0.5s`** telegraph, then deals **`5.0` HP** damage to **enemies only**.
  - <img class="wiki-item-icon" src="./media/items/orb_levitation.png" width="28" height="28" alt="orb_levitation"> `Orb of Levitation` (`mcc:orb_levitation`): applies **`Levitation II` (`3s`)** to **enemies only**.
- **`Timed Cobweb`:** Placeable only inside the combat zone outside the `3x3` wool pit and outside spawn rooms; **expires automatically after `6s`** (drops nothing if broken).
- **Wool Clutch:** `Shears Efficiency V` + infinite team wool when placed in `3x3`; each new wool plays `mcc:bb.wool_place` with **rising pitch from `1/9 -> 8/9`**, triggers `mcc:bb.wool_steal_warn` + enemy ActionBar at **`6/9`, `7/9`, `8/9`**, and plays `mcc:bb.wool_capture` at `9/9`.
- **Natural regen disabled:** `saturation` is set to `0.0` each round and all natural healing (`SATIATED` / `REGEN`) is canceled. Health recovers ONLY from healing potions or `Spark/Orb of Regeneration`.
- **Contested power-ups (`Split-Pedestal Mid Pads`):** `2` pedestals placed at `cz +/- 6..7` (line of sight to the `3x3` pit), featuring glowing bases, particle columns, `Glowing` items, and countdown holograms.
  - **Unlock time:** **`13s`** after combat starts (`1v1` opens **`1` alternating pedestal** after **`11s`**).
  - **Map-specific pairs:**

| Map Theme | Pedestal 1 (Healing) | Pedestal 2 (Tactical) |
| :--- | :--- | :--- |
| **Canal Bridges** | `1x Splash Healing II` | `2x Wind Charge` |
| **Sunken Fortress** | `1x Splash Healing II` | `1x Splash Slowness I` + `3x Spectral Arrow` |
| **Twin Towers** | `1x Splash Healing II` | `1x Splash Instant Damage I` |

---

## Scoring

Normalized by matches per team: `scale = clamp(9.0 / matchesPerTeam, 1.0, 2.0)`.

- **Round win:** `round(160 x scale)` team coins (split evenly via `awardTeamSplit`). Examples: `10` teams = `160`; `4` teams = `240`; `3` teams = `320`.
- **Round draw:** `round(60 x scale)` team coins (split evenly). Examples: `10` teams = `60`; `4` teams = `90`; `3` teams = `120`.
- **Elimination:** `round(60 x scale / enemyTeamSize)` individual coins (before `scale`: `4v4 = 15`, `3v3 = 20`, `2v2 = 30`).

---

## Notes

- If a team has `> 4` players, extra members beyond the `4` unique Bonus Kits default to `RANGED`.
- Disconnecting during `KIT_SELECT` automatically releases that Kit, refreshes teammate hotbars, and removes the player from the round's alive list.
- Kill credit window lasts **`10s`**, including enemy self-damage from `ThrownPotion`, `Orb`, or falling into lava after taking a hit.
- `fireTicks` resets to `0` immediately upon entering combat.
