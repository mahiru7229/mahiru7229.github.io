---
document_id: sands_of_time
title: Sands of Time
category: Team
group: team
order: 1
status: active
last_updated: 2026-12-26
description: Hầm ngục MCC 31 riêng từng đội, đồng hồ độc lập (trần 180s / 600s), 99 Sand, 24 Rusty Keys, phòng Vault, giải đố và khóa cổng phòng quái.
---

# Sands of Time

| Thông tin | Chi tiết |
| :--- | :--- |
| **Thể loại** | Thám hiểm hầm ngục phối hợp đội (PvE / Quản lý thời gian) |
| **Số vòng** | `1` trận duy nhất |
| **Thời lượng** | Đồng hồ riêng mỗi đội: khởi đầu **`120s`** (đội `<= 2` người: **`150s`**); **`+10s`/Cát** (đội `<= 2` người: **`+13s`**); **Hourglass Cap `180s`**; **Hard Match Cap `600s` (`10` phút)** |
| **Bản đồ** | **Hầm ngục riêng biệt từng đội** dựng theo sơ đồ **MCC 31** |
| **Reconnect** | Loại khỏi cả trận |
| **Hiển thị địch** | Ẩn Nametag & HP đội khác; **Night Vision vĩnh viễn** |

---

## Mục tiêu & luật chơi

Mỗi đội sở hữu một bản đồ hầm ngục và đồng hồ cát độc lập. Các thành viên thu thập xu, cát và chìa khóa từ `4` nhánh hầm ngục, sau đó gửi xu tại tượng Nhân Sư (**Sphinx Altar**) hoặc thoát qua **Exit Portal** trước khi đồng hồ cát chạm `0s` (hoặc giới hạn tối đa `10` phút). Khi hết giờ, người chơi vẫn còn bên trong bị nhốt và mất toàn bộ xu chưa gửi.

---

## Trang bị khởi đầu

- **Iron Chestplate** + giáp da màu đội.
- **Iron Sword**, **Iron Pickaxe**, **Bow + `16` mũi tên**.
- **`16` Cooked Beef**, **`32` Đuốc (Torches)**.

---

## Bố cục Hub (`35x35`) & sơ đồ MCC 31

Hub trung tâm có hào nước tròn, `4` cầu chéo và `3` công trình chính kèm Hologram hướng dẫn:

- **Đồng Hồ Cát (Giữa Hub):** Cầm Cát nhấn **chuột phải** để bỏ **từng viên một**. Luôn nạp thêm được bất kỳ lúc nào khi dưới trần **`180s`**.
- **Sphinx Altar (Tượng Nhân Sư):** Nộp xu sớm để bảo toàn; thu phí **`20%`**.
- **Exit Portal (Cổng Thoát):** **Đứng giữ `2.5s`** để thoát an toàn và giữ **`100%` xu đang mang** (hiện thanh tiến trình và cảnh báo riêng nếu đang cầm chìa khóa).
- **Lồng Kính & Bệ Emerald:** Nơi giam đồng đội bị hạ; dùng **`1` Cát** tại bệ Emerald để giải cứu.

Toàn bộ hầm ngục chứa **`99` Sand** và **`24` Rusty Keys** phân bổ qua `6` khu vực:

| Khu vực | Sand | Rusty Keys |
| :--- | :---: | :---: |
| **Hub** | `20` | `17` |
| **Hub Side** | `8` | `0` |
| **Red Path** | `14` | `1` |
| **Blue Path** | `27` | `3` |
| **Gold Path** | `14` | `0` |
| **South Path** | `16` | `3` |

---

## Cơ chế đặc thù trong hầm ngục

- **`4` Phòng Vault & Chìa Khóa:**
  - <img class="wiki-item-icon" src="./media/items/sot_key_blue.png" width="26" height="26" alt="sot_key_blue"> **Blue Vault Key**, <img class="wiki-item-icon" src="./media/items/sot_key_red.png" width="26" height="26" alt="sot_key_red"> **Red Vault Key**, <img class="wiki-item-icon" src="./media/items/sot_key_green.png" width="26" height="26" alt="sot_key_green"> **Green Vault Key**: Mở Vault tương ứng nhận **`+180` xu**.
  - <img class="wiki-item-icon" src="./media/items/sot_key_gold.png" width="26" height="26" alt="sot_key_gold"> **Gold Vault Key**: Mở Gold Vault nhận **`+350` xu**.
  - <img class="wiki-item-icon" src="./media/items/sot_key_rusty.png" width="26" height="26" alt="sot_key_rusty"> **Rusty Key**: Mở các **Cửa Gỉ Sét (Rusty Door)** trong hầm ngục.
