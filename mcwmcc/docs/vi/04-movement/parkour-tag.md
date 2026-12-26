---
document_id: parkour_tag
title: Parkour Tag
category: Movement
group: movement
order: 4
status: active
last_updated: 2026-12-26
description: Rượt đuổi Multi-Cycle Round-Robin, luân phiên 1v1 chuẩn, Hunter Reach 1.75 & khóa đầu vòng 8s, 3 kỹ năng Runner (Boost, Dash, Smoke) và tính điểm.
---

# Parkour Tag

| Thông tin | Chi tiết |
| :--- | :--- |
| **Thể loại** | Rượt đuổi parkour đối kháng (Multi-Cycle Round-Robin) |
| **Số vòng** | Tự động theo số đội `T` (`2-10` đội), tối đa **`9` vòng** |
| **Thời lượng** | `10s` chọn Hunter (**`5s`** ở 1v1) + `60s` rượt đuổi + `6s` Round Over mỗi vòng |
| **Bản đồ** | `10` sân rượt đuổi parkour nhiều tầng song song có bệ Slime bật cao |
| **Reconnect** | Loại khỏi vòng hiện tại |
| **Hiển thị địch** | Ẩn Nametag & HP đối thủ (riêng Hunter phát sáng vĩnh viễn) |

---

## Mục tiêu & luật chơi

Mỗi vòng hai đội đấu chéo nhau: **`1` Hunter** của đội A truy bắt các **Runners** của đội B (và ngược lại ở đấu trường song song). Đội bắt hết Runners đối thủ nhanh hơn (đo bằng mili-giây) nhận thưởng tốc độ. Ở chế độ một sân đấu (single arena), đội Hunter nhận **`50%`** mức thưởng tốc độ khi bắt sạch Runners dưới **`40s`**.

---

## Lịch Multi-Cycle Round-Robin

Công thức tổng quát: `roundsPerCycle = (T % 2 == 0) ? (T - 1) : T`, `cycles = max(1, ceil(6.0 / (T - 1)))` (giới hạn tổng số vòng `<= 9`):

| Số đội `T` | Số chu kỳ | Tổng số vòng | Trận / đội | Bye |
| :---: | :---: | :---: | :---: | :---: |
| **`2` đội** | `6` | `6` | `6` | `0` |
| **`3` đội** | `3` | `9` | `6` | `3` |
| **`4` đội** | `2` | `6` | `6` | `0` |
| **`10` đội** | `1` | `9` | `9` | `0` |

---

## Vai trò & kỹ năng

- **Đăng ký Hunter (`10s`, hoặc `5s` ở 1v1):** Với đội từ `2` người trở lên, người chơi nhận Iron Sword để đăng ký làm Hunter. Ở chế độ **1v1**, vai trò vòng tới được công bố thẳng đầu pha chuẩn bị và không phát kiếm bầu chọn.
- **Luân phiên công bằng:**
  - **1v1:** Luân phiên đều **`A -> B -> A -> B -> A -> B`** (mỗi người đúng `3/6` lượt Hunter); vòng mở màn ưu tiên người săn ít hơn trong lịch sử phiên, nếu hòa thì ngẫu nhiên **`50/50`**.
  - **Đội `2+` người:** Nếu không vote thủ công, ưu tiên người săn ít nhất trong trận, tránh lặp lại Hunter vòng liền trước và cân bằng lịch sử dài hạn.
- **Trần lượt săn động:** `ceil(matchesPerTeam / teamSize) + 1` (tối đa `4` lượt mỗi người).
- **Hunter:** Luôn **phát sáng**; không có Speed I. Tầm đánh (**Reach**) là **`1.75` block** (sai số trễ mạng tối đa `1.85`), khóa đầu vòng **`8s`** hiển thị trên hotbar:
  - <img class="wiki-item-icon" src="./media/items/pkt_runner_vision.png" width="28" height="28" alt="pkt_runner_vision"> **Runner Vision** (hồi **`16s`**): Làm toàn bộ Runners còn sống phát sáng trong **`2.5s`**.
  - <img class="wiki-item-icon" src="./media/items/pkt_hunter_leap.png" width="28" height="28" alt="pkt_hunter_leap"> **Hunter Leap** (hồi **`14s`**): Phóng vọt lên theo hướng nhìn (lực `0.80 / 1.02`).
- **Runners (`3` kỹ năng chủ động):** Khởi đầu với **Speed I trong `4s`** để tạo khoảng cách. Thời gian hồi hiển thị trên hotbar, Sidebar (`B | D | S`) và thanh kỹ năng Client HUD:
  - <img class="wiki-item-icon" src="./media/items/pkt_runner_boost.png" width="28" height="28" alt="pkt_runner_boost"> **Runner Boost** (ô `0`, hồi **`16s`**, khóa đầu vòng `4s`): Kích hoạt **Speed II trong `3.5s`**.
  - <img class="wiki-item-icon" src="./media/items/pkt_runner_dash.png" width="28" height="28" alt="pkt_runner_dash"> **Parkour Dash** (ô `1`, hồi **`14s`**, khóa đầu vòng `5s`): Lướt nhanh theo hướng nhìn (`0.85 / 0.58`) để vượt khe hoặc lên bục né Hunter.
  - <img class="wiki-item-icon" src="./media/items/pkt_smoke_bomb.png" width="28" height="28" alt="pkt_smoke_bomb"> **Smoke Bomb** (ô `2`, hồi **`24s`**, khóa đầu vòng `6s`): Thả `3` đợt khói dày, **tàng hình trong `2s`** (tạm ẩn giáp an toàn khi đang tác dụng), đồng thời gây **Slowness II (`2.5s`) + Blindness (`1.5s`) + đẩy lùi nhẹ** lên Hunter trong bán kính **`5.0` block**.

---

## Hệ thống tính điểm (xu cơ bản)

- **Runners:** **`+2` xu** mỗi chu kỳ `10s` sống sót; **`+65` xu** nếu sống sót hết `60s` (tính theo tỷ lệ thời gian nếu Hunter mất kết nối sớm).
- **Hunter:** **`+10` xu** giảm dần xuống **`+6` xu** mỗi lần tag theo thời gian; **`+30` xu** giảm dần xuống **`+15` xu** khi bắt sạch đội đối thủ; **`+80` xu** cho đội bắt nhanh hơn (hòa chính xác mili-giây thì chia đôi thưởng).

---

## Lưu ý

- Hunter tự chuyển sang Spectator khi lượt rượt đuổi kết thúc và tầm đánh luôn đặt lại về mức bình thường (`3.0` block).
- Bệ Slime bỏ qua người chơi đang ở chế độ Spectator.
- Thời gian hồi chiêu của Hunter và Runner được làm mới đầu mỗi vòng.
