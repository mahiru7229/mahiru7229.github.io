---
title: The MCW '26: MC Championship
category: Tổng quan
group: overview
order: 1
description: Tổng quan giải đấu The MCW '26: MC Championship, luồng thi đấu chuẩn 8 minigame và bảng tra cứu nhanh 13 minigame.
---

# The MCW '26: MC Championship

*Sự kiện cộng đồng phi thương mại (Fan-made) lấy cảm hứng từ MC Championship (MCC) của Noxcrew & Smajor1995.*

Cẩm nang luật chơi, trang bị, cách tính điểm và chiến thuật cho **13 minigame** thuộc giải đấu **The MCW '26: MC Championship**. Tài liệu được biên soạn theo cấu trúc bách khoa gameplay để Player, Spectator và Observer tra cứu nhanh trước và trong khi thi đấu.

> [!NOTE]
> Người chơi **Vanilla `26.4.1`** có thể tham gia đầy đủ mọi minigame qua BossBar, Scoreboard (tối đa 15 dòng) và ActionBar mặc định, đồng thời tự động nhận **Server Resource Pack** (13 sprite HUD, 62 hiệu ứng âm thanh tùy chỉnh, 2 bài nhạc nền Giáng Sinh, 32 Custom Item Models và 4 World/Placed Block Textures). Cài thêm Fabric Client Mod `mcc_hud v2.1.4` sẽ mở khóa giao diện chống che khuất:
> - **Player:** 2 chế độ (`DEFAULT` / `COMPACT`), Team Pill góc trên trái, Bottom Ability Strip (gồm `BOOST • DASH • SMOKE` cho Runner Parkour Tag), Kill Feed tối đa 3 thẻ, Kill Banner 1 dòng, Custom Bars (máu, giáp, đói), Top Banner, cảnh báo ngoài vòng bo, Timing Tower của Ace Race tự xếp dưới Team Pill/Observer Pill và banner đôi cánh ở Dodgebolt (không còn Shot Clock). Hỗ trợ **HUD Editor** (phím `K`: kéo thả chuột trái, ẩn/hiện chuột phải, khóa preview), tự động tắt nhạc nền Minecraft Vanilla (`/mcchud vanillamusic`) và kiểm tra gói âm thanh (`/mcchud musiccheck`).
> - **Observer:** Observer HUD đa tầng với phím tắt nhanh `H`, `M`, `O`, `[`, `K` và telemetry trực tiếp (đã gỡ tab `EVENTS` góc trên phải để tối đa không gian quan sát).

---

## Luồng một giải đấu tiêu chuẩn

Một giải đấu chuẩn gồm **8 minigame** được lựa chọn qua **Decision Dome**, kết thúc bằng trận **Dodgebolt** (Finale) giữa hai đội dẫn đầu và lễ trao giải:

```mermaid
flowchart TD
    Lobby["Tournament Lobby"] --> Dome["Decision Dome (30s)"]
    Dome --> Prep["Thông báo & chuẩn bị (3s)"]
    Prep --> Intro["Game Intro (6s)"]
    Intro --> Game["Minigame (1 đến 8)"]
    Game --> Results["Game Results (12s)"]
    Results -->|"Chưa đủ 8 game"| Dome
    Results -->|"Đủ 8 game"| Finale["Dodgebolt Finale"]
    Finale --> Ceremony["Ceremony (20s)"]
```

Sau khi mỗi vòng hoặc trận đấu kết thúc, hệ thống giữ pha **Round Over / nghỉ giữa vòng (6s)** để người chơi xem tổng kết thành tích trước khi sang vòng kế tiếp hoặc bảng xếp hạng. Sau khi Decision Dome (hoặc chế độ Random) chọn xong minigame tiếp theo, màn hình hiển thị Title tên game kèm đếm ngược **3s** trước khi dịch chuyển người chơi vào đấu trường. Toàn bộ Title hiển thị trong giải đấu (chọn game, thắng vòng **Dodgebolt** và lễ đăng quang) chỉ gồm dòng tiêu đề chính, không kèm phụ đề mô tả — tên đội và tỉ số được hiển thị trực tiếp trên dòng Title chính.

*(Admin có thể điều chỉnh số minigame mỗi giải từ 1 đến tối đa số game đang bật trong pool — tối đa 12 game chọn qua Decision Dome cùng trận chung kết Dodgebolt — hoặc chuyển cách chọn game sang Random.)*

---

## Bảng tra cứu nhanh 13 minigame

