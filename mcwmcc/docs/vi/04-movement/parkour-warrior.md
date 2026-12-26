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
| **Bản đồ** | **`15` chặng chính** (`pw_cp_0..15`, có `pw_cp_15` tại Ending Hub) + `3` nhánh **Bonus Medal** + `3` tháp **Ending** |
| **Reconnect** | Tiếp tục đúng chặng hiện tại (`RESUME_ACTIVE`) |
| **Hiển thị địch** | **Visibility Boots** (mặc định **`TEAM_ONLY`**) |

---

## Mục tiêu & luật chơi

Vượt qua tối đa **`15` chặng chính**, hoàn thành thêm **`3` Bonus Medals** ở các nhánh phụ và lựa chọn **`1` trong `3` tháp Kết Thúc** (`Easy`, `Medium`, `Hard`) trước khi hết giờ. Sau khi nhặt Bonus Medal, hệ thống tự động dịch chuyển người chơi quay lại checkpoint chính. Mỗi người chơi có vật phẩm <img class="wiki-item-icon" src="./media/items/checkpoint_return.png" width="28" height="28" alt="checkpoint_return"> **Quay lại Checkpoint** ở ô thứ `9` (`LIGHT_BLUE_DYE`, `mcc:checkpoint_return` - dùng chung với Ace Race, hồi chiêu **`1s`**).

---

## Hệ thống tính điểm

- **Mỗi chặng chính:** **`+10` xu** *(tự cộng bù nếu nhảy cóc qua checkpoint kế tiếp)*.
- **`3` Bonus Medals:** **`+30` / `+45` / `+60` xu** (tổng tối đa `135` xu).
- **Hệ số nhân tổng điểm đội chuẩn hóa theo sĩ số `S`:**
  `teamMult = 1.0 + sum(endingBonus) / S` *(giới hạn trần đồng nhất **`2.00x`** cho mọi quy mô đội `2 / 3 / 4` người)*:

| Tháp kết thúc | Giá trị cộng `endingBonus` |
| :--- | :---: |
| **Easy** | **`+0.20`** |
| **Medium** | **`+0.50`** |
| **Hard** | **`+1.00`** |

---

## Lưu ý

- Không áp dụng hệ số nhân cá nhân riêng lẻ; toàn bộ phần thưởng tháp kết thúc đều cộng vào `teamMult` của đội.
- Khi rơi từ các tháp Kết Thúc, người chơi được hồi sinh tại checkpoint `pw_cp_15` ngay tại Ending Hub.
- Khi mọi người chơi đang online đều đã về đích (sau khi loại trừ người đã disconnect), trận đấu kết thúc ngay.
- Vật phẩm `LIGHT_BLUE_DYE` bị khóa thao tác khi không ở pha `PLAYING`.
