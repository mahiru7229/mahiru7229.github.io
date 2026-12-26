---
document_id: dodgebolt
title: Dodgebolt
category: Finale
group: finale
order: 1
status: active
last_updated: 2026-12-26
description: 1-hit KO Dodgebolt Finale, BO5 default, rotating arrow grant, 2s bow lock, no Shot Clock, 30s/23s floor shrink, Double-KO, and 0 coins.
---

# Dodgebolt

| Field | Value |
| :--- | :--- |
| **Category** | `1-hit KO` Bow Duel Finale |
| **Format** | Default **`BO5`** (first to `3` rounds); Admin-configurable **`BO1 / BO3 / BO5 / BO7`** and bracket **`Top 2 / Top 4 / Top 8 / Disabled`** |
| **Duration** | No overall timer; **`5s`** round intro, **`6s`** Round Over (plus **`3s`** match point hold), **`30s` / `23s`** floor shrink, **no Shot Clock** |
| **Maps** | Custom map **Dodgebolt** (map credit: [Vitruv](https://www.planetminecraft.com/member/vitruv/), Planet Minecraft) |
| **Reconnect** | Eliminated (Current Round) |
| **Enemy Visibility** | Hidden enemy Nametag & HP; arrow-holder icon **visible only to teammates and Observers** |

---

## Objective & Rules

Two teams stand on opposite halves of the arena and fire bows (**`1` arrow hit = instant elimination**). Crossing the center divider line is forbidden. Eliminating the opposing team wins the round; reaching the target round win count crowns the tournament champion and awards the <img class="wiki-item-icon" src="./media/items/champion_crown.png" width="32" height="32" alt="champion_crown"> **MCC Champion Crown** during the ceremony. **Dodgebolt awards `0` coins.**

---

## Special Mechanics

- **Rotating opening arrows:** At each round start, each team receives `1` arrow rotating across its fixed roster (skipping eliminated or offline players), announced to the team.
- **`2s` opening bow lock:** All bows are locked for the first **`2s`** after movement opens.
- **Arrow passing:** Arrows landing on a team's own half drop for pickup; hitting teammates deals **`0` damage** and passes the arrow.
- **No Shot Clock:** Players can hold arrows with no time limit.
- **Floor shrinking:**
  - Each elimination shrinks **`1` floor ring**.
  - After every **`30s`** without an elimination (reduced to **`23s`** when `3` or fewer total players remain alive), the floor shrinks `1` additional ring.
  - Red glass warns **`1.5s`** before vanishing; shrinking stops once width falls below **`4` blocks**.
- **Double-KO:** If the last player from each team is eliminated simultaneously, the round is a draw and replayed.

---

## Notes

- Disconnecting during the **`5s` round intro** eliminates the player immediately **without triggering floor shrink** or spawning extra arrows; if an entire team disconnects before combat opens, the opponent wins the round immediately.
- Arrow collisions are ignored outside active play.
- Always keeps **`2` total arrows** in play.
- On `mcc_hud`, the arrow-holder indicator on the winged banner is hidden from opponents so **enemies cannot see who holds an arrow**.

*(Map and resource attribution details: [Credits & Legal](../01-overview/credits-and-legal.md).)*
