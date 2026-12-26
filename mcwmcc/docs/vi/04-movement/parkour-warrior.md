---
document_id: parkour_warrior
title: Parkour Warrior
category: Movement
group: movement
order: 5
status: active
last_updated: 2026-12-26
description: 15 chặng chính (+10 xu/chặng), 3 Bonus Medals (+30/+45/+60), Grace Timer 60s và hệ số nhân đội trần 2.00x.
---

# Parkour Warrior

| Thông tin | Chi tiết |
| :--- | :--- |
| **Thể loại** | Parkour vượt chướng ngại & chọn nhánh độ khó |
| **Số vòng** | `1` chặng marathon duy nhất |
| **Thời lượng** | `420s` (`7` phút) + **`60s` Grace Timer** khi `>= 75%` người chơi online về đích |
| **Bản đồ** | **`15` chặng chính** + `3` nhánh **Bonus Medal** + `3` tháp **Ending** |
| **Reconnect** | Tiếp tục thi đấu |
| **Hiển thị địch** | **Visibility Boots** (mặc định **Chỉ đồng đội**) |

---

## Mục tiêu & luật chơi

Vượt qua tối đa **`15` chặng chính**, hoàn thành thêm **`3` Bonus Medals** ở các nhánh phụ và lựa chọn **`1` trong `3` tháp Kết Thúc** (**Easy**, **Medium**, **Hard**) trước khi hết giờ. Sau khi nhặt Bonus Medal, bạn tự động dịch chuyển về checkpoint chính. Mỗi người chơi mang vật phẩm <img class="wiki-item-icon" src="./media/items/checkpoint_return.png" width="28" height="28" alt="checkpoint_return"> **Quay lại Checkpoint** ở ô thứ `9` (hồi chiêu **`1s`**).

---

## Hệ thống tính điểm

- **Mỗi chặng chính:** **`+10` xu** *(tự cộng bù nếu nhảy qua checkpoint trung gian)*.
- **`3` Bonus Medals:** **`+30` / `+45` / `+60` xu** (tổng tối đa `135` xu).
- **Hệ số nhân tổng điểm đội chuẩn hóa theo sĩ số `S`:**
  `teamMult = 1.0 + sum(endingBonus) / S` *(giới hạn trần **`2.00x`** cho mọi quy mô đội `2 / 3 / 4` người)*:

| Tháp kết thúc | Giá trị cộng `endingBonus` |
| :--- | :---: |
| **Easy** | **`+0.20`** |
| **Medium** | **`+0.50`** |
| **Hard** | **`+1.00`** |

---

## Lưu ý

- Không có hệ số nhân cá nhân riêng; toàn bộ thưởng tháp kết thúc cộng vào `teamMult` của đội.
- Khi rơi từ các tháp Kết Thúc, người chơi hồi sinh tại checkpoint sảnh Kết Thúc.
- Khi toàn bộ người chơi đang online đều đã về đích, trận đấu kết thúc ngay.
- Vật phẩm Quay lại Checkpoint bị khóa ngoài lúc đang thi đấu.
