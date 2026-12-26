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
| **Thời lượng** | `150s`/vòng + `6s` Round Over + `5s` đếm ngược |
| **Bản đồ** | Xoay vòng ngẫu nhiên **`3` bản đồ** (**Classic**, **Journey**, **Temple**), mỗi bản đồ có `10` đảo xuất phát đối xứng, `1` đảo trung tâm trung lập và các đảo mới sinh thêm rồi sụp dần |
| **Reconnect** | Loại khỏi vòng hiện tại |
| **Hiển thị địch** | Ẩn Nametag & HP đối thủ |

---

## Mục tiêu & luật chơi

Dùng **Elytra (có Stamina)**, **Rocket Launcher** và **Updraft** để phá block dưới chân đối thủ khi các hòn đảo sập dần từ ngoài vào trong. Đồng thời áp dụng **Global Border Standard** thu về **`0m`** và trần bay cứng cao **`32` block trên tâm đấu trường**.

---

## Bản đồ xoay vòng & đảo động

- **Classic:** Đảo trung tâm + `4` bệ trung tầng cao + `10` đảo vành. Mỗi `20s` sinh thêm `1` đảo tầng cao (cảnh báo cam `+22s`, đỏ `+26s`, sụp `+29s`); block rìa ngoài sụp mỗi `12s`.
- **Journey:** Đảo trung tâm + `10` đảo phóng. Mỗi `16s` sinh thêm `2` đảo mới xoay góc theo đợt (cảnh báo cam `+18s`, đỏ `+22s`, sụp `+25s`); block rìa ngoài sụp mỗi `10s`.
- **Temple:** Đảo đền trung tâm có `4` trụ đá và vòm dầm, `4` tàn tích vách đá trung tầng và `10` đảo ngoài. Mỗi `24s` sinh thêm `1` đảo phế tích có cột đá chắn đạn (cảnh báo cam `+24s`, đỏ `+28s`, sụp `+31s`); block rìa ngoài sụp mỗi `12s`.
- Ngừng sinh đảo mới khi vòng bo thu xuống dưới `9m` hoặc thời gian còn dưới `18s`.

---

## Trang bị & cơ chế đặc thù

- **Mũ da màu đội** + **Elytra không hỏng**.
- **Elytra Stamina** (hiển thị trên thanh XP):
  - Bay lượn tiêu hao từ `100%` về `0%` trong khoảng **`13s`**; đáp xuống bề mặt rắn hồi đầy trong khoảng **`2.5s`**.
  - Trúng tên lửa của đối thủ khóa hồi Stamina trong **`2s`**.
  - Khi Stamina cạn về `0%` lúc đang lượn, Elytra tự gập **`1.5s`** (chạm đất hoặc dùng **Updraft** để hủy trạng thái Stall và hồi ngay `+25%` Stamina theo trần hiện tại).
  - Trần Stamina tối đa giảm dần theo tiến độ vòng: **`100%`** (`0-45%`) -> **`85%`** (`45-78%`) -> **`70%`** (`78-100%`).
- <img class="wiki-item-icon" src="./media/items/rsr_rocket_launcher.png" width="32" height="32" alt="rsr_rocket_launcher"> **Rocket Launcher:** Hồi chiêu **`0.95s`**, bắn tên lửa không trọng lực kèm vệt pháo hoa/lửa/khói, nổ phá block bán kính `2.2` và đẩy lùi bán kính `4.4m` (hỗ trợ **Rocket Jumping**; tắt friendly fire giữa đồng đội). Trúng trực diện hoặc trong khoảng **`1.8m`** tăng **`+25%`** lực hất ngang kèm âm thanh xác nhận và hiệu ứng hạt.
- <img class="wiki-item-icon" src="./media/items/rsr_updraft.png" width="28" height="28" alt="rsr_updraft"> <img class="wiki-item-icon" src="./media/items/rsr_updraft_empty.png" width="28" height="28" alt="rsr_updraft_empty"> **Updraft & Final Rush:**
  - Khởi đầu **`2` lượt sạc**, tự hồi **`1` lượt mỗi `10s`** kể cả khi ở trên không, và **hồi ngay `+1` lượt khi hạ gục đối thủ** (chỉ cộng nếu người hạ gục còn sống).
  - **Final Rush (`30s` cuối vòng):** Trần giảm còn **`1` lượt**, ngừng hồi tự động theo thời gian (vẫn nhận `+1` khi hạ gục, tối đa `1`).
- **Kill Credit:** Cửa sổ ghi nhận kéo dài **`15s`**. Nếu người bắn rơi trước nạn nhân, người bắn vẫn nhận đủ xu hạ gục.
- **Trần bay cứng:** Vượt quá `32` block trên tâm đấu trường sẽ hiện cảnh báo độ cao và ngăn giữ độ cao vô hạn.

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

- Khi vòng kết thúc (hết `150s` hoặc chỉ còn `1` đội sống gồm nhiều đồng đội), các người chơi còn sống được **xếp hạng theo độ cao giảm dần**; người chơi chênh nhau không quá **`0.15` block** chia đều trung bình các bậc Top Bonus đang chiếm giữ.

---

## Lưu ý

- Khi giải có từ `2` đội trở lên, vòng kết thúc ngay khi chỉ còn tối đa `1` đội có thành viên sống sót.
- Tên lửa không phá block hay đẩy lùi ngoài lúc đang thi đấu.
- Đảo trung tâm là khu vực trung lập, không xếp đội nào xuất phát tại đó.
- Người chơi mất kết nối trong pha giới thiệu hoặc đếm ngược bị loại ngay khỏi vòng.
