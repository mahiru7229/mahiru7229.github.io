---
title: Parkour Tag
category: Movement
group: movement
order: 4
description: Luật rượt đuổi Hunter vs Runners, lịch Multi-Cycle Round-Robin, tầm đánh Reach 1.75 block, bộ 3 kỹ năng Runner (Boost/Dash/Smoke), luân phiên 1v1 chuẩn và bảng tính điểm Parkour Tag.
---

# Parkour Tag

Minigame rượt đuổi parkour đối kháng theo thể thức vòng tròn nhiều chu kỳ (**Multi-Cycle Round-Robin**), nơi **1 Hunter** của mỗi đội truy bắt các **Runners** đối phương trên hai đấu trường song song trong **60s**.

| Thông số | Chi tiết |
| :--- | :--- |
| **Thể loại** | Rượt đuổi parkour đối kháng |
| **Thể thức** | Tự động theo số đội (tối đa **9 vòng**) |
| **Thời lượng** | 10s chọn Hunter (**5s** ở vòng thuần 1v1 không cần vote), 60s rượt đuổi và 6s nghỉ (Round Over) mỗi vòng |
| **Bản đồ** | **10 sân rượt đuổi parkour nhiều tầng song song** có bệ **Slime** bật cao |
| **Hiển thị đối thủ** | Ẩn Nametag & HP đối thủ (**Hunter** phát sáng **Glowing** vĩnh viễn) |
| **Khi mất kết nối** | Loại vòng hiện tại |

---

## Mục tiêu & Diễn biến vòng đấu

Mỗi lượt, hai đội đấu chéo nhau đồng thời ở hai sân đấu: **Hunter** của đội A săn các **Runners** của đội B, trong khi **Hunter** của đội B săn các **Runners** của đội A.

- Đội nào có **Runners** trụ hết **60s** nhận thưởng sống sót lớn.
- Đội có **Hunter** bắt sạch toàn bộ **Runners** nhanh hơn đội đối thủ (đo chính xác tới mili-giây `ms`) giành thưởng tốc độ của cặp đấu. Hòa chính xác `ms` sẽ chia đôi thưởng tốc độ. *(Trong chế độ chỉ có 1 đấu trường đơn lẻ, Hunter nhận **50%** thưởng tốc độ nếu bắt sạch Runners dưới **40s**.)*

### Lịch Multi-Cycle Round-Robin

| Số đội | Số chu kỳ | Tổng số vòng | Trận / đội | Bye |
| :---: | :---: | :---: | :---: | :---: |
| 2 đội | 6 | 6 | 6 | 0 |
| 3 đội | 3 | 9 | 6 | 3 |
| 4 đội | 2 | 6 | 6 | 0 |
| 10 đội | 1 | 9 | 9 | 0 |

---

## Vai trò & Kỹ năng Hunter / Runner

- **Đăng ký Hunter (10s, hoặc 5s ở vòng thuần 1v1):** Đội có từ **2 người trở lên** đến lượt săn cầm **Iron Sword** để đăng ký làm **Hunter** (chống spam 1s). Ở chế độ **1v1**, hệ thống **không phát kiếm gây hiểu nhầm** và công bố rõ vai trò vòng tới ngay đầu pha chuẩn bị. Giới hạn số lượt săn mỗi người được tính động theo sĩ số đội và số trận (tối đa **4 lần/người**).
- **Tự động xoay vòng công bằng:**
  - **Chế độ 1v1 (1 đấu trường đơn lẻ):** Luân phiên chuẩn tuyệt đối **`A → B → A → B → A → B`** (mỗi người đúng 3/6 lượt Hunter); vòng mở màn ưu tiên đội săn ít hơn trong lịch sử phiên, nếu hòa thì chọn ngẫu nhiên 50/50.
  - **Đội ≥ 2 người:** Nếu đội không đăng ký Hunter thủ công, hệ thống chọn ngẫu nhiên theo số lượt săn thấp nhất trong trận, tránh lặp lại Hunter của vòng liền trước và ưu tiên người có tổng lịch sử làm Hunter thấp nhất xuyên suốt các ván **Parkour Tag** khác nhau.
