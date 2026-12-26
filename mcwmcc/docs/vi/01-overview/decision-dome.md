---
document_id: decision_dome
title: Decision Dome & Power-ups
category: Tổng quan
group: overview
order: 3
status: active
last_updated: 2026-12-26
description: Cơ chế bỏ phiếu Decision Dome 30 giây, sàn bầu chọn động 2-12 ô, Voting Egg, 5 Power-ups và tổng kết.
---

# Decision Dome & Power-ups

Trước mỗi minigame trong giải đấu, các đội tập trung tại **Decision Dome** để bỏ phiếu chọn trò chơi tiếp theo (trừ khi Admin chuyển sang chế độ **Random**).

---

## Cơ chế bỏ phiếu (`30s`)

- **Thời lượng:** mặc định **`30s`**.
- **Sàn bầu chọn động (`2-12` ô):** mỗi vòng, mặt sàn và vách kính ngăn ô (`WHITE_STAINED_GLASS_PANE` cao `2` block) tự động vẽ lại theo đúng số game ứng viên bằng bảng `12` màu bê tông phân biệt; Hologram phía trên từng ô hiển thị tên game, nhóm, số phiếu và tô nổi game đang dẫn đầu.
- **Bảo vệ sân đấu:** khán đài có lan can mép trong cao `1.5` block (`POLISHED_BLACKSTONE_BRICK_WALL`, chặn nhảy xuống sàn nhưng không che tầm nhìn) và tường kính mép ngoài cao `3` block (`LIGHT_GRAY_STAINED_GLASS`). Người chơi rơi ra ngoài phạm vi khán đài hoặc dưới `Y = 50` được tự động đưa về khán đài đội (hoặc bể `Dunk Tank` nếu đang bị Dunk).
- **Trứng bầu chọn (`Voting Egg`) & gà bầu chọn:**
  - <img class="wiki-item-icon" src="./media/items/dome_vote_egg.png" width="28" height="28" alt="dome_vote_egg"> Mỗi người chơi thi đấu nhận **`1` Voting Egg** (`mcc:dome_vote_egg`) để ném vào ô game muốn chọn.
  - Trứng rơi trúng lan can, khán đài, đồng đội hoặc ra ngoài bán kính sàn bầu chọn **tự động hoàn trả** về túi đồ kèm thông báo ActionBar.
  - Gà bầu chọn bị tắt va chạm (`collidable = false`), khóa tốc độ di chuyển (`0`), chặn đẻ trứng tự nhiên và được kẹp trong vùng sàn hợp lệ (`3.6` đến `radius - 1.5`) để vị trí hiển thị luôn khớp với số phiếu được tính.
- **Rút ngắn thời gian tự động:** khi toàn bộ người chơi online có đội đã ném xong Voting Egg **và** không còn giữ Power-up chưa sử dụng, đồng hồ tự động rút xuống **`5s`** cuối để chốt kết quả.
- **Tổng kết & khóa túi đồ:** khi kết thúc, hệ thống cập nhật lại vị trí toàn bộ gà, công bố Top `3` game nhiều phiếu nhất (ghi chú rõ nếu có quay tie-break khi hòa), giải phóng mọi người đang bị Dunk và **xóa toàn bộ vật phẩm bầu chọn/power-up** (giữ đồng phục đội) trước cửa sổ `3s` chờ teleport.

---

## 5 Power-ups

Phát từ ván thứ **`2`** trở đi, ưu tiên các đội đang xếp hạng thấp.

| Icon | Power-up | Vật phẩm | Cơ chế |
| :---: | :--- | :--- | :--- |
| <img class="wiki-item-icon" src="./media/items/dome_mega_chicken.png" width="28" height="28" alt="dome_mega_chicken"> | **Mega Chicken Egg** | `EGG` (`mcc:dome_mega_chicken`) | Triệu hồi gà kích thước `2x` có giá trị **`3` phiếu**. Ném ra ngoài sàn được tự động hoàn trả. |
| <img class="wiki-item-icon" src="./media/items/dome_chicken_swap.png" width="28" height="28" alt="dome_chicken_swap"> | **Chicken Swap** | `BLAZE_ROD` (`mcc:dome_chicken_swap`) | Hoán đổi toàn bộ gà giữa `2` ô ngẫu nhiên đang có gà. Nếu chưa có đủ `2` ô có gà, vật phẩm **không bị trừ**. |
| `CROSSBOW` | **Chicken Crossbow** | `CROSSBOW` + `5` mũi tên *(vanilla)* | Bắn xóa gà bầu chọn (hiện hiệu ứng hạt khói và phát thông báo khi bắn hạ Mega Chicken `-3` phiếu). Tên hụt tự biến mất và không nhặt lại được. |
| <img class="wiki-item-icon" src="./media/items/dome_dunk_tank.png" width="28" height="28" alt="dome_dunk_tank"> | **Dunk Tank** | `WATER_BUCKET` (`mcc:dome_dunk_tank`) | Đưa ngẫu nhiên `1` đội đối thủ vào bể kính có nước trong **`5s`** (khóa tương tác trong thời gian bị Dunk; hết giờ tự trả về đúng khán đài đội đó). Nếu không có đội đối thủ online, vật phẩm **không bị trừ**. |
| <img class="wiki-item-icon" src="./media/items/dome_firebomb.png" width="28" height="28" alt="dome_firebomb"> | **Firebomb** | `FIRE_CHARGE` (`mcc:dome_firebomb`) | Phóng cầu lửa đẩy văng gà trong bán kính `9m` sang các ô lân cận và tính lại phiếu theo vị trí mới. Không phá hoặc đốt block; người chơi không thể đánh bật cầu lửa. |
