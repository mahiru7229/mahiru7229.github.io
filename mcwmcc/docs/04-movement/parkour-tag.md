---
title: Parkour Tag
category: Movement
group: movement
order: 4
description: Luật rượt đuổi Hunter vs Runners, lịch Multi-Cycle Round-Robin, tầm đánh Reach 2.3 block của Hunter, kỹ năng Tăng Tốc Runner và bảng tính điểm Parkour Tag.
---

# Parkour Tag

Minigame rượt đuổi parkour đối kháng theo thể thức vòng tròn nhiều chu kỳ (**Multi-Cycle Round-Robin**), nơi **1 Hunter** của mỗi đội truy bắt các **Runners** đối phương trên hai đấu trường song song trong **60s**.

| Thông số | Chi tiết |
| :--- | :--- |
| **Thể loại** | Rượt đuổi parkour đối kháng |
| **Thể thức** | Tự động theo số đội (tối đa **9 vòng**) |
| **Thời lượng** | 10s chọn Hunter, 60s rượt đuổi và 6s nghỉ mỗi vòng |
| **Bản đồ** | Đấu trường parkour nhiều tầng có bệ **Slime** bật cao |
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

- **Đăng ký Hunter (10s):** Trong pha chọn vai trò, Player cầm **Iron Sword** để đăng ký làm **Hunter**. Giới hạn số lượt săn mỗi người được tính động theo sĩ số đội và số trận (tối đa **4 lần/người**).
- **Tự động xoay vòng công bằng:** Nếu đội không đăng ký Hunter thủ công, hệ thống chọn ngẫu nhiên theo số lượt săn thấp nhất trong trận, tránh lặp lại Hunter của vòng liền trước và ưu tiên người có tổng lịch sử làm Hunter thấp nhất xuyên suốt các ván **Parkour Tag** khác nhau *(ở chế độ 1 đấu trường đơn lẻ, đội săn mở màn cũng luân phiên giữa các ván)*.
- **Hunter:**
  - Luôn mang hiệu ứng **Glowing** vĩnh viễn để Runners nhận diện vị trí; **không** có hiệu ứng **Speed I**.
  - **Tầm đánh (Reach) 2.3 block** (có bù độ trễ nhẹ phía server; tự khôi phục về mặc định 3.0 block sau trận).
  - Cả 2 kỹ năng đều có **5s hồi chiêu khởi đầu** ngay khi vào vòng:
    - <img class="wiki-item-icon" src="./media/items/pkt_runner_vision.png" width="24" height="24" alt="Runner Vision"> **Runner Vision** (`Clock`, hồi **10s**): Làm toàn bộ **Runners** còn sống phát sáng trong **3s**.
    - <img class="wiki-item-icon" src="./media/items/pkt_hunter_leap.png" width="24" height="24" alt="Hunter Leap"> **Hunter Leap** (`Feather`, hồi **8s**): Phóng vọt lên cao theo hướng nhìn để rút ngắn khoảng cách lên các tầng trên.
- **Runners:**
  - Nhận sẵn **Speed I trong 4s** đầu mỗi vòng để tạo khoảng cách an toàn.
  - <img class="wiki-item-icon" src="./media/items/pkt_runner_boost.png" width="24" height="24" alt="Tăng Tốc Runner"> Sở hữu vật phẩm **Tăng Tốc Runner** (`Sugar`, đặt ở ô đầu tiên trên hotbar, hồi chiêu **25s**, có **5s hồi chiêu khởi đầu**): nhấn chuột phải kích hoạt **Speed I trong 3s** kèm âm thanh và hiệu ứng hạt.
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

- **Với Hunter:** Do không có sẵn **Speed I**, hãy tận dụng **Hunter Leap** (hồi 8s) để cắt góc thay vì đuổi theo đúng đường chân của Runner, và bật **Runner Vision** ngay sau mốc 5s đầu khi mất dấu sau góc khuất.
- **Với Runners:** Tận dụng **4s Speed I** đầu vòng để chọn tuyến chạy tách hướng khỏi Hunter, theo dõi viền sáng **Glowing** của Hunter để giữ khoảng cách tối thiểu nửa đấu trường và giữ kỹ năng **Tăng Tốc Runner** (`Sugar`) cho các pha thoát góc hẹp hoặc khi Hunter vừa dùng **Hunter Leap**.
- Hunter tự động chuyển sang **Spectator** ngay khi lượt rượt đuổi kết thúc; hồi chiêu kỹ năng của cả Hunter lẫn Runner đều được làm sạch đầu mỗi vòng.
