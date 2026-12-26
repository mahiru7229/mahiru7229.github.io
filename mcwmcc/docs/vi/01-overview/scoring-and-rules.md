---
document_id: scoring_and_rules
title: Hệ số xu, Quy tắc chung & Reconnect
category: Tổng quan
group: overview
order: 4
status: active
last_updated: 2026-12-26
description: Bảng hệ số xu, Global Border Standard, quy tắc công bằng, Vật phẩm tùy chỉnh và chính sách Reconnect.
---

# Hệ số xu, Quy tắc chung & Reconnect

Toàn bộ các trang minigame trong Wiki đều ghi **xu cơ bản** (trước khi nhân hệ số). Cuối mỗi ván đấu trong giải, xu đội kiếm được nhân với **Coin Multiplier** tương ứng.

---

## Hệ số xu & vòng chọn game

- Một giải đấu tiêu chuẩn gồm **`8` minigame** (Admin có thể cấu hình từ `1` đến tối đa số game đang bật trong pool, tối đa `12` game chọn qua Decision Dome + chung kết Dodgebolt).
- Hai chế độ hệ số xu:
  - **Progressive (Mặc định):** xu đội kiếm được nhân tăng dần theo tiến độ giải đấu.
  - **Flat:** mọi ván đấu cố định hệ số **`1.0x`**.

| Ván đấu | Game 1 | Game 2 | Game 3 | Game 4 | Game 5 | Game 6 | Game 7 | Game 8 |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **Hệ số xu (Progressive)** | `1.0x` | `1.5x` | `1.5x` | `2.0x` | `2.0x` | `2.5x` | `2.5x` | `3.0x` |

- **Chuyển vòng & chuyển game:** Toàn bộ Title hiển thị trên một dòng chính duy nhất không kèm phụ đề, kể cả thông báo chọn game, thắng vòng **Dodgebolt** và lễ đăng quang. Sau mỗi vòng hoặc trận đấu kết thúc, hệ thống giữ pha **`6s` Round Over**. Sau khi xác định minigame tiếp theo, màn hình, BossBar và Client Mod đếm ngược **`3s`** trước khi dịch chuyển người chơi vào sân.

---

## Chuẩn vòng bo toàn giải (Global Border Standard)

Áp dụng thống nhất trên **`4` game**: **Sky Battle**, **Survival Games**, **Meltdown (Phòng Trung Tâm)** và **Rocket Spleef Rush**.

- **Co hẹp tới `0m`:** bán kính bo thu dần tuyến tính và đạt đúng **`0.0m`** tại mốc **`92%`** thời lượng ván đấu.
- **Sát thương theo giai đoạn (True Damage, bỏ qua giáp):**

| Giai đoạn | Mốc thời gian / Bán kính | Sát thương |
| :--- | :--- | :---: |
| **Phase 1** | `0%-35%` thời lượng | `1.2 HP/s` |
| **Phase 2** | `35%-65%` thời lượng | `2.2 HP/s` |
| **Phase 3** | `65%-92%` thời lượng | `3.5 HP/s` |
| **Endgame 0m** | `>= 92%` thời lượng hoặc bán kính `<= 0.5m` | `5.0 HP/s` |

- **Sát thương không giật hình (No-Flinch):** sát thương bo trừ trực tiếp vào Absorption trước rồi đến Health, không gây rung giật màn hình và không làm ngắt đòn đánh PvP. Người chơi vẫn nghe âm thanh nhận sát thương; `mcc_hud` hiển thị **`OUTSIDE BORDER!`** trên Top Banner cùng viền màn hình cảnh báo.

---

## Quy tắc công bằng & bảo vệ trận đấu

