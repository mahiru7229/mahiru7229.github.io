---
title: Ace Race
category: Movement
group: movement
order: 1
description: Luật đua 3 Laps trên map Clouds, cơ chế Guided Ballistic Jump Pads, Timing Tower và bảng tính điểm Ace Race.
---

# Ace Race

Minigame đua tốc độ cá nhân (Time Trial / Obstacle Race) diễn ra trên đường đua custom **Clouds**, nơi toàn bộ tay đua hoàn thành **3 Laps** qua chuỗi **Jump Pads**, đường tăng tốc, đoạn nước với **Trident** và đoạn bay **Elytra**.

| Thông số | Chi tiết |
| :--- | :--- |
| **Thể loại** | Đua tốc độ cá nhân |
| **Thể thức** | 3 Laps |
| **Thời lượng** | 420s (7 phút) |
| **Bản đồ** | **Clouds** (tác giả: [Agnor](https://www.planetminecraft.com/member/agnor/), Planet Minecraft) |
| **Hiển thị đối thủ** | Có **Visibility Boots** ẩn người chơi đội khác |
| **Khi mất kết nối** | Tiếp tục ngay vòng và checkpoint hiện tại |

---

## Mục tiêu & Diễn biến

Tất cả tay đua xuất phát đồng thời trên bản đồ **Clouds** và bám theo các checkpoint tuần tự qua **3 Laps**. Tay đua hoàn thành nhanh nhất giành vị trí hạng 1 cùng mức thưởng xu cao nhất.

---

## Cơ chế đặc thù

- **Guided Ballistic Jump Pads:** Toàn bộ **25 Jump Pads** (tạo nên **29 đường bay liên kết**) tự động tính toán quỹ đạo đẩy chuẩn tới bệ kế tiếp khi tay đua giữ hướng nhìn trong góc **±65°** so với mục tiêu.
- **Chuỗi địa hình đa dạng:** Kết hợp đường tăng tốc, đoạn bơi **Trident** kèm hiệu ứng **Dolphin's Grace** và đoạn chuyển tiếp lên **Elytra** với trần bay thoáng.
- **Timing Tower liên tục:** Bảng thời gian trực tiếp cập nhật thứ hạng, khoảng cách **Interval**, thời gian dự đoán **Est** và **3 trạng thái Sector** (`PURPLE`: nhanh nhất, `GREEN`: cải thiện thành tích, `PENDING`: chưa đi qua). Player thấy **Top 4** gọn gàng; Observer theo dõi **Top 10**.

---

## Bảng tính điểm (xu cơ bản)

| Hạng về đích | Xu cơ bản | Áp dụng |
| :--- | :---: | :--- |
| Hạng 1 | +400 | Cá nhân |
| Mỗi hạng tiếp theo | Giảm 10 xu/hạng | Cá nhân |
| Mức thưởng tối thiểu | +50 | Cá nhân |

---

## Chiến thuật & Lưu ý

> [!TIP]
> Bật **Visibility Boots** ngay từ vạch xuất phát để tránh bị đối thủ che tầm nhìn ở những đoạn parkour hẹp và khi hạ cánh từ **Elytra**.

- Khi dẫm lên **Jump Pad**, giữ tầm nhìn thẳng về phía bệ tiếp theo trong khoảng **±65°** để nhận quỹ đạo đẩy tối ưu, tránh quay ngang đột ngột giữa không trung.
- Quan sát trạng thái Sector (**PURPLE** / **GREEN**) sau mỗi đoạn để điều chỉnh nhịp lấy đà qua từng vòng.

*(Xem đầy đủ thông tin ghi nhận nguồn bản đồ và tài nguyên tại [Bản quyền & Ghi nhận nguồn](../01-tong-quan/ban-quyen-va-ghi-nhan.md).)*
