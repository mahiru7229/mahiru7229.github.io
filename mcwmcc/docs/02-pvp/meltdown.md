---
title: Meltdown
category: PvP
group: pvp
order: 4
description: Luật bắn cung đóng băng 30 giây trên lưới 3×3 phòng kín, cơ chế Heater (hồi chiêu 20s), điều kiện loại kép và bo 0m tại Phòng Trung Tâm.
---

# Meltdown

Minigame PvP bắn cung đóng băng chiến thuật trong lưới **3×3 phòng kín**, nơi mỗi mũi tên trúng đích sẽ **đóng băng** mục tiêu trong **30s** thay vì gây sát thương máu thông thường.

| Thông số | Chi tiết |
| :--- | :--- |
| **Thể loại** | PvP bắn cung chiến thuật |
| **Thể thức** | 3 vòng |
| **Thời lượng** | 180s/vòng (**130s** khi ≤ 4 đội) và 6s nghỉ giữa vòng (Round Over) |
| **Bản đồ** | Lưới **3×3 phòng kín** (8 phòng ngoài + **Phòng Trung Tâm**) chứa Coin Crate nhỏ và lớn |
| **Hiển thị đối thủ** | Ẩn Nametag & HP đối thủ; bật **Night Vision** vĩnh viễn suốt 3 vòng |
| **Khi mất kết nối** | Loại vòng hiện tại |

---

## Mục tiêu & Diễn biến vòng đấu

Các đội tiến vào từng phòng để đào **Coin Crate** bằng **Iron Pickaxe** và giao chiến bằng cung đóng băng. Không có sát thương PvP thông thường: mũi tên trúng đích đóng băng mục tiêu trong **30s** kèm hiệu ứng màn hình đóng băng của Vanilla Minecraft.

Các phòng vòng ngoài lần lượt tan chảy theo sóng đối xứng (cảnh báo trước bằng đèn/block chuyển màu, hiệu ứng hạt và hướng phòng, bao gồm cả vùng ngưỡng cửa). Cuối vòng, **Phòng Trung Tâm** thu bo về **0m** theo **Global Border Standard** (True Damage tăng 4 giai đoạn, cơ chế **No-Flinch** không giật hình). Thứ hạng ưu tiên theo **thứ tự bị loại**.

---

## Trang bị & Cơ chế Heater

Mỗi Player bắt đầu vòng đấu với:

- Đồng phục giáp da màu đội
- <img class="wiki-item-icon" src="./media/items/meltdown_bow.png" width="24" height="24" alt="Meltdown Bow"> **Meltdown Bow (Infinity)** và 1 **Arrow** (4 trạng thái kéo dây: <img class="wiki-item-icon" src="./media/items/meltdown_bow_pulling_0.png" width="24" height="24" alt="Pulling 0"> <img class="wiki-item-icon" src="./media/items/meltdown_bow_pulling_1.png" width="24" height="24" alt="Pulling 1"> <img class="wiki-item-icon" src="./media/items/meltdown_bow_pulling_2.png" width="24" height="24" alt="Pulling 2"> — *hỗ trợ bắn tap tầm gần, không bắt buộc kéo căng*)
- **Iron Pickaxe** để đào **Coin Crate** nhỏ <img class="wiki-item-icon" src="./media/blocks/gold_ore.png" width="22" height="22" alt="Gold Ore"> (+15 xu), lớn <img class="wiki-item-icon" src="./media/blocks/raw_gold_block.png" width="22" height="22" alt="Raw Gold Block"> (+35 xu) và phá **Heater** của đối thủ
- <img class="wiki-item-icon" src="./media/items/meltdown_heater.png" width="32" height="32" alt="Heater"> **1× Heater (Model 3D)** *(hiển thị đúng 3D cả khi cầm lẫn khi đặt trên sàn; tối đa giữ 1 Heater trong túi đồ mỗi lần; chỉ đặt được lên mặt sàn)*

### Quy tắc hoạt động của Heater

- **Thời gian & tầm rã đông:** Hoạt động trong **20s**, bán kính rã đông **5.5m**. Tiến độ rã đông tính từ `0%` đến `100%`: đứng sát Heater (≤ 2m) tăng **+10%/s** (rã đông sau khoảng **10s**); càng ra xa rìa 5.5m tốc độ giảm tuyến tính còn khoảng **7%/s** (~**14.3s**).
- **Hồi chiêu 20s:** Đồng hồ hồi chiêu chỉ bắt đầu đếm **sau khi Heater trước đó hết hiệu lực trên sàn** (hết 20s hoạt động, bị đối thủ phá bằng cúp, hoặc phòng bị tan chảy — tổng chu kỳ là **40s**), sau đó hệ thống tự cấp lại 1 Heater mới.
- **Vùng cấm đặt:** Heater trong phòng đã tan chảy tự động bị vô hiệu hóa và không thể đặt Heater mới vào phòng đã tan.
- **Sau khi rã đông thành công:** Hồi đầy **20 HP** và nhận **2s miễn đóng băng**.

> [!IMPORTANT]
> **Điều kiện loại kép của đội:** Một đội **chỉ** bị tính là đã bị loại khỏi vòng khi thỏa **đồng thời cả 2 điều kiện**:
> 1. Toàn bộ thành viên trong đội đều đang bị đóng băng; **và**
> 2. Không có bất kỳ **Heater** nào của đội đang hoạt động rã đông trực tiếp cho một thành viên trong tầm **5.5m**.

---

## Bảng tính điểm (xu cơ bản)

| Thành tích | Xu cơ bản | Áp dụng |
| :--- | :---: | :--- |
| Hạ gục (đóng băng loại) đối thủ | +45 | Cá nhân |
| Đào **Coin Crate** nhỏ | +15 | Cá nhân |
| Đào **Coin Crate** lớn | +35 | Cá nhân |

### Thưởng thứ hạng đội cuối vòng (xu cơ bản, tự co giãn khi dưới 10 đội)

| Hạng | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **Xu đội** | +240 | +195 | +160 | +130 | +105 | +85 | +65 | +45 | +25 | +10 |

*(Khi trận đấu có từ 4 đội trở xuống, số thùng vàng tại các phòng rìa không có đội được giảm hoặc khóa tương ứng.)*

---

## Chiến thuật & Lưu ý

- Mỗi Player chỉ mang được **1 Heater** với tổng chu kỳ tái sử dụng **40s**; hãy phân công luân phiên đặt Heater giữa các thành viên để luôn có ít nhất 1 Heater sẵn sàng khi đẩy vào **Phòng Trung Tâm**.
- Khi cứu đồng đội bị đóng băng, đặt **Heater** sát sau góc tường trong tầm **2m** để đạt tốc độ rã đông tối đa (**+10%/s**) và tránh bị địch canh bắn ngay lúc vừa rã đông.
- **Night Vision** duy trì xuyên suốt cả 3 vòng (kể cả sau khi rã đông và ở chế độ Spectator) và tự gỡ khi kết thúc trận.
