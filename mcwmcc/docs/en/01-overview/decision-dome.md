---
document_id: decision_dome
title: Decision Dome & Power-ups
category: Overview
group: overview
order: 3
status: active
last_updated: 2026-12-26
description: Decision Dome 30-second voting rules, dynamic 2-12 sector floor, Voting Egg, 5 Power-ups, and end-of-vote procedure.
---

# Decision Dome & Power-ups

Before each minigame in a tournament, teams vote for the next game in the **Decision Dome** (unless the Admin selects **Random** mode).

---

## Voting Mechanics (`30s`)

- **Default duration:** **`30s`**.
- **Dynamic floor (`2-12` sectors):** Each round, the floor and `2`-block-high dividing glass walls redraw to match the candidate game count using `12` distinct concrete colors. Holograms above each sector show the game name, category, vote count, and highlight the leading game.
- **Arena safety:** Spectator stands have a `1.5`-block inner railing and a `3`-block outer glass wall. Players falling outside the stands or below `Y = 50` return automatically to their team stand (or back to the Dunk Tank if currently dunked).
- **Voting Egg & chickens:**
  - <img class="wiki-item-icon" src="./media/items/dome_vote_egg.png" width="28" height="28" alt="dome_vote_egg"> Each competing player receives **`1` Voting Egg** to throw into a sector.
  - Eggs hitting railings, stands, teammates, or landing outside the voting radius are **automatically refunded** with an ActionBar message.
  - Vote chickens stand still, do not collide with each other, cannot lay eggs, and remain inside the valid voting floor so displayed counts always match tallied votes.
- **Auto-shorten (`5s`):** Once every online player on a team has thrown their Voting Egg **and** no unused Power-ups remain, the timer jumps down to **`5s`**.
- **Summary & cleanup:** At the end of voting, chicken positions are re-tallied, the Top `3` games are announced (noting tie-break spins if tied), dunked players are released, and all voting and power-up items are cleared (keeping team uniforms) before the **`3s`** pre-teleport countdown.

---

## 5 Power-ups

Distributed from **Game 2** onward, prioritizing lower-ranked teams.

| Icon | Power-up | Mechanics |
| :---: | :--- | :--- |
| <img class="wiki-item-icon" src="./media/items/dome_mega_chicken.png" width="28" height="28" alt="dome_mega_chicken"> | **Mega Chicken Egg** | Spawns a `2x`-sized chicken worth **`3` votes**. Automatically refunded if thrown outside the floor. |
| <img class="wiki-item-icon" src="./media/items/dome_chicken_swap.png" width="28" height="28" alt="dome_chicken_swap"> | **Chicken Swap** | Swaps all chickens between `2` random occupied sectors. **Not consumed** if fewer than `2` sectors hold chickens. |
| Crossbow | **Chicken Crossbow** | Comes with `5` arrows. Shoots to remove vote chickens (smoke particles and announcement when hitting a Mega Chicken for `-3` votes). Missed arrows vanish and cannot be picked up. |
| <img class="wiki-item-icon" src="./media/items/dome_dunk_tank.png" width="28" height="28" alt="dome_dunk_tank"> | **Dunk Tank** | Sends `1` random opposing team into a glass water tank for **`5s`** (interactions locked while dunked; returns automatically to their stand). **Not consumed** if no opposing team is online. |
| <img class="wiki-item-icon" src="./media/items/dome_firebomb.png" width="28" height="28" alt="dome_firebomb"> | **Firebomb** | Launches a fireball that knocks chickens within a `9m` radius into neighboring sectors and recalculates votes. Does not break or ignite blocks; cannot be deflected by players. |
