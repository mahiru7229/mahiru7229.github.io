---
document_id: teams_and_roles
title: 10 Đội thi đấu, Vai trò & Replay
category: Tổng quan
group: overview
order: 2
status: active
last_updated: 2026-12-26
description: Danh sách 10 đội thi đấu chính thức, vai trò Player/Spectator/Observer, chế độ Ghost, Observer HUD và MCCReplay v1.0.0.
---

# 10 Đội thi đấu, Vai trò & Replay

**The MCW '26: MC Championship** hỗ trợ **`2` đến `10` đội** (`1-4` Player mỗi đội; mặc định `4`). Mỗi đội mang một màu sắc đồng phục riêng (Leather Armor, Wool, Concrete và Stained Glass) xuyên suốt toàn bộ 13 minigame.

---

## Danh sách 10 đội chính thức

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

## Spectator & Observer

### Chế độ Ghost

Thay vì đẩy thẳng vào `SPECTATOR` vanilla, cả **Spectator** lẫn **Observer** đều dùng **chế độ Ghost** (`Adventure` có thể bay, tàng hình) kèm **La bàn teleport**:

- **Chuột trái:** Chọn người chơi hoặc đội để dịch chuyển.
- **Tiện ích thêm cho Observer:** `Shift + chuột phải` xem túi đồ; `chuột phải` bám góc nhìn **POV**.

### Quyền hạn từng vai trò

| Vai trò | Quyền hạn & Hành vi |
| :--- | :--- |
| **Player** | Thành viên chính thức của một trong 10 đội; ghi xu cá nhân và xu đội; chỉ thấy nametag và thanh HP của đồng đội ở `8` game có luật ẩn đối thủ. Tại Ace Race, Timing Tower hiển thị **Top `4`**. |
| **Spectator** | Bật/tắt bằng `/mcc spectate [on|off|tp <tên>]`, dùng để xem các phòng chơi lẻ. **Không có chế độ xuyên tường (Noclip)** và **không được tự do bay trong pha chuẩn bị `3-2-1`**. Tự động bị khóa khi **Tournament Lobby** đang mở. Bị xóa khi thoát server. |
| **Observer** | Vai trò đạo diễn / quay phát giải đấu, hỗ trợ **nhiều Observer cùng lúc**. Admin/chủ giải cấp hoặc gỡ quyền qua **GUI Quản Lý Tournament -> ô `SPYGLASS`** (chuột trái mở danh sách chọn nhiều người, chuột phải bật/tắt bản thân) hoặc `/mcc observer add <tên>`, `/mcc observer remove <tên>`, `/mcc observer list` (hỗ trợ gỡ cả người đang offline). Lưu bền vững qua các lần mất kết nối. |

### Quyền riêng của Observer

- Là vai trò **duy nhất có Noclip** (xuyên tường, bật/tắt bằng `/mcc cam`).
- Là vai trò **duy nhất được bay tự do trong pha chuẩn bị `3-2-1`**.
- Miễn chia đội, miễn bỏ phiếu Decision Dome, giữ quyền bay tại Hub, tự động dịch chuyển theo từng game và nhận vật phẩm **`Menu Camera Observer`** (`SPYGLASS`) ở thanh hotbar để lọc hiện tất cả hoặc riêng `1` đội.
- Xem toàn bộ dữ liệu trên HUD: nametag & HP mọi đội, Top `10` tay đua tại Ace Race, đồng hồ cát riêng từng đội tại Sands of Time, vị trí giữ mũi tên tại Dodgebolt.
- Với Client Mod **`mcc_hud v2.1.4`**, có thêm **Observer HUD đa tầng** (`OVERVIEW`, `TEAM_FOCUS`, `PLAYER_FOCUS`, `CASTER`, `COMPACT`) với phím `H`, `M`, `O`, `[`, `K` kèm telemetry trực tiếp (`HP`, giáp, hấp thụ, tọa độ `X/Y/Z`, ping, xu, trạng thái) - đã gỡ bỏ tab `EVENTS` góc trên phải.

---

## Hệ thống Replay (`MCCReplay v1.0.0`)

- Hỗ trợ quay định dạng `.mccreplay` **Hybrid**:
  - **Tournament:** Tự động quay toàn bộ từ Lobby, Decision Dome đến từng minigame (không tính Observer).
  - **Trận thường:** Tự động lưu theo người chơi.
- **Phát lại:** NPC `Mannequin` giữ nguyên skin (tương thích `SkinsRestorer`), đồng bộ tên, màu đội, viền phát sáng, âm thanh, BossBar, ActionBar, chat và **phát lại như Observer đang xem trực tiếp**.