- **Khóa thao tác trước giờ bắt đầu:** trong suốt pha giới thiệu và đếm ngược trước trận, người chơi bị khóa di chuyển ngang/nhảy (vẫn xoay camera được) và bị chặn mở rương, đặt/phá block hay sử dụng vật phẩm.
- **Phân bổ spawn đối xứng:** khi số đội ít hơn sức chứa bản đồ, vị trí xuất phát được phân bổ giãn đều và đối xứng nhau.
- **Ẩn Nametag & HP đối thủ:** áp dụng tại **`8` game**: Battle Box, Sky Battle, Survival Games, Meltdown, Sands of Time, Parkour Tag, Rocket Spleef Rush và Dodgebolt. Người chơi chỉ thấy nametag và thanh HP của đồng đội; **Observer** thấy đầy đủ tất cả các đội.
- **Visibility Boots:** cấp tại **`3` game**: Ace Race, Hole in the Wall và Parkour Warrior, mặc định ở chế độ **Chỉ đồng đội**. Nhấn chuột phải để xoay vòng **Chỉ đồng đội -> Ẩn tất cả -> Hiện tất cả**.
- **Night Vision cố định:** cấp hiệu ứng Night Vision vô hạn (không hạt) xuyên suốt trận đấu cho người chơi và khán giả tại **Meltdown** và **Sands of Time**; tự động gỡ bỏ khi kết thúc trận.
- **Vô hiệu hóa rơi vật phẩm & XP từ quái vật:** quái vật và động vật trên toàn server MCC không rơi vật phẩm hay kinh nghiệm (XP).
- **Khóa độ đói & thao tác túi đồ:** thanh đói chỉ tiêu hao trong Sky Battle, Survival Games và Sands of Time; các game còn lại khóa độ đói ở mức tối đa và khóa tháo/chỉnh ô giáp. Trong Hub, Lobby, Decision Dome, Results và Ceremony, người chơi thường không thể dùng xô nước/dung nham hay phá/đặt block.

---

## Chính sách Reconnect

| Chính sách | Hành vi khi mất kết nối và quay lại | Minigame áp dụng |
| :--- | :--- | :--- |
| **Tiếp tục thi đấu** | Giữ nguyên tiến độ (vòng đua, checkpoint, phòng hiện tại) và tiếp tục ngay khi vào lại. | Ace Race, Grid Runners, TGTTOSAWAF, Parkour Warrior |
| **Loại khỏi vòng hiện tại** | Bị loại khỏi vòng đang diễn ra (kể cả khi thoát trong pha đếm ngược đầu vòng) và ở chế độ khán giả chờ vòng tiếp theo. | Battle Box, Sky Battle, Meltdown, Hole in the Wall, Parkour Tag, Rocket Spleef Rush, Dodgebolt |
| **Loại khỏi cả trận** | Bị đánh dấu đã loại trong phần còn lại của trận đấu. | Survival Games, Sands of Time |

---

## Vật phẩm tùy chỉnh & Resource Pack

Resource Pack của server cung cấp hiệu ứng âm thanh, icon vật phẩm tùy chỉnh và hình ảnh các khối xu cho cả người chơi **Vanilla `26.4.1`** lẫn **`mcc_hud v2.1.4`**. Nếu từ chối tải pack, vật phẩm hiển thị bằng icon Vanilla mặc định.

![Texture vật phẩm tùy chỉnh nhóm PvP: Battle Box, Sky Battle và Meltdown](./media/sheet_items_pvp_vi.png)

![Texture vật phẩm tùy chỉnh nhóm Movement: Parkour Tag, Ace Race, Parkour Warrior, TGTTOSAWAF, Hole in the Wall và Rocket Spleef Rush](./media/sheet_items_movement_vi.png)

![Texture vật phẩm nhóm Team, Decision Dome và Finale: Chìa khóa & Túi Xu Sands of Time, Power-up Decision Dome và Vương miện Vô địch](./media/sheet_items_team_dome_vi.png)

![Texture block thế giới và khi đặt xuống: Meltdown Heater và 3 khối vàng MCC](./media/sheet_world_blocks_vi.png)
