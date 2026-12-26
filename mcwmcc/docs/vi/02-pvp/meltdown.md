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
| **Thời lượng** | `180s`/vòng (**`130s`** khi `<= 4` đội) + `6s` nghỉ giữa vòng (`Round Over`) |
| **Bản đồ** | Lưới **`3x3` phòng kín** (`8` phòng vòng ngoài + **Phòng Trung Tâm `room_8`**) có thùng xu nhỏ & lớn |
| **Reconnect** | Loại trong vòng hiện tại (`ELIMINATE_CURRENT_ROUND`) |
| **Hiển thị địch** | Ẩn Nametag & HP đối thủ; **Night Vision vĩnh viễn** |

---

## Mục tiêu & luật chơi

Các đội tiến vào các phòng thu thập xu từ thùng kho báu và sử dụng **cung đóng băng** vô hiệu hóa đối thủ. Một mũi tên trúng đích đóng băng mục tiêu trong **`30s`** thay vì gây sát thương máu thông thường.

---

## Trang bị & cơ chế Heater / đóng băng

- **Trang bị khởi đầu:** đồng phục giáp da màu đội, <img class="wiki-item-icon" src="./media/items/meltdown_bow.png" width="28" height="28" alt="meltdown_bow"> **`Meltdown Bow` (`Infinity`)** + `1` mũi tên (`mcc:meltdown_bow`, đủ `4` frame kéo dây: <img class="wiki-item-icon" src="./media/items/meltdown_bow_pulling_0.png" width="22" height="22" alt="pull_0"> <img class="wiki-item-icon" src="./media/items/meltdown_bow_pulling_1.png" width="22" height="22" alt="pull_1"> <img class="wiki-item-icon" src="./media/items/meltdown_bow_pulling_2.png" width="22" height="22" alt="pull_2"> - *cho phép bắn tap tầm gần, không yêu cầu kéo căng*), **`Iron Pickaxe`** *(đào thùng xu nhỏ <img class="wiki-item-icon" src="./media/blocks/gold_ore.png" width="22" height="22" alt="gold_ore"> **`+15` xu**, lớn <img class="wiki-item-icon" src="./media/blocks/raw_gold_block.png" width="22" height="22" alt="raw_gold_block"> **`+35` xu** và phá Heater đối phương)*, và <img class="wiki-item-icon" src="./media/items/meltdown_heater.png" width="36" height="36" alt="meltdown_heater"> **`1x Heater` (`COPPER_BULB`, Model 3D `mcc:meltdown_heater` / block `mcc:block/meltdown_heater`)** hiển thị đúng 3D cả khi cầm lẫn khi đặt trên sàn.
- **Màn hình Frozen Vanilla:** khi bị đóng băng, người chơi nhận hiệu ứng đóng băng màn hình gốc của Vanilla Minecraft (`setFreezeTicks` / khóa freeze overlay, hủy sát thương `FREEZE`).
- **Cơ chế Heater mới:**
  - Mỗi người chơi chỉ giữ tối đa **`1` Heater** trong túi đồ mỗi lần.
  - Heater sau khi đặt lên mặt sàn tồn tại **`20s`**, bán kính rã đông **`5.5m`**.
  - Tiến độ rã đông tính theo **`0% -> 100%`**: đứng sát Heater (`d <= 2.0m`) tăng **`+10%/s`** (rã đông sau khoảng **`10s`**); khoảng cách càng xa tốc độ giảm tuyến tính dần về rìa `5.5m` (khoảng `7%/s` ≈ `14.3s`).
  - **Hồi chiêu `20s`:** đồng hồ hồi chiêu chỉ bắt đầu đếm **kể từ khi Heater trước đó hết hiệu lực trên sàn** (hết `20s` hoạt động, bị đối thủ phá bằng cúp, hoặc phòng bị tan chảy) - tổng chu kỳ là **`40s`** - sau đó hệ thống tự cấp lại `1` Heater.
  - Heater trong phòng đã tan chảy bị **tự động vô hiệu hóa/hủy bỏ** và cấm đặt mới vào phòng đã tan.
- **Sau khi rã đông thành công:** hồi đầy `20` HP, nhận **`2s` miễn đóng băng** và xóa dấu vết người đóng băng cũ (`lastFreezer`).

---

## Điều kiện loại kép & sóng tan chảy

- Một đội **CHỈ** bị tính là đã bị loại khỏi vòng khi thỏa **đồng thời `2` điều kiện**:
  1. Toàn bộ thành viên đội đều đang bị đóng băng; **và**
  2. Không có bất kỳ Heater đồng đội nào đang hoạt động rã đông trực tiếp cho một thành viên trong đội.
- Các phòng ngoài tan chảy theo sóng đối xứng (hiển thị cảnh báo chuyển màu đèn/block `WARNING -> MELTED`, hạt particle và hướng phòng; bao gồm cả vùng **ngưỡng cửa** `x = +/-10, z = +/-10`).
- **Phòng Trung Tâm (`room_8`)** bước vào pha thu bo về **`0m`** theo **Global Border Standard** (True Damage tăng theo Phase, không giật animation) để ép kết thúc vòng. Ưu tiên **thứ tự bị loại** để xác định đội thắng.

---

## Hệ thống tính điểm (xu cơ bản)

- Hạ gục (đóng băng loại) đối thủ: **`+45` xu** / kill.
- Đào thùng xu nhỏ: **`+15` xu**; thùng xu lớn: **`+35` xu**.
- Thưởng thứ hạng đội (bảng `10` đội, tự co giãn khi `< 10` đội): **`240 / 195 / 160 / 130 / 105 / 85 / 65 / 45 / 25 / 10` xu**.

---

## Lưu ý

- **Night Vision vĩnh viễn** (không hạt) được duy trì suốt cả `3` vòng (bao gồm sau khi rã đông và ở chế độ Spectator) và được gỡ sạch khi kết thúc trận.
- Không tồn tại sát thương PvP thông thường trong Meltdown; mọi mũi tên đều chuyển sang trạng thái đóng băng.
- Heater chỉ đặt được trên mặt sàn (không cho phép chồng lên nóc trụ cao).
- Khi `<= 4` đội, thùng vàng tại các phòng rìa không có đội bị giảm/khóa tương ứng.
- Mọi người chơi mất kết nối trong `COUNTDOWN` / `GAME_INTRO` bị loại ngay khỏi vòng.
