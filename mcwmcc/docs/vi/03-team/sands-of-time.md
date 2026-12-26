---
document_id: sands_of_time
title: Sands of Time
category: Team
group: team
order: 1
status: active
last_updated: 2026-12-26
description: Hầm ngục MCC 31 riêng từng đội, đồng hồ độc lập (trần 180s / 600s), 99 Sand, 24 Rusty Keys, Spawner Hybrid và Combat Room Lockdown.
---

# Sands of Time

| Thông tin | Chi tiết |
| :--- | :--- |
| **Thể loại** | Thám hiểm hầm ngục phối hợp đội (PvE / Quản lý thời gian) |
| **Số vòng** | `1` trận duy nhất |
| **Thời lượng** | Đồng hồ riêng mỗi đội: khởi đầu **`120s`** (đội `<= 2` người: **`150s`**); **`+10s`/Cát** (đội `<= 2` người: **`+13s`**); **Hourglass Cap `180s`**; **Hard Match Cap `600s` (`10` phút)** |
| **Bản đồ** | **Hầm ngục riêng biệt từng đội (Instanced)** dựng theo sơ đồ **MCC 31** (`sands_of_time_<slot>`, cách nhau `360` block theo trục Z, pre-gen sẵn `4` bản sao, build thêm khi `5-10` đội) |
| **Reconnect** | Loại cả trận (`ELIMINATE_MATCH`) |
| **Hiển thị địch** | Ẩn Nametag & HP đội khác; **Night Vision vĩnh viễn** |

---

## Mục tiêu & luật chơi

Mỗi đội sở hữu một bản đồ hầm ngục và đồng hồ cát **hoàn toàn độc lập**. Các thành viên thu thập xu, cát và chìa khóa từ `4` nhánh hầm ngục, sau đó gửi xu tại tượng Nhân Sư hoặc thoát qua Cổng Thoát trước khi đồng hồ cát của đội chạm `0s` (hoặc đạt giới hạn tối đa `10` phút). Khi hết giờ, người chơi vẫn còn bên trong bị nhốt và mất toàn bộ số xu chưa gửi/chưa thoát.

---

## Trang bị khởi đầu

- **`Iron Chestplate`** + đồng phục da màu đội.
- **`Iron Sword`**, **`Iron Pickaxe`**, **`Bow` + `16` mũi tên**.
- **`16` Cooked Beef**, **`32` Torch**.

---

## Bố cục Hub (`35x35`) & sơ đồ MCC 31

Hub trung tâm có hào nước tròn, `4` cầu chéo và `3` công trình chính kèm Hologram hướng dẫn:

- **Đồng Hồ Cát (Giữa Hub):** cầm Cát nhấn **chuột phải** để bỏ **từng viên một** (không tự hút khi đi ngang). Đồng hồ cát nạp lại được liên tục mỗi khi còn dưới trần **`180s`**.
- **Sphinx Altar (Tượng Nhân Sư):** nộp xu đang mang để bảo toàn sớm; bị thu phí **`20%`**.
- **Exit Portal (Cổng Thoát):** **đứng giữ `2.5s`** để xác nhận thoát an toàn và giữ **`100%` xu đang mang** (hiển thị thanh tiến trình và cảnh báo riêng nếu đang cầm chìa khóa).
- **Lồng Kính & Bệ Emerald:** nơi giam giữ đồng đội bị hạ gục; dùng **`1` Cát** tại bệ Emerald để giải cứu.

Toàn bộ hầm ngục chứa đúng **`99` Sand** và **`24` Rusty Keys** phân bổ theo chuẩn MCC 31 qua `6` khu vực (`HUB`: `20` Sand / `17` Rusty Keys, `HUB_SIDE`: `8` Sand, `RED_PATH`: `14` Sand / `1` Rusty Key, `BLUE_PATH`: `27` Sand / `3` Rusty Keys, `GOLD_PATH`: `14` Sand, `SOUTH_PATH`: `16` Sand / `3` Rusty Keys).

---

## Cơ chế đặc thù trong hầm ngục

- **`4` Phòng Vault & Chìa Khóa:**
  - <img class="wiki-item-icon" src="./media/items/sot_key_blue.png" width="26" height="26" alt="sot_key_blue"> `Blue Vault Key` (`mcc:sot_key_blue`), <img class="wiki-item-icon" src="./media/items/sot_key_red.png" width="26" height="26" alt="sot_key_red"> `Red Vault Key` (`mcc:sot_key_red`), <img class="wiki-item-icon" src="./media/items/sot_key_green.png" width="26" height="26" alt="sot_key_green"> `Green Vault Key` (`mcc:sot_key_green`): mở Vault nhận **`+180` xu**.
  - <img class="wiki-item-icon" src="./media/items/sot_key_gold.png" width="26" height="26" alt="sot_key_gold"> **`Gold Vault Key`** (`mcc:sot_key_gold`): mở Gold Vault nhận **`+350` xu**.
  - <img class="wiki-item-icon" src="./media/items/sot_key_rusty.png" width="26" height="26" alt="sot_key_rusty"> **`Rusty Key`** (`mcc:sot_key_rusty`): mở các **Cửa Gỉ Sét (`Rusty Door`)** trong hầm ngục (giữ texture mới cả khi rơi thành stack trên sàn).
