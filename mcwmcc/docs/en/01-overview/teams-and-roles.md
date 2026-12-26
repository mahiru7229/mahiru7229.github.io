---
document_id: teams_and_roles
title: 10 Teams, Roles & Replay
category: Overview
group: overview
order: 2
status: active
last_updated: 2026-12-26
description: Official list of 10 competing teams, Player/Spectator/Observer roles, Ghost mode, Observer HUD, and MCCReplay v1.0.0.
---

# 10 Teams, Roles & Replay

**The MCW '26: MC Championship** supports **`2` to `10` teams** (`1-4` Players per team; default `4`). Each team uses a dedicated color across Leather Armor, Wool, Concrete, and Stained Glass throughout all 13 minigames.

---

## Official 10 Teams

| Team | Color | Hex |
| :--- | :--- | :--- |
| <span class="team-swatch" data-swatch="#FF5555"></span> **Red Rabbits** | Red | `#FF5555` |
| <span class="team-swatch" data-swatch="#FFAA00"></span> **Orange Ocelots** | Orange | `#FFAA00` |
| <span class="team-swatch" data-swatch="#FFFF55"></span> **Yellow Yaks** | Yellow | `#FFFF55` |
| <span class="team-swatch" data-swatch="#55FF55"></span> **Lime Llamas** | Lime | `#55FF55` |
| <span class="team-swatch" data-swatch="#00AA00"></span> **Green Geckos** | Green | `#00AA00` |
| <span class="team-swatch" data-swatch="#00AAAA"></span> **Cyan Coyotes** | Cyan | `#00AAAA` |
| <span class="team-swatch" data-swatch="#55FFFF"></span> **Aqua Axolotls** | Aqua | `#55FFFF` |
| <span class="team-swatch" data-swatch="#5555FF"></span> **Blue Bats** | Blue | `#5555FF` |
| <span class="team-swatch" data-swatch="#AA00AA"></span> **Purple Pandas** | Purple | `#AA00AA` |
| <span class="team-swatch" data-swatch="#FF55FF"></span> **Pink Parrots** | Pink | `#FF55FF` |

---

## Spectator & Observer

### Ghost Mode

Instead of moving players directly into vanilla `SPECTATOR`, both **Spectator** and **Observer** use **Ghost mode** (`Adventure` with flight and invisibility) equipped with a **Teleport Compass**:

- **Left-click:** Select a player or team to teleport to.
- **Observer extras:** `Shift + right-click` views inventory; `right-click` locks onto **POV**.

### Role Permissions

| Role | Permissions & Behavior |
| :--- | :--- |
| **Player** | Competes on one of the 10 teams, earns individual and team coins, and sees only teammate nametags/HP in the `8` competitive games with enemy hiding. Ace Race Timing Tower displays **Top `4`**. |
| **Spectator** | Enabled/disabled via `/mcc spectate [on|off|tp <name>]` for individual game rooms. **No Noclip** and **no free flight during the `3-2-1` countdown**. Automatically locked when the **Tournament Lobby** is open. Cleared on disconnect. |
| **Observer** | Broadcast/director role supporting **multiple simultaneous Observers**. Granted or revoked via the **Tournament Management GUI -> `SPYGLASS` slot** (left-click multi-select list, right-click self-toggle) or `/mcc observer add <name>`, `/mcc observer remove <name>`, `/mcc observer list` (supports removing offline players). Persists across disconnects. |

### Observer-Exclusive Capabilities

- **Only role with Noclip** (pass through walls, toggled via `/mcc cam`).
- **Only role allowed free flight during the `3-2-1` prep countdown**.
- Exempt from team assignment and Decision Dome voting, retains flight in the Hub, teleports automatically with each game, and receives **`Menu Camera Observer`** (`SPYGLASS`) on the hotbar to filter all teams or a single team.
- Sees full HUD data: nametags & HP for all teams, Ace Race **Top `10`**, per-team hourglass timers in Sands of Time, and arrow holders in Dodgebolt.
- With Client Mod **`mcc_hud v2.1.4`**, gains the **multi-layer Observer HUD** (`OVERVIEW`, `TEAM_FOCUS`, `PLAYER_FOCUS`, `CASTER`, `COMPACT`) via hotkeys `H`, `M`, `O`, `[`, `K`, with live telemetry (`HP`, armor, absorption, `X/Y/Z` coordinates, ping, coins, status). The right-side `EVENTS` tab is removed.

---

## Replay System (`MCCReplay v1.0.0`)

- Supports **Hybrid `.mccreplay` recording**:
  - **Tournament:** Automatically records from Lobby and Decision Dome through every minigame (excluding Observers).
  - **Standalone matches:** Automatically saves per player.
- **Playback:** NPC `Mannequin` entities retain player skins (`SkinsRestorer`-compatible) and synchronize names, team colors, glowing outlines, audio, BossBar, ActionBar, and chat, playing back like a live **Observer** view.
