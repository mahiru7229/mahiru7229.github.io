---
document_id: survival_games
title: Survival Games
category: PvP
group: pvp
order: 3
status: active
last_updated: 2026-12-26
description: Luật Battle Royale PvP, Grace Period 12s, Airdrop mỗi 75s (chiếm giữ 4s), Global Border Standard và tính điểm.
---

# Survival Games

| Thông tin | Chi tiết |
| :--- | :--- |
| **Thể loại** | Battle Royale PvP quy mô lớn |
| **Số vòng** | `1` trận duy nhất |
| **Thời lượng** | `360s` (**`225s`** khi `<= 4` đội), gồm **`12s` Grace Period** đầu trận |
| **Bản đồ** | Bản đồ `4` quần xã địa hình có vật cản che chắn rải rác, `6` điểm rơi Airdrop |
| **Reconnect** | Loại cả trận (`ELIMINATE_MATCH`) |
| **Hiển thị địch** | Ẩn Nametag & HP đối thủ |

---

## Mục tiêu & luật chơi

Các đội tìm kiếm trang bị từ rương rải rác trên bản đồ để trở thành đội sống sót cuối cùng. Trong **`12s` đầu tiên (`Grace Period`)**, PvP và sát thương sàn dung nham (`HOT_FLOOR`) bị tắt hoàn toàn. Đội chiến thắng được xác định ưu tiên theo **thứ tự bị loại** (không trao đồng hạng `#1` khi hết giờ; phân hạng theo số người sống và tổng HP).

---

## Cơ chế đặc thù

- **Địa hình & rương trang bị:** `4` quần xã được bố trí các vật cản địa hình (cây, tường tàn tích, trụ đá, gò đất) không chắn bục xuất phát hay điểm Airdrop. Hệ thống loot gồm `Cornucopia` (trung tâm), `Outer` (vòng ngoài) và `Airdrop` - bổ sung đầy đủ cả **mũ giáp** vào danh sách rương thường.
- **Airdrop (`75s`/lần):** rương tiếp tế hạ xuống chạm mặt sàn **`Y = 65`**, tọa độ `X / Y / Z` hiển thị trực tiếp trên HUD. Để mở khóa và nhận thưởng, đội cần **chiếm giữ liên tục `4s`** tại vị trí hòm (tiến độ hiển thị trên HUD).
- **Vòng bo:** áp dụng **Global Border Standard** thu về **`0m`** (True Damage tăng theo `4` Phase, không giật animation).

---

## Hệ thống tính điểm (xu cơ bản)

- Sống sót mỗi khi có `1` người chơi khác bị loại: **`+3` xu**.
- Hạ gục đối thủ: **`+65` xu** / kill.
- Chiếm thành công Airdrop: **`+125` xu đội**.
- Thưởng đội cuối cùng sống sót: **`+100` xu**.
- Thưởng thứ hạng đội (bảng `10` đội, tự co giãn khi `< 10` đội): **`550 / 430 / 340 / 270 / 215 / 170 / 130 / 100 / 75 / 50` xu**.

---

## Lưu ý

- Người chơi **không được phép đặt hoặc phá block** trong suốt trận đấu.
- Toàn bộ tương tác mở rương và sử dụng vật phẩm bị khóa trước khi vòng bắt đầu.
- Độ đói (`Hunger`) và hồi máu tự nhiên được **bật**.
- Người chơi mất kết nối trong pha `COUNTDOWN` / `GAME_INTRO` bị đánh dấu loại ngay khỏi trận.
