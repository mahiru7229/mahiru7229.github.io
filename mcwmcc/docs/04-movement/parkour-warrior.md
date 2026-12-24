---
title: Parkour Warrior
category: Movement
group: movement
order: 5
description: Lộ trình 15 chặng chính (+10 xu/chặng), 3 Bonus Medals (+30/+45/+60), Grace Timer 60 giây và hệ số nhân đội trần 2.00x.
---

# Parkour Warrior

Đường đua parkour marathon dài **15 chặng chính** kèm **3 Bonus Medals** ở các nhánh phụ và **3 tháp kết thúc** cho phép từng đội nâng hệ số nhân tổng điểm lên tối đa **2.00x**.

| Thông số | Chi tiết |
| :--- | :--- |
| **Thể loại** | Parkour vượt chướng ngại & Quản lý rủi ro |
| **Thể thức** | 1 đường đua marathon duy nhất |
| **Thời lượng** | 420s (7 phút) + **60s Grace Timer** khi ≥ 75% người chơi online về đích |
| **Bản đồ** | 15 chặng chính, 3 nhánh **Bonus Medal** và 3 tháp **Ending** |
| **Hiển thị đối thủ** | Có **Visibility Boots** (mặc định `TEAM_ONLY`) |
| **Khi mất kết nối** | Tiếp tục ngay chặng hiện tại |

---

## Mục tiêu & Diễn biến

Trong **7 phút**, Player lần lượt vượt qua tối đa **15 chặng chính**, tùy chọn chinh phục thêm **3 Bonus Medals** ở các nhánh phụ rồi hoàn thành **1 trong 3 tháp kết thúc** (**Easy**, **Medium** hoặc **Hard**).

- **Chuyển chặng mượt:** Sau khi nhặt xong **Bonus Medal**, hệ thống tự động dịch chuyển Player quay lại checkpoint chính. <img class="wiki-item-icon" src="./media/items/checkpoint_return.png" width="24" height="24" alt="Quay lại Checkpoint"> Mỗi Player có sẵn vật phẩm **Quay lại Checkpoint** ở ô số 9 (dùng chung biểu tượng với **Ace Race**, hồi chiêu **1s**, chỉ hoạt động trong lúc thi đấu).
- **Rơi tại tháp Ending:** Khi trượt chân từ các tháp kết thúc, Player hồi sinh ngay tại **Ending Hub**.
- **Kết thúc sớm:** Khi từ **75%** số người chơi online trở lên đã về đích, **Grace Timer** rút đồng hồ xuống **60s**; trận kết thúc ngay khi mọi người chơi online đều hoàn thành.

---

## Bảng tính điểm & Hệ số nhân đội

| Thành tích | Xu cơ bản | Áp dụng |
| :--- | :---: | :--- |
| Hoàn thành mỗi chặng chính (15 chặng) | +10 / chặng *(tự cộng bù nếu nhảy cóc)* | Cá nhân |
| Hoàn thành **Bonus Medal 1** | +30 | Cá nhân |
| Hoàn thành **Bonus Medal 2** | +45 | Cá nhân |
| Hoàn thành **Bonus Medal 3** | +60 | Cá nhân |

### 3 tháp kết thúc & Hệ số nhân đội (`teamMult`)

**Không có hệ số nhân cá nhân riêng lẻ** — toàn bộ phần thưởng tháp kết thúc được cộng vào **hệ số nhân tổng điểm đội**, chuẩn hóa theo sĩ số `S` của đội:

`teamMult = 1.0 + sum(endingBonus) / S` *(giới hạn trần đồng nhất **2.00x** cho mọi quy mô đội 2 / 3 / 4 người)*

| Tháp kết thúc | Giá trị cộng `endingBonus` |
| :--- | :---: |
| **Easy** | +0.20 |
| **Medium** | +0.50 |
| **Hard** | +1.00 |

---

## Chiến thuật & Lưu ý

> [!TIP]
> Khi đồng hồ còn khoảng **60s–90s**, hãy ưu tiên bỏ qua các **Bonus Medal** quá khó để hoàn thành chắc chắn tháp **Medium (+0.50)** — mức cộng hệ số đội này mang lại giá trị lớn hơn nhiều cho cả nhóm so với kẹt lại ở nhánh phụ và không kịp về đích.

- Bật **Visibility Boots** ngay từ đầu trận để có tầm nhìn thoáng xuyên suốt 15 chặng chính.
