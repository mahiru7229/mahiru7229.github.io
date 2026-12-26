---
document_id: rocket_spleef_rush
title: Rocket Spleef Rush
category: Movement
group: movement
order: 6
status: active
last_updated: 2026-12-26
description: 3 bản đồ đảo động (Classic, Journey, Temple), Elytra Stamina, Rocket Launcher 0.95s (+25% Direct Hit), Final Rush 30s và tie-break độ cao.
---

# Rocket Spleef Rush

| Thông tin | Chi tiết |
| :--- | :--- |
| **Thể loại** | Không chiến Elytra & phá đảo trên không |
| **Số vòng** | `3` vòng |
| **Thời lượng** | `150s`/vòng + `6s` nghỉ giữa vòng (`Round Over`) + `5s` đếm ngược |
| **Bản đồ** | Xoay vòng ngẫu nhiên **`3` bản đồ chuẩn MCC** (`Classic`, `Journey`, `Temple`), mỗi bản đồ có `10` đảo xuất phát đối xứng + đảo trung tâm và cơ chế **đảo mới sinh thêm & sụp đổ dần** |
| **Reconnect** | Loại trong vòng hiện tại (`ELIMINATE_CURRENT_ROUND`) |
| **Hiển thị địch** | Ẩn Nametag & HP đối thủ |

---

## Mục tiêu & luật chơi

Người chơi sử dụng **Elytra (có Stamina)**, **Rocket Launcher** và **Updraft** để phá block dưới chân đối thủ và trụ lại trên không khi các hòn đảo sập dần từ ngoài vào trong. Đồng thời áp dụng **Global Border Standard** thu về **`0m`** và trần bay cứng tại **`centerY + 32`**.

---

## Bản đồ xoay vòng & đảo động (`schema v23`)

- **Classic:** Đảo trung tâm + `4` bệ trung tầng cao + `10` đảo vành. Mỗi `20s` sinh thêm `1` đảo mới ở tầng cao (cảnh báo cam `+22s`, đỏ `+26s`, sụp `+29s`); block rìa ngoài sụp mỗi `12s`.
- **Journey:** Đảo trung tâm + `10` đảo phóng. Mỗi `16s` sinh thêm `2` đảo mới xoay góc theo đợt (cảnh báo cam `+18s`, đỏ `+22s`, sụp `+25s`); block rìa ngoài sụp mỗi `10s`.
- **Temple:** Đảo đền trung tâm có `4` trụ đá + vòm dầm, `4` tàn tích vách đá trung tầng và `10` đảo ngoài. Mỗi `24s` sinh thêm `1` đảo phế tích có cột đá chắn đạn (cảnh báo cam `+24s`, đỏ `+28s`, sụp `+31s`); block rìa ngoài sụp mỗi `12s`.
- Khi vòng bo thu nhỏ dưới `9m` hoặc thời gian còn dưới `18s`, hệ thống ngừng sinh đảo mới.

---

## Trang bị & cơ chế đặc thù

- **Mũ da màu đội** + **Elytra không bao giờ vỡ** (tự động đồng bộ lại nếu thiếu).
- **Elytra Stamina** (hiển thị trên thanh XP):
  - Bay lượn tiêu hao ~`13s` để cạn từ `100%`; đáp xuống bề mặt rắn hồi đầy trong ~`2.5s`.
  - Trúng đạn tên lửa của đối thủ khóa hồi Stamina trong **`2s`**.
  - Khi Stamina cạn về `0%` lúc đang lượn, Elytra tự gập **`1.5s`** (chạm đất hoặc dùng **Updraft** để hủy trạng thái Stall và hồi ngay `+25%` Stamina theo trần hiện tại).
  - Trần Stamina tối đa giảm dần theo tiến độ vòng: **`100%`** (`0-45%`) -> **`85%`** (`45-78%`) -> **`70%`** (`78-100%`).
