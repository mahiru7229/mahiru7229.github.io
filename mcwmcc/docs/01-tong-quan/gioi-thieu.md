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
> Người chơi **Vanilla `26.4.1`** có thể tham gia đầy đủ mọi minigame qua BossBar, Scoreboard và ActionBar mặc định. Cài thêm Fabric Client Mod `mcc_hud` (phím bật/tắt nhanh `H`) sẽ mở khóa thêm Kill Feed, Kill Banner, Custom Bars, Timing Tower của Ace Race và banner đôi cánh ở Dodgebolt.

---

## Luồng một giải đấu tiêu chuẩn

Một giải đấu chuẩn gồm **8 minigame** được lựa chọn qua **Decision Dome**, kết thúc bằng trận **Dodgebolt** (Finale) giữa hai đội dẫn đầu và lễ trao giải:

```mermaid
flowchart TD
    Lobby["Tournament Lobby"] --> Dome["Decision Dome (30s)"]
    Dome --> Intro["Game Intro (6s)"]
    Intro --> Game["Minigame (1 đến 8)"]
    Game --> Results["Game Results (12s)"]
    Results -->|"Chưa đủ 8 game"| Dome
    Results -->|"Đủ 8 game"| Finale["Dodgebolt Finale"]
    Finale --> Ceremony["Ceremony (20s)"]
```

*(Admin có thể điều chỉnh số minigame mỗi giải từ 1 đến 13, bật/tắt từng game trong pool hoặc chuyển cách chọn game từ Decision Dome sang Random.)*

---

## Bảng tra cứu nhanh 13 minigame

| # | Minigame | Nhóm | Thể thức | Thời lượng | Bản đồ | Reconnect | Hiển thị đối thủ |
| :---: | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| 1 | [Battle Box](../02-pvp/battle-box.md) | PvP | 3–9 vòng | 10s chọn Kit + 60s/vòng | 3 theme arena | Loại vòng hiện tại | Ẩn Nametag & HP |
| 2 | [Sky Battle](../02-pvp/sky-battle.md) | PvP | 3 vòng | 210s/vòng | Cụm đảo nổi trên không | Loại vòng hiện tại | Ẩn Nametag & HP |
| 3 | [Survival Games](../02-pvp/survival-games.md) | PvP | 1 trận | 360s (30s Grace Period) | Battle Royale đa địa hình | Loại khỏi trận | Ẩn Nametag & HP |
| 4 | [Meltdown](../02-pvp/meltdown.md) | PvP | 3 vòng | 180s/vòng | Chuỗi phòng kho báu | Loại vòng hiện tại | Ẩn Nametag & HP |
| 5 | [Sands of Time](../03-team/sands-of-time.md) | Team | 1 trận | 120s gốc (tối đa 360s) | Hầm ngục 4 nhánh | Loại khỏi trận | Ẩn Nametag & HP |
| 6 | [Grid Runners](../03-team/grid-runners.md) | Team | 1 đường đua 6 phòng | 300s | Làn đua riêng từng đội | Tiếp tục ngay | Bình thường |
| 7 | [Ace Race](../04-movement/ace-race.md) | Movement | 3 Laps | 420s | **Clouds** (Custom) | Tiếp tục ngay | Visibility Boots |
| 8 | [TGTTOSAWAF](../04-movement/tgttosawaf.md) | Movement | 6 chặng | 120s/chặng | 6 bản đồ đa nhánh | Tiếp tục ngay | Bình thường |
| 9 | [Hole in the Wall](../04-movement/hole-in-the-wall.md) | Movement | 3 vòng | 160s/vòng | Sàn trên không 4 hướng | Loại vòng hiện tại | Visibility Boots |
| 10 | [Parkour Tag](../04-movement/parkour-tag.md) | Movement | Tối đa 9 vòng | 10s chọn + 60s/vòng | Đấu trường rượt đuổi | Loại vòng hiện tại | Ẩn Nametag & HP |
| 11 | [Parkour Warrior](../04-movement/parkour-warrior.md) | Movement | 15 chặng + 3 Bonus | 420s | Đường đua phân nhánh | Tiếp tục ngay | Visibility Boots |
| 12 | [Rocket Spleef Rush](../04-movement/rocket-spleef-rush.md) | Movement | 3 vòng | 150s/vòng | Đảo nổi tự sập | Loại vòng hiện tại | Ẩn Nametag & HP |
| 13 | [Dodgebolt](../05-finale/dodgebolt.md) | Finale | BO5 (hoặc BO1/3/7) | Không giới hạn (thu sàn sau 25s bế tắc) | **Dodgebolt** (Custom) | Loại vòng hiện tại | Ẩn Nametag & HP |

---

## Xem thêm trong mục Tổng quan

- [10 Đội thi đấu & Vai trò](doi-thi-dau.md)
- [Decision Dome & Power-ups](decision-dome.md)
- [Hệ số xu, Luật công bằng & Reconnect](he-so-xu-va-luat-thi-dau.md)
- [Bản quyền & Ghi nhận nguồn](ban-quyen-va-ghi-nhan.md)