- **Hunter *(đã cân bằng tầm đánh & hồi chiêu)*:**
  - Luôn mang hiệu ứng **Glowing** vĩnh viễn để Runners nhận diện vị trí; **không** có hiệu ứng **Speed I**.
  - **Tầm đánh (Reach) 1.75 block** (kiểm tra AABB phía server `1.85 block`; tự khôi phục về mặc định `3.0 block` sau trận).
  - Cả 2 kỹ năng đều có **8s khóa đầu vòng** (hiển thị hotbar cooldown overlay):
    - <img class="wiki-item-icon" src="./media/items/pkt_runner_vision.png" width="24" height="24" alt="Runner Vision"> **Runner Vision** (`Clock`, hồi **16s**): Làm toàn bộ **Runners** còn sống phát sáng trong **2.5s**.
    - <img class="wiki-item-icon" src="./media/items/pkt_hunter_leap.png" width="24" height="24" alt="Hunter Leap"> **Hunter Leap** (`Feather`, hồi **14s**): Phóng vọt lên cao theo hướng nhìn để rút ngắn khoảng cách lên các tầng trên.
- **Runners *(bộ 3 kỹ năng chủ động — Gói 1A)*:**
  - Nhận sẵn **Speed I trong 4s** đầu mỗi vòng để tạo khoảng cách an toàn. Toàn bộ kỹ năng hiển thị **hotbar cooldown overlay**, Sidebar (`B | D | S`) và thanh kỹ năng dưới trên Client HUD `mcc_hud v2.1.4`:
    - <img class="wiki-item-icon" src="./media/items/pkt_runner_boost.png" width="24" height="24" alt="Tăng Tốc Runner"> **Tăng Tốc Runner** (ô 1, `Sugar`, hồi **16s**, khóa đầu vòng **4s**): kích hoạt **Speed II trong 3.5s**.
    - <img class="wiki-item-icon" src="./media/items/pkt_runner_dash.png" width="24" height="24" alt="Lướt Parkour"> **Lướt Parkour** (ô 2, `Wind Charge`, hồi **14s**, khóa đầu vòng **5s**): lướt nhanh theo hướng nhìn để vượt khe hoặc lên bục né Hunter.
    - <img class="wiki-item-icon" src="./media/items/pkt_smoke_bomb.png" width="24" height="24" alt="Bom Khói"> **Bom Khói** (ô 3, `Gray Dye`, hồi **24s**, khóa đầu vòng **6s**): thả 3 đợt khói dày che khuất, **tàng hình + tạm gỡ giáp 2s** (tự mặc lại nếu còn sống), đồng thời gây **Slowness II (2.5s) + Blindness (1.5s) + đẩy lùi nhẹ** lên Hunter trong bán kính **5.0 block**.
  - Di chuyển linh hoạt trên địa hình nhiều tầng, tận dụng bệ **Slime** để câu giờ đủ **60s**.

---

## Bảng tính điểm (xu cơ bản)

| Vai trò | Thành tích | Xu cơ bản | Áp dụng |
| :--- | :--- | :---: | :--- |
| **Runners** | Sống sót mỗi **10s** | +2 | Cá nhân |
| **Runners** | Trụ sống sót hết **60s** | +65 *(chia tỷ lệ nếu Hunter thoát sớm)* | Cá nhân |
| **Hunter** | Mỗi lần tag bắt được 1 Runner | +10 giảm dần xuống +6 *(theo thời gian)* | Cá nhân |
| **Hunter** | Bắt sạch cả đội đối thủ | +30 giảm dần xuống +15 *(theo thời gian)* | Cá nhân |
| **Đội** | Bắt sạch Runners nhanh hơn đối thủ | +80 | Đội |

---

## Chiến thuật & Lưu ý

- **Với Hunter:** Do không có sẵn **Speed I** và tầm đánh đã siết còn **1.75 block**, hãy tận dụng **Hunter Leap** (hồi **14s**) để cắt góc thay vì đuổi theo đúng đường chân của Runner, và bật **Runner Vision** ngay sau mốc **8s** khóa đầu vòng khi mất dấu sau góc khuất.
- **Với Runners:** Tận dụng **4s Speed I** đầu vòng để tách hướng khỏi Hunter, theo dõi viền sáng **Glowing** của Hunter để giữ khoảng cách an toàn, và phối hợp xoay vòng **Tăng Tốc Runner** (`Sugar`), **Lướt Parkour** (`Wind Charge`) cùng **Bom Khói** (`Gray Dye`) để thoát góc hẹp hoặc làm mù Hunter ngay khi vừa bật **Hunter Leap**.
- Hunter tự động chuyển sang **Spectator** ngay khi lượt rượt đuổi kết thúc; hồi chiêu kỹ năng của cả Hunter lẫn Runner đều được làm sạch đầu mỗi vòng.