- <img class="wiki-item-icon" src="./media/items/rsr_rocket_launcher.png" width="36" height="36" alt="rsr_rocket_launcher"> **Rocket Launcher (Model 3D `mcc:rsr_rocket_launcher`):** hồi chiêu **`0.95s`**, bắn tên lửa không trọng lực kèm vệt hạt pháo hoa/lửa/khói, nổ phá block bán kính `2.2` và đẩy lùi bán kính `4.4m` (hỗ trợ **Rocket Jumping**; tắt friendly fire giữa đồng đội). Trúng trực diện hoặc trong khoảng **`1.8m`** (`Direct Hit`) tăng **`+25%`** lực hất ngang kèm âm thanh xác nhận và hiệu ứng hạt.
- <img class="wiki-item-icon" src="./media/items/rsr_updraft.png" width="28" height="28" alt="rsr_updraft"> <img class="wiki-item-icon" src="./media/items/rsr_updraft_empty.png" width="28" height="28" alt="rsr_updraft_empty"> **Updraft (`mcc:rsr_updraft` / hết sạc `mcc:rsr_updraft_empty`) & Final Rush:**
  - Khởi đầu **`2` lượt sạc**, tự động hồi **`1` lượt mỗi `10s`** kể cả khi đang ở trên không, và **hồi ngay `+1` lượt khi hạ gục đối thủ** (chỉ cộng nếu người hạ gục còn sống).
  - **`Final Rush` (`30s` cuối vòng):** giới hạn tối đa còn **`1` lượt**, ngừng hồi tự động theo thời gian (vẫn nhận `+1` khi hạ gục, tối đa `1`).
- **Kill Credit:** cửa sổ ghi nhận kéo dài **`15s`**. Nếu người bắn rơi trước nạn nhân, người bắn vẫn nhận đầy đủ xu hạ gục.
- **Trần bay cứng:** vượt quá `centerY + 32` kích hoạt cảnh báo `⚠ CAO!` và ngăn giữ độ cao vô hạn.

---

## Hệ thống tính điểm (Scale-Aware) & tie-break độ cao

- Sống sót mỗi khi có `1` người khác rơi: `max(3, round(72 / (N - 1)))` xu (`2x2`: `+24`, `3x2`: `+14`, `4x3`: `+7`, `10x4`: `+3`).
- Hạ gục đối thủ: **`+20` xu** / kill.
- **Top Bonus cuối vòng** (theo tổng người chơi `N`):

| Quy mô `N` | Phân bổ Top Bonus |
| :--- | :--- |
| `N <= 5` | `75 / 35` |
| `N = 6..8` | `75 / 45 / 25` |
| `N = 9..16` | `75 / 55 / 40 / 25 / 15` |
| `N >= 17` | `65 / 50 / 40 / 30 / 25 / 20 / 15 / 10 / 8 / 5` |

- Khi vòng kết thúc (hết `150s` hoặc chỉ còn `1` đội sống gồm nhiều đồng đội), các người chơi còn sống được **xếp hạng theo độ cao `Y` giảm dần**; các người chơi chênh lệch độ cao **`<= 0.15` block** chia đều trung bình các bậc Top Bonus đang chiếm giữ.

---

## Lưu ý

- Khi giải đấu có từ `2` đội trở lên, vòng kết thúc ngay khi chỉ còn tối đa `1` đội có thành viên còn sống.
- Tên lửa không kích hoạt phá block hay đẩy khi không ở pha `PLAYING`.
- Đảo trung tâm là khu vực trung lập, không xếp đội nào xuất phát tại đó.
- Người chơi mất kết nối trong `COUNTDOWN` / `GAME_INTRO` bị loại ngay khỏi vòng.
- Cần chạy `/mcc arena generate rocket_spleef_rush` (hoặc để server tự tái tạo khi nạp `schema v23`) để cập nhật đầy đủ `3` bản đồ.
