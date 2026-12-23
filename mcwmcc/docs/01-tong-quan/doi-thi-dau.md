---
title: 10 Đội thi đấu & Vai trò
category: Tổng quan
group: overview
order: 2
description: Danh sách 10 đội thi đấu chính thức của The MCW '26 cùng mô tả ba vai trò Player, Spectator và Observer.
---

# 10 Đội thi đấu & Vai trò

Một giải đấu **The MCW '26: MC Championship** hỗ trợ tối đa **10 đội** (tối thiểu **2 đội** để bắt đầu). Quy mô mặc định là **4 Player/đội** và có thể điều chỉnh trong khoảng **1–4 Player/đội** tùy theo quy mô sự kiện.

---

## Danh sách 10 đội chính thức

Mỗi đội mang một màu sắc đồng phục riêng (Leather Armor, Wool, Concrete và Stained Glass) xuyên suốt toàn bộ 13 minigame.

| Đội | Màu sắc đại diện | Mã màu |
| :--- | :--- | :--- |
| <span class="team-swatch" data-swatch="#FF5555"></span> **Red Rabbits** | Đỏ | `#FF5555` |
| <span class="team-swatch" data-swatch="#FFAA00"></span> **Orange Ocelots** | Cam | `#FFAA00` |
| <span class="team-swatch" data-swatch="#FFFF55"></span> **Yellow Yaks** | Vàng | `#FFFF55` |
| <span class="team-swatch" data-swatch="#55FF55"></span> **Lime Llamas** | Xanh lá nhạt | `#55FF55` |
| <span class="team-swatch" data-swatch="#00AA00"></span> **Green Geckos** | Xanh lá đậm | `#00AA00` |
| <span class="team-swatch" data-swatch="#00AAAA"></span> **Cyan Coyotes** | Xanh lam ngọc | `#00AAAA` |
| <span class="team-swatch" data-swatch="#55FFFF"></span> **Aqua Axolotls** | Xanh biển sáng | `#55FFFF` |
| <span class="team-swatch" data-swatch="#5555FF"></span> **Blue Bats** | Xanh dương | `#5555FF` |
| <span class="team-swatch" data-swatch="#AA00AA"></span> **Purple Pandas** | Tím | `#AA00AA` |
| <span class="team-swatch" data-swatch="#FF55FF"></span> **Pink Parrots** | Hồng | `#FF55FF` |

---

## Vai trò trong giải đấu

| Vai trò | Quyền hạn & Trải nghiệm |
| :--- | :--- |
| **Player** | Thành viên chính thức của một trong 10 đội. Thi đấu, ghi xu cá nhân và xu đội, nhìn thấy nametag và HP của đồng đội ở các game có luật ẩn đối thủ. Tại Ace Race, Timing Tower hiển thị **Top 4**. |
| **Spectator** | Khán giả của các phòng chơi lẻ hoặc Player đã bị loại trong vòng/trận. Bật/tắt bằng lệnh `/mcc spectate` (tự động bị khóa khi Tournament Lobby đang mở). Có thể bay quan sát đấu trường mà không tác động tới trận đấu; trạng thái Spectator tự xóa khi thoát server. |
| **Observer** | Vai trò đạo diễn, quay phát và bình luận giải đấu (hỗ trợ **nhiều Observer cùng lúc** qua GUI giải đấu hoặc lệnh `/mcc observer add/remove/list`). Observer được miễn chia đội, miễn bỏ phiếu Decision Dome, giữ quyền bay tại Hub, tự dịch chuyển theo từng minigame và giữ trạng thái bền vững qua các lần mất kết nối. |

---

## Tiện ích dành riêng cho Observer

- **Menu Camera Observer (`Spyglass`):** Vật phẩm trên thanh hotbar cho phép lọc hiển thị tất cả các đội hoặc chỉ theo dõi riêng 1 đội bất kỳ.
- **Hiển thị đầy đủ trên HUD:** Observer luôn nhìn thấy nametag và thanh HP của mọi đội (kể cả trong 8 minigame có luật ẩn đối thủ), theo dõi **Top 10** tay đua tại Ace Race, xem đồng hồ cát riêng của từng đội tại Sands of Time và nhận biết chính xác người đang giữ mũi tên ở Dodgebolt.
- **Observer HUD đa tầng (`mcc_hud v2.0.1`):** Cung cấp 5 chế độ hiển thị (`OVERVIEW`, `TEAM_FOCUS`, `PLAYER_FOCUS`, `CASTER`, `COMPACT`) với phím tắt nhanh `H`, `M`, `O`, `[`, `]`, kèm telemetry trực tiếp (HP, giáp, Absorption, tọa độ `X/Y/Z`, ping, xu, trạng thái) và nhật ký sự kiện thời gian thực.

> [!TIP]
> Trong các minigame chia nhiều sân song song như Battle Box hoặc Parkour Tag, Observer có thể dùng **Menu Camera Observer** để chuyển góc nhìn theo đội và bám sát diễn biến từng cặp đấu.
