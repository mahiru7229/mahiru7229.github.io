---
document_id: meltdown
title: Meltdown
category: PvP
group: pvp
order: 4
status: active
last_updated: 2026-12-26
description: Luật bắn cung đóng băng 30s trên lưới 3x3 phòng kín, chu kỳ Heater 20s/20s, điều kiện loại kép, sóng tan chảy và tính điểm.
---

# Meltdown

| Thông tin | Chi tiết |
| :--- | :--- |
| **Thể loại** | PvP bắn cung đóng băng chiến thuật |
| **Số vòng** | `3` vòng |
| **Thời lượng** | `180s`/vòng (**`130s`** khi `<= 4` đội) + `6s` Round Over |
| **Bản đồ** | Lưới **`3x3` phòng kín** (`8` phòng vòng ngoài + **Phòng Trung Tâm**) có thùng xu nhỏ & lớn |
| **Reconnect** | Loại khỏi vòng hiện tại |
| **Hiển thị địch** | Ẩn Nametag & HP đối thủ; **Night Vision vĩnh viễn** |

---

## Mục tiêu & luật chơi

Các đội tiến vào từng phòng thu thập xu từ thùng kho báu và dùng **cung đóng băng** vô hiệu hóa đối thủ. Một mũi tên trúng đích đóng băng mục tiêu trong **`30s`** thay vì gây sát thương máu thông thường.

---

## Trang bị, đóng băng & cơ chế Heater

- **Trang bị khởi đầu:** Giáp da màu đội, <img class="wiki-item-icon" src="./media/items/meltdown_bow.png" width="28" height="28" alt="meltdown_bow"> **Meltdown Bow** (Infinity + `1` mũi tên; cho phép bắn nhanh tầm gần không cần kéo căng), **Iron Pickaxe** (đào thùng xu nhỏ <img class="wiki-item-icon" src="./media/blocks/gold_ore.png" width="22" height="22" alt="gold_ore"> **`+15` xu**, lớn <img class="wiki-item-icon" src="./media/blocks/raw_gold_block.png" width="22" height="22" alt="raw_gold_block"> **`+35` xu**, và phá Heater đối phương), và <img class="wiki-item-icon" src="./media/items/meltdown_heater.png" width="32" height="32" alt="meltdown_heater"> **`1x` Heater**.
- **Hiệu ứng đóng băng:** Người chơi bị đóng băng hiển thị màn hình sương giá của Minecraft Vanilla và không nhận sát thương đóng băng.
- **Cơ chế Heater:**
  - Mỗi người chơi chỉ giữ tối đa **`1` Heater** mỗi lần.
  - Heater sau khi đặt lên sàn tồn tại **`20s`**, bán kính rã đông **`5.5m`**.
  - Tiến độ rã đông chạy từ **`0%` đến `100%`**: đứng sát Heater (`d <= 2.0m`) tăng **`+10%/s`** (rã đông trong khoảng **`10s`**); tốc độ giảm tuyến tính dần về rìa `5.5m` (khoảng **`7%/s`**, tức **`14.3s`**).
  - **Hồi chiêu `20s`:** Đồng hồ hồi chiêu chỉ bắt đầu đếm **sau khi Heater trước đó hết hiệu lực** (hết `20s` hoạt động, bị đối thủ phá bằng cúp, hoặc phòng bị tan chảy) - tổng chu kỳ **`40s`** - rồi tự cấp lại `1` Heater.
  - Heater trong phòng đã tan chảy bị vô hiệu hóa/xóa bỏ và không thể đặt mới vào phòng đã tan.
- **Sau khi rã đông:** Hồi đầy `20` HP và nhận **`2s` miễn đóng băng**.

---

## Điều kiện loại kép & sóng tan chảy

- Một đội **chỉ** bị tính là đã bị loại khi thỏa **đồng thời `2` điều kiện**:
  1. Toàn bộ thành viên đội đều đang bị đóng băng; **và**
  2. Không có bất kỳ Heater đồng đội nào đang rã đông cho thành viên trong đội.
- Các phòng ngoài tan chảy theo sóng đối xứng kèm cảnh báo chuyển màu, hạt hiệu ứng và hướng phòng (bao gồm cả ngưỡng cửa).
- **Phòng Trung Tâm** thu bo về **`0m`** theo **Global Border Standard** (True Damage tăng theo Phase, không giật hình). Thứ hạng ưu tiên **thứ tự bị loại**.

---

## Hệ thống tính điểm (xu cơ bản)

- Hạ gục (đóng băng loại) đối thủ: **`+45` xu** / kill.
- Đào thùng xu nhỏ: **`+15` xu**; thùng xu lớn: **`+35` xu**.
- Thưởng thứ hạng đội (bảng `10` đội, tự co giãn khi `< 10` đội): **`240 / 195 / 160 / 130 / 105 / 85 / 65 / 45 / 25 / 10` xu**.

---

## Lưu ý

- **Night Vision vĩnh viễn** (không hạt) duy trì suốt cả `3` vòng (kể cả sau khi rã đông và khi xem khán giả) và gỡ sạch khi kết thúc trận.
- Không có sát thương PvP thông thường trong Meltdown; mọi mũi tên đều gây trạng thái đóng băng.
- Heater chỉ đặt được trên mặt sàn (không chồng lên nóc trụ).
- Khi `<= 4` đội, thùng vàng tại các phòng rìa không có đội bị giảm hoặc khóa.
- Người chơi mất kết nối trong pha giới thiệu hoặc đếm ngược bị loại ngay khỏi vòng.