| # | Minigame | Nhóm | Thể thức | Thời lượng | Bản đồ | Reconnect | Hiển thị đối thủ / Đặc thù |
| :---: | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| 1 | [Battle Box](../02-pvp/battle-box.md) | PvP | 3–9 vòng (6 vòng khi 3–4 đội) | 12s chọn Bonus Kit (ẩn map) + 60s/vòng | 3 map (5 sân), kit theo map | Loại vòng hiện tại | Ẩn Nametag & HP; tắt hồi máu tự nhiên |
| 2 | [Sky Battle](../02-pvp/sky-battle.md) | PvP | 3 vòng | 120s (Solo) / 150s (≤ 4 đội) / 210s (≥ 5 đội) | 3 map (Medieval, Candy Land, Mesa), rương 4 tầng | Loại vòng hiện tại | Ẩn Nametag & HP; Bo 0m + Bo dọc |
| 3 | [Survival Games](../02-pvp/survival-games.md) | PvP | 1 trận | 360s (225s khi ≤ 4 đội; 12s Grace) | 4 quần xã + Airdrop | Loại khỏi trận | Ẩn Nametag & HP; Bo 0m |
| 4 | [Meltdown](../02-pvp/meltdown.md) | PvP | 3 vòng | 180s/vòng (130s khi ≤ 4 đội) | Lưới 3×3 phòng kín | Loại vòng hiện tại | Ẩn Nametag & HP; Night Vision; Bo 0m tâm |
| 5 | [Sands of Time](../03-team/sands-of-time.md) | Team | 1 trận | 120s gốc (150s Duo), trần 180s / tối đa 600s | Hầm ngục MCC 31 riêng từng đội | Loại khỏi trận | Ẩn Nametag & HP; Night Vision |
| 6 | [Grid Runners](../03-team/grid-runners.md) | Team | 6 phòng liên tiếp | 300s | Làn đua riêng từng đội | Tiếp tục ngay | Bình thường |
| 7 | [Ace Race](../04-movement/ace-race.md) | Movement | 3 Laps | 300s (+60s Grace) | **Clouds** (Custom, 12 CP) | Tiếp tục ngay | Visibility Boots (`TEAM_ONLY`); giữ Trident |
| 8 | [TGTTOSAWAF](../04-movement/tgttosawaf.md) | Movement | 6 chặng ngẫu nhiên | 90s/chặng (45s Double Time / 120s RLGL) | 9 map (6 cho xây / 3 cấm xây), 8 Modifiers & Karma | Tiếp tục ngay | Bình thường |
| 9 | [Hole in the Wall](../04-movement/hole-in-the-wall.md) | Movement | 3 vòng | 160s/vòng | 3 map (Classic, Beach, Medieval), 15 loại tường & 15 Traps | Loại vòng hiện tại | Visibility Boots (`TEAM_ONLY`); `Shift + Space` nhảy 1 block; Magenta Sike |
| 10 | [Parkour Tag](../04-movement/parkour-tag.md) | Movement | Tối đa 9 vòng | 10s (5s 1v1) + 60s/vòng | 10 sân rượt đuổi song song, luân phiên 1v1 chuẩn | Loại vòng hiện tại | Ẩn Nametag & HP; Reach 1.75; Runner 3 chiêu (Boost/Dash/Smoke) |
| 11 | [Parkour Warrior](../04-movement/parkour-warrior.md) | Movement | 15 chặng + 3 Bonus | 420s (+60s Grace) | Đường đua phân nhánh 3 tháp | Tiếp tục ngay | Visibility Boots (`TEAM_ONLY`) |
| 12 | [Rocket Spleef Rush](../04-movement/rocket-spleef-rush.md) | Movement | 3 vòng | 150s/vòng | 3 map (Classic, Journey, Temple) + đảo động | Loại vòng hiện tại | Ẩn Nametag & HP; Elytra Stamina & Final Rush; Bo 0m |
| 13 | [Dodgebolt](../05-finale/dodgebolt.md) | Finale | BO5 (hoặc BO1/3/7) | Thu sàn 30s/23s; không Shot Clock | **Dodgebolt** (Custom) | Loại vòng hiện tại | Ẩn Nametag & HP; ẩn vị trí mũi tên với địch |

---

## Xem thêm trong mục Tổng quan

- [10 Đội thi đấu & Vai trò](doi-thi-dau.md)
- [Decision Dome & Power-ups](decision-dome.md)
- [Hệ số xu, Luật công bằng & Reconnect](he-so-xu-va-luat-thi-dau.md)
- [Bản quyền & Ghi nhận nguồn](ban-quyen-va-ghi-nhan.md)
