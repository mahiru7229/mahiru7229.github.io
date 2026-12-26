---
document_id: overview
title: The MCW '26: MC Championship
category: Tổng quan
group: overview
order: 1
status: active
last_updated: 2026-12-26
description: Tổng quan tài liệu gameplay chính thức The MCW '26: MC Championship, luồng thi đấu chuẩn 8 minigame và bảng tóm tắt 13 minigame.
---

# The MCW '26: MC Championship

Tài liệu tra cứu luật chơi, bản đồ, trang bị, cơ chế và cách tính điểm của **13 minigame** cùng các hệ thống giải đấu trong **The MCW '26: MC Championship** trên **Minecraft `26.4.1`**.

> [!NOTE]
> **Hỗ trợ Client:** Người chơi sử dụng mod tùy chọn **`mcc_hud v2.1.4`** (Fabric `26.4.1`) được cung cấp giao diện HUD gọn gàng:
> - **Player:** chế độ `DEFAULT` / `COMPACT`, Team Pill gọn góc trên trái, Bottom Ability Strip (gồm `Boost`, `Dash`, `Smoke` cho Runner Parkour Tag), Kill Feed tối đa `3` thẻ, Kill Banner `1` dòng, thanh máu/giáp/đói tùy chỉnh, Top Banner, cảnh báo ngoài bo, Ace Race F1 Timing Tower xếp dưới Team Pill/Observer Pill, Banner Dodgebolt, và **HUD Editor phím `K`** (kéo thả chuột trái, ẩn/hiện chuột phải).
> - **Observer:** HUD đa tầng Level A/B/C với phím `H`, `M`, `O`, `[`, `K` và telemetry trực tiếp.
>
> Người chơi **Vanilla `26.4.1`** vẫn tham gia đầy đủ mọi tính năng thông qua BossBar, Scoreboard (tối đa `15` dòng) và ActionBar.

---

## Luồng giải đấu tiêu chuẩn

Một giải đấu tiêu chuẩn gồm **`8` minigame** chọn qua **Decision Dome**, kết thúc bằng trận **Dodgebolt** (Chung kết) và lễ trao giải (**Ceremony**). Admin có thể cấu hình từ `1` đến tối đa số game đang bật trong pool (tối đa `12` game chọn qua Decision Dome + chung kết Dodgebolt), hoặc chuyển sang chế độ **Random**.

```mermaid
flowchart TD
    Lobby["Tournament Lobby (đếm ngược 15s)"] --> Dome["Decision Dome (30s)"]
    Dome --> Prep["Thông báo trước teleport (3s)"]
    Prep --> Intro["Game Intro (6s)"]
    Intro --> Game["Minigame (1 đến 8)"]
    Game --> RoundOver["Round Over (6s)"]
    RoundOver --> Results["Game Results (12s)"]
    Results -->|"Chưa đủ 8 game"| Dome
    Results -->|"Đủ 8 game"| Finale["Dodgebolt Finale"]
    Finale --> Ceremony["Ceremony (20s)"]
```

Toàn bộ Title hiển thị trên một dòng chính duy nhất không kèm phụ đề, kể cả thông báo chọn game, thắng vòng **Dodgebolt** và lễ đăng quang. Sau mỗi vòng hoặc trận đấu kết thúc, hệ thống giữ pha **`6s` Round Over** trước khi sang vòng kế tiếp hoặc bảng xếp hạng. Sau khi chọn xong minigame tiếp theo, hệ thống đếm ngược **`3s`** trên màn hình, BossBar và Client Mod trước khi dịch chuyển người chơi vào sân.

---

## Bảng tổng hợp 13 minigame

