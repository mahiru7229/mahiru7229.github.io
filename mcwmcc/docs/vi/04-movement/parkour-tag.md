---
document_id: parkour_tag
title: Parkour Tag
category: Movement
group: movement
order: 4
status: active
last_updated: 2026-12-26
description: Rượt đuổi Multi-Cycle Round-Robin, luân phiên 1v1 chuẩn, Hunter Reach 1.75 & khóa đầu vòng 8s, 3 kỹ năng Runner (Boost/Dash/Smoke) và tính điểm.
---

# Parkour Tag

| Thông tin | Chi tiết |
| :--- | :--- |
| **Thể loại** | Rượt đuổi parkour đối kháng (**Multi-Cycle Round-Robin**) |
| **Số vòng** | Tự động theo số đội `T` (`2..10` đội), tối đa **`9` vòng** |
| **Thời lượng** | `10s` chọn Hunter (**`5s`** ở vòng thuần 1v1 không cần vote) + `60s` rượt đuổi + `6s` nghỉ (`Round Over`) mỗi vòng |
| **Bản đồ** | `10` sân rượt đuổi parkour nhiều tầng song song có bệ Slime bật cao |
| **Reconnect** | Loại trong vòng hiện tại (`ELIMINATE_CURRENT_ROUND`) |
| **Hiển thị địch** | Ẩn Nametag & HP đối thủ (riêng Hunter phát sáng vĩnh viễn) |

---

## Mục tiêu & luật chơi

Mỗi vòng hai đội đấu chéo nhau: **`1` Hunter** của đội A truy bắt các **Runners** của đội B (và ngược lại ở đấu trường song song). Đội bắt hết Runners đối thủ nhanh hơn (đo bằng mili-giây `ms`) nhận thưởng tốc độ. Nếu giải chạy ở chế độ **`singleArenaMode`**, đội Hunter nhận **`50%` `hunterFasterTeamBonus`** khi bắt sạch Runners dưới **`40s`**.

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

## Vai trò & kỹ năng Hunter / Runner

- **Đăng ký Hunter (`10s`, hoặc `5s` ở vòng thuần 1v1):** đội có **`>= 2` người** đến lượt săn nhận **`IRON_SWORD`** để đăng ký (chống spam `1s`). Ở chế độ **`1v1`**, hệ thống **không phát kiếm gây hiểu nhầm** và công bố rõ vai trò vòng tới ngay đầu pha chuẩn bị.
- **Xoay vòng ngẫu nhiên công bằng (`selectFairSingleArenaHunterTeam` & `selectFairRandomHunter`):**
  - **1v1 (`singleArenaMode`):** đã sửa lỗi double-flip với `RoundRobinScheduler`. Luân phiên chuẩn tuyệt đối **`A -> B -> A -> B -> A -> B`** (mỗi người đúng **`3/6` lượt Hunter**); vòng mở màn ưu tiên đội săn ít hơn trong lịch sử phiên, nếu hòa thì **random `50/50`**.
  - **Đội `>= 2` người:** nếu không vote thủ công, ưu tiên người săn ít nhất trong trận -> loại trừ Hunter vòng liền trước -> cân bằng lịch sử xuyên suốt các ván.
- **Trần lượt săn động:** tự động tính theo `ceil(matchesPerTeam / teamSize) + 1` (trần cấu hình tối đa `4` lần/người).
- **Hunter *(đã nerf tầm đánh & cooldown)*:** luôn mang hiệu ứng **phát sáng (`Glowing` vĩnh viễn)**; **không có `Speed I`**. Tầm đánh (**Reach**) siết còn **`1.75` block** (`Attribute.ENTITY_INTERACTION_RANGE`), kiểm tra khoảng cách AABB phía server (**`1.75 + 0.10 = 1.85` block**). Khóa đầu vòng **`8s`** (hiện hotbar cooldown overlay):
  - <img class="wiki-item-icon" src="./media/items/pkt_runner_vision.png" width="28" height="28" alt="pkt_runner_vision"> **`Runner Vision`** (`CLOCK`, `mcc:pkt_runner_vision` - hồi **`16s`**): làm toàn bộ Runners còn sống phát sáng trong **`2.5s`** (`50` ticks).
  - <img class="wiki-item-icon" src="./media/items/pkt_hunter_leap.png" width="28" height="28" alt="pkt_hunter_leap"> **`Hunter Leap`** (`FEATHER`, `mcc:pkt_hunter_leap` - hồi **`14s`**): phóng vọt lên cao theo hướng nhìn (lực **`0.80 / 1.02`**).
- **Runners *(đã buff Gói `1A` - `3` chiêu chủ động)*:** nhận **`Speed I` trong `4s`** đầu vòng để tạo khoảng cách an toàn; toàn bộ kỹ năng hiển thị **hotbar cooldown overlay**, Sidebar (`B | D | S`) và **`BottomAbilityStripRenderer`** trên Client HUD `v2.1.4`:
  - <img class="wiki-item-icon" src="./media/items/pkt_runner_boost.png" width="28" height="28" alt="pkt_runner_boost"> **`Tăng Tốc Runner`** (ô `0`, `SUGAR`, `mcc:pkt_runner_boost` - hồi **`16s`**, khóa đầu vòng `4s`): kích hoạt **`Speed II` trong `3.5s`** (`70` ticks).
  - <img class="wiki-item-icon" src="./media/items/pkt_runner_dash.png" width="28" height="28" alt="pkt_runner_dash"> **`Lướt Parkour`** (ô `1`, `WIND_CHARGE`, `mcc:pkt_runner_dash` - hồi **`14s`**, khóa đầu vòng `5s`): lướt nhanh theo hướng nhìn (**`0.85 / 0.58`**) để vượt khe/lên bục né Hunter (hủy projectile mặc định).
  - <img class="wiki-item-icon" src="./media/items/pkt_smoke_bomb.png" width="28" height="28" alt="pkt_smoke_bomb"> **`Bom Khói`** (ô `2`, `GRAY_DYE`, `mcc:pkt_smoke_bomb` - hồi **`24s`**, khóa đầu vòng `6s`): thả `3` đợt khói dày che khuất, **tàng hình + tạm gỡ giáp `2s`** (tự mặc lại an toàn nếu còn sống), đồng thời gây **`Slowness II` (`2.5s`) + `Blindness` (`1.5s`) + đẩy lùi nhẹ** lên Hunter trong bán kính **`5.0` block**.

---

## Hệ thống tính điểm (xu cơ bản)

- **Runners:** **`+2` xu** mỗi chu kỳ `10s` sống sót; **`+65` xu** nếu sống sót hết `60s` (chia tỷ lệ theo thời gian đã trụ nếu Hunter mất kết nối sớm).
- **Hunter:** **`+10` xu** cơ bản giảm dần xuống **`+6` xu** mỗi lần tag theo thời gian; **`+30` xu** giảm dần xuống **`+15` xu** khi bắt sạch đội đối thủ; **`+80` xu** cho đội bắt xong nhanh hơn (hòa chính xác `ms` thì chia đôi bonus).

---

## Lưu ý

- Hunter tự động chuyển sang `SPECTATOR` khi lượt rượt đuổi kết thúc; `Attribute.ENTITY_INTERACTION_RANGE` luôn được đặt lại về **`3.0`** bởi `PlayerStateResetter`.
- Bệ Slime bỏ qua người chơi đang ở chế độ `SPECTATOR`.
- Bản đồ cooldown kỹ năng (cả Hunter lẫn Runner) được làm sạch đầu mỗi vòng.
