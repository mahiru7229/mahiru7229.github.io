---
title: Parkour Tag
category: Movement
group: movement
order: 4
description: Luật rượt đuổi Hunter vs Runners, giới hạn 4 lượt săn, 2 kỹ năng của Hunter và bảng tính điểm Parkour Tag.
---

# Parkour Tag

Minigame rượt đuổi parkour đối kháng theo thể thức vòng tròn (Round-Robin), nơi **1 Hunter** của mỗi đội truy bắt các **Runners** đối phương trên hai đấu trường song song trong **60s**.

| Thông số | Chi tiết |
| :--- | :--- |
| **Thể loại** | Rượt đuổi parkour đối kháng |
| **Thể thức** | Tối đa 9 vòng |
| **Thời lượng** | 10s chọn Hunter, 60s rượt đuổi và 6s nghỉ mỗi vòng |
| **Bản đồ** | Đấu trường parkour nhiều tầng có bệ **Slime** bật cao |
| **Hiển thị đối thủ** | Ẩn Nametag & HP đối thủ (**Hunter** có **Glowing** vĩnh viễn) |
| **Khi mất kết nối** | Loại vòng hiện tại |

---

## Mục tiêu & Diễn biến vòng đấu

Mỗi lượt, hai đội đấu chéo nhau đồng thời ở hai sân đấu: **Hunter** của đội A săn các **Runners** của đội B, trong khi **Hunter** của đội B săn các **Runners** của đội A.

- Đội nào có **Runners** trụ hết **60s** nhận thưởng sống sót lớn.
- Đội có **Hunter** bắt sạch toàn bộ **Runners** nhanh hơn đội đối thủ giành thưởng tốc độ của cặp đấu.

---

## Vai trò & Kỹ năng đặc thù

Mỗi thành viên chỉ được chọn làm **Hunter tối đa 4 lần** trong toàn bộ trận đấu *(trừ trường hợp phòng ít người đã dùng hết lượt để tránh bế tắc)*.

- **Hunter:**
  - Mang sẵn hiệu ứng **Speed I** và **Glowing** vĩnh viễn suốt vòng đấu để Runners luôn nhận diện được vị trí.
  - **Runner Vision** (chuột phải vào `Clock`, hồi **10s**): Làm toàn bộ **Runners** còn sống phát sáng trong **3s**.
  - **Hunter Leap** (chuột phải vào `Feather`, hồi **8s**): Nhảy vọt lên cao theo hướng nhìn để rút ngắn khoảng cách lên các tầng trên.
- **Runners:**
  - Di chuyển linh hoạt trên địa hình vòng cung, tận dụng bệ **Slime** để câu giờ và tránh góc cắt của Hunter đủ **60s**.

---

## Bảng tính điểm (xu cơ bản)

| Vai trò | Thành tích | Xu cơ bản | Áp dụng |
| :--- | :--- | :---: | :--- |
| **Runners** | Sống sót mỗi **10s** | +2 | Cá nhân |
| **Runners** | Trụ sống sót hết **60s** | +90 | Cá nhân |
| **Hunter** | Mỗi lần tag bắt được 1 Runner | +8 | Cá nhân |
| **Hunter** | Bắt sạch cả đội (giảm dần theo thời gian) | Tối đa +42 *(giảm 1 xu/2s, tối thiểu +10)* | Cá nhân |
| **Đội** | Bắt sạch Runners nhanh hơn đội đối thủ | +120 | Đội |

---

## Chiến thuật & Lưu ý

- **Với Hunter:** Kích hoạt **Runner Vision** ngay đầu ván hoặc khi mất dấu sau góc khuất, kết hợp **Hunter Leap** để cắt góc thay vì chạy đuổi theo đúng đường chân của Runner.
- **Với Runners:** Theo dõi viền sáng **Glowing** của Hunter để giữ khoảng cách tối thiểu nửa đấu trường và tránh đứng yên một chỗ trên cao.