- **Cổng & câu đố:** Gồm cửa Rusty Door, cổng hiến Cát (`1` Cát), giải đố bắn bia chìa Đỏ, cổng cần gạt, cầu thang Piston 2 tầng, kho vàng 2 công tắc, kho báu bí mật mở bằng công tắc, Piston Parkour, Water Tower, Door Maze, Trapdoor, Cracked Wall, cầu thang xoắn có thang và quái rơi từ trần. Mọi công tắc đều có Hologram chỉ dẫn và đổi trạng thái khi kích hoạt.
- **Spawner (tắt bằng Đuốc):** Quái sinh ra khi bước vào phòng; riêng các hố quái sâu và phòng tối có Spawner sinh thêm tối đa `2` đợt mỗi **`12s`** khi có người chơi đang ở trong phòng. Đặt Đuốc trong bán kính **`2` block** sẽ vô hiệu hóa Spawner.
- **Khóa cổng phòng quái (Combat Room Lockdown):** Khi quái xuất hiện trong phòng có người chơi đang đứng bên trong, mọi cửa nối bị khóa bằng kính đỏ không thể phá hoặc mở cho đến khi toàn bộ quái trong phòng bị hạ (hoặc Creeper tự nổ; Magma Cube không tách nhỏ). Khi dọn sạch phòng, các cửa trở về đúng trạng thái trước khi khóa (gồm cả Rusty Door, Cracked Wall và Trapdoor chưa mở).
- **Đống xu / khối vàng:** <img class="wiki-item-icon" src="./media/blocks/gold_ore.png" width="22" height="22" alt="gold_ore"> **Nhỏ (`+15` xu)**, <img class="wiki-item-icon" src="./media/blocks/deepslate_gold_ore.png" width="22" height="22" alt="deepslate_gold_ore"> **Trung bình (`+30` xu)**, <img class="wiki-item-icon" src="./media/blocks/raw_gold_block.png" width="22" height="22" alt="raw_gold_block"> **Lớn (`+50` xu)**.
- **Bảo toàn vật phẩm & Túi Xu Rơi:**
  - Khi tử nạn, bị giam hoặc mất kết nối, **Vault Key, Rusty Key và Sand** được đưa về nền sàn khô gần đó để tránh rơi xuống dung nham.
  - Tử nạn bị trừ **`20%`** xu đang mang và rơi ra <img class="wiki-item-icon" src="./media/items/sot_coin_bag.png" width="26" height="26" alt="sot_coin_bag"> **Túi Xu Rơi (`80%`)** - **chỉ đồng đội** mới nhặt được.
- **Bẫy & đặt lại phòng:** Dây bẫy Silverfish biến mất ngay sau khi kích hoạt một lần; máy bắn tên (Dispenser) có thể phá bằng cúp. Nếu toàn bộ người chơi trong một phòng đang bị khóa đều bị hạ hoặc mất kết nối, cửa phòng tự động mở lại và dọn sạch quái còn sót.
- **Chia đều xu đội:** Toàn bộ xu nộp tại Sphinx Altar hoặc thoát qua Exit Portal được chia đều vào điểm cá nhân của cả đội (kể cả người canh đồng hồ cát).

---

## Lưu ý

- **Night Vision vĩnh viễn** (không hạt) bật suốt trận (gồm sau khi giải cứu khỏi lồng, khi reconnect và khi xem khán giả) và gỡ sạch khi kết thúc trận.
- PvP bị tắt hoàn toàn; người chơi chỉ được phá hoặc đặt các block tài nguyên và đuốc theo quy định.
- Đánh quái vật không rơi vật phẩm rác hay XP (chỉ cộng xu thưởng theo loại quái).
- Lượt chơi của một đội kết thúc ngay khi toàn bộ thành viên đã thoát, bị giam hoặc bị loại.
- Độ đói (**Hunger**) được **bật** trong Sands of Time.
- Trong phòng Vault, quái chỉ sinh ra ở tiền sảnh cửa vào (không sinh ra phía sau cửa Vault đang khóa).