- **Cơ chế cổng & câu đố:** hỗ trợ đầy đủ `Rusty Key / Rusty Door`, `Sand Sacrifice` (`1` Cát), `Red Key Target Puzzle`, `Lever Gate`, **cầu thang Piston 2 tầng** (`hub_piston_puzzle_tower`), **kho vàng 2 công tắc** (`hub_piston_puzzle`), **kho báu bí mật mở bằng công tắc** (`hub_sw_water`, `blue_creeper_lever`, `blue_south_cross`), `Piston Parkour`, `Water Tower`, `Door Maze`, `Trapdoor`, `Cracked Wall`, cầu thang xoắn có thang hướng `EAST`, và quái rơi từ trần `Z(o)`. Tất cả công tắc đều có Hologram chỉ dẫn và tự động bật trạng thái khi kích hoạt.
- **Spawner Hybrid (gỡ được bằng Đuốc):** quái xuất hiện khi người chơi tiến vào phòng; riêng các phòng `red_mob_pit`, `south_mob_pit` và `gold_dark_chamber` có **Spawner sinh thêm tối đa `2` đợt mỗi `12s`** (chỉ kích hoạt khi có người chơi đang hoạt động ở trong chính phòng đó) - đặt `TORCH` / `WALL_TORCH` trong bán kính **`2` block** sẽ vô hiệu hóa Spawner.
- **Khóa Cổng Phòng Quái (Combat Room Lockdown):** khi quái xuất hiện trong phòng (từ lượt vào phòng, bẫy Tripwire trong phòng, hoặc đợt Spawner) **và có ít nhất `1` người chơi đang hoạt động ở rõ trong phòng** (cách ngưỡng cửa `>= 1.6` block), toàn bộ cổng nối của phòng đó bị khóa kín bằng **`RED_STAINED_GLASS`** không thể phá/mở tương tác và chặn di chuyển thoát ra ngoài cho đến khi toàn bộ quái trong phòng bị tiêu diệt (hoặc Creeper tự nổ chết; `Magma Cube` không tách nhỏ). Khi phòng được dọn sạch, toàn bộ cổng được khôi phục nguyên trạng trước khi khóa (bao gồm cả `Rusty Door`, `Cracked Wall`, `Trapdoor` chưa mở).
- **Khối vàng / đống xu trong hầm ngục** *(có texture riêng cả khi đặt lẫn khi rơi)*: <img class="wiki-item-icon" src="./media/blocks/gold_ore.png" width="22" height="22" alt="gold_ore"> **`GOLD_ORE` (`+15` xu)**, <img class="wiki-item-icon" src="./media/blocks/deepslate_gold_ore.png" width="22" height="22" alt="deepslate_gold_ore"> **`DEEPSLATE_GOLD_ORE` (`+30` xu)**, <img class="wiki-item-icon" src="./media/blocks/raw_gold_block.png" width="22" height="22" alt="raw_gold_block"> **`RAW_GOLD_BLOCK` (`+50` xu)**.
- **Bảo toàn vật phẩm & Túi Xu Rơi:**
  - Khi người chơi tử nạn/bị giam/thoát mạng, **`Vault Key`, `Rusty Key` và `Sand`** được đặt lại ở **sàn khô an toàn** (tránh rơi xuống dung nham Hầm Bắc tại `y/y-1/y-2`).
  - Tử nạn bị phạt **`20%`** xu đang mang và rơi lại <img class="wiki-item-icon" src="./media/items/sot_coin_bag.png" width="26" height="26" alt="sot_coin_bag"> **`Túi Xu Rơi` (`80%`, `GOLD_INGOT`, `mcc:sot_coin_bag`)** - **chỉ đồng đội cùng phe** mới nhặt được.
- **Sửa lỗi bẫy Silverfish, Dispenser & Dung nham:**
  - Dây bẫy `TRIPWIRE` (`String`) sinh **Silverfish** tự **biến mất ngay sau khi dẫm trúng** (tránh spawn lặp vô hạn); **`DISPENSER`** bắn mũi tên có thể bị **phá bằng cúp**.
  - Nếu toàn bộ người chơi trong một phòng đang bị khóa đều bị hạ/mất kết nối, **cổng phòng tự động mở lại và xóa toàn bộ quái (reset sạch phòng)**.
  - Đứng trên dung nham không còn bị khựng/đóng băng vị trí.
- **Chia đều xu đội (`awardTeamSplit`):** toàn bộ xu nộp tại Sphinx Altar hoặc thoát qua Exit Portal được chia đều vào điểm cá nhân của cả đội (bao gồm người canh đồng hồ cát).

---

## Lưu ý

- **Night Vision vĩnh viễn** (không hạt) luôn bật suốt trận (bao gồm sau khi được giải cứu khỏi lồng, khi reconnect và ở chế độ Spectator) và gỡ sạch khi kết thúc trận.
- PvP bị tắt hoàn toàn; người chơi chỉ được phá/đặt đúng các block tài nguyên và đuốc theo quy định.
- Đánh quái vật không rơi vật phẩm rác hay XP (chỉ cộng xu thưởng theo loại quái).
- Lượt chơi riêng của một đội tự động kết thúc ngay khi toàn bộ thành viên đội đã thoát, bị giam hoặc bị loại.
- Độ đói (`Hunger`) được **bật** trong Sands of Time.
- Nếu toàn bộ người chơi đang ở trong phòng bị giam/mất kết nối, khóa cổng chiến đấu tự động mở để tránh kẹt bản đồ và sẽ khóa lại nếu người chơi khác bước vào khi quái vẫn còn sống.
- Trong phòng `Vault`, quái chỉ sinh ra ở tiền sảnh phía cửa vào (không sinh ra phía sau cửa Vault đang khóa).