| # | Minigame | Thể loại | Số vòng / màn | Thời lượng | Bản đồ | Reconnect | Quyền hiển thị / Đặc thù |
| :---: | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| 1 | [Battle Box](../02-pvp/battle-box.md) | PvP | `3-9` vòng (`6` vòng khi `3-4` đội) | `12s` chọn Bonus Kit (ẩn map) + `60s`/vòng | `3` bản đồ (`Canal Bridges`, `Sunken Fortress`, `Twin Towers`), `5` sân tách biệt, kit biến đổi theo map | Loại khỏi vòng hiện tại | Ẩn Nametag & HP địch; tắt hồi máu tự nhiên |
| 2 | [Sky Battle](../02-pvp/sky-battle.md) | PvP | `3` vòng | `120s` (Solo) / `150s` (`<= 4` đội) / `210s` (`>= 5` đội) | Xoay vòng `3` bản đồ (`Medieval`, `Candy Land`, `Mesa`), rương `4` tầng | Loại khỏi vòng hiện tại | Ẩn Nametag & HP địch; bo `0m` + bo dọc |
| 3 | [Survival Games](../02-pvp/survival-games.md) | PvP | `1` trận | `360s` (`225s` khi `<= 4` đội; `12s` Grace) | Bản đồ `4` quần xã + Airdrop | Loại khỏi cả trận | Ẩn Nametag & HP địch; bo `0m` |
| 4 | [Meltdown](../02-pvp/meltdown.md) | PvP | `3` vòng | `180s`/vòng (`130s` khi `<= 4` đội) | Lưới `3x3` phòng kín | Loại khỏi vòng hiện tại | Ẩn Nametag & HP địch; Night Vision; bo `0m` tâm |
| 5 | [Sands of Time](../03-team/sands-of-time.md) | Team | `1` trận | `120s` gốc (`150s` Duo), trần `180s` / `600s` | Hầm ngục MCC 31 riêng từng đội | Loại khỏi cả trận | Ẩn Nametag & HP đội khác; Night Vision |
| 6 | [Grid Runners](../03-team/grid-runners.md) | Team | `6` phòng liên tiếp | `300s` | Làn đua riêng từng đội | Tiếp tục thi đấu | Bình thường |
| 7 | [Ace Race](../04-movement/ace-race.md) | Movement | `3` vòng đua | `300s` (`60s` Grace) | **Clouds** (Custom, `12` CP) | Tiếp tục thi đấu | Visibility Boots (Chỉ đồng đội); giữ Trident |
| 8 | [TGTTOSAWAF](../04-movement/tgttosawaf.md) | Movement | `6` chặng ngẫu nhiên | `90s`/chặng (`45s` Double Time / `120s` RLGL) | `9` bản đồ (`6` xây / `3` cấm xây), `8` Modifiers (`60%`) & Karma | Tiếp tục thi đấu | Bình thường |
| 9 | [Hole in the Wall](../04-movement/hole-in-the-wall.md) | Movement | `3` vòng | `160s`/vòng | Xoay vòng `3` bản đồ (`Classic`, `Beach`, `Medieval`), `15` tường & `15` Traps | Loại khỏi vòng hiện tại | `Shift + Space` nhảy `1` block; tường Sike màu hồng tím |
| 10 | [Parkour Tag](../04-movement/parkour-tag.md) | Movement | Tối đa `9` vòng | `10s` (`5s` 1v1) + `60s`/vòng | `10` sân rượt đuổi song song, luân phiên 1v1 | Loại khỏi vòng hiện tại | Reach `1.75`; Runner `3` chiêu (Boost/Dash/Smoke) |
| 11 | [Parkour Warrior](../04-movement/parkour-warrior.md) | Movement | `15` chặng + `3` Bonus | `420s` (`60s` Grace) | Đường đua phân nhánh `3` tháp | Tiếp tục thi đấu | Visibility Boots (Chỉ đồng đội) |
| 12 | [Rocket Spleef Rush](../04-movement/rocket-spleef-rush.md) | Movement | `3` vòng | `150s`/vòng | Xoay vòng `3` bản đồ (`Classic`, `Journey`, `Temple`) + đảo động | Loại khỏi vòng hiện tại | Ẩn Nametag & HP địch; Elytra Stamina & Final Rush; bo `0m` |
| 13 | [Dodgebolt](../05-finale/dodgebolt.md) | Finale | `BO5` (hoặc `BO1/3/7`) | `30s`/`23s` thu sàn; `6s` nghỉ vòng; không Shot Clock | **Dodgebolt** (Custom) | Loại khỏi vòng hiện tại | Ẩn Nametag & HP địch; người giữ tên chỉ hiện cho đội + OBS |

---

## Xem thêm trong mục Tổng quan

- [10 Đội thi đấu, Vai trò & Replay](teams-and-roles.md)
- [Decision Dome & Power-ups](decision-dome.md)
- [Hệ số xu, Quy tắc chung & Reconnect](scoring-and-rules.md)
- [Bản quyền & Ghi nhận nguồn](credits-and-legal.md)
