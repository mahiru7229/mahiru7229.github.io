---
title: Decision Dome & Power-ups
category: Tổng quan
group: overview
order: 3
description: Cơ chế bỏ phiếu Decision Dome 30 giây, sàn bầu chọn động 2–12 ô và tác dụng chi tiết của 5 Power-up từ Game 2 trở đi.
---

# Decision Dome & Power-ups

Trước mỗi minigame trong giải đấu, các đội tập trung tại **Decision Dome** để bỏ phiếu quyết định trò chơi tiếp theo. Ngoài chế độ bầu chọn tại Decision Dome, Admin có thể chuyển sang chế độ chọn game ngẫu nhiên (**Random**).

---

## Cơ chế bỏ phiếu (30s)

- **Sàn bầu chọn động (2–12 ô):** Mỗi vòng, mặt sàn tự động vẽ lại theo đúng số minigame ứng viên bằng bảng 12 màu **Concrete** phân biệt kèm vách kính trắng ngăn ô cao 2 block. Hologram phía trên từng ô hiển thị tên game, nhóm, tổng số phiếu và tô nổi game đang dẫn đầu.
- **Bảo vệ khán đài:** Khu vực khán đài có lan can mép trong cao 1.5 block (chặn nhảy xuống sàn nhưng giữ tầm nhìn thoáng) và tường kính mép ngoài cao 3 block. Player rơi ra ngoài khán đài hoặc dưới Y = 50 được tự động đưa về khán đài đội (hoặc quay lại bể **Dunk Tank** nếu đang chịu hiệu ứng Dunk).
- **Voting Egg & gà phiếu bầu:** <img class="wiki-item-icon" src="./media/items/dome_vote_egg.png" width="24" height="24" alt="Voting Egg"> Mỗi Player nhận **1 Voting Egg** để ném vào ô game muốn chọn. Trứng rơi trúng lan can, khán đài, đồng đội hoặc ra ngoài sàn được **tự động hoàn trả** kèm thông báo ActionBar. Gà phiếu bầu đứng yên, tắt va chạm, không đẻ trứng tự nhiên và luôn được giữ trong phạm vi ô hợp lệ.
- **Rút ngắn tự động xuống 5s cuối:** Khi toàn bộ Player online có đội đã ném xong **Voting Egg** và sử dụng hết **Power-up**, đồng hồ tự động rút xuống **5s** cuối để chốt kết quả.
- **Tổng kết & chuyển cảnh (3s):** Khi kết thúc, hệ thống công bố Top 3 game nhiều phiếu nhất (ghi chú rõ nếu có quay bốc thăm khi hòa), giải phóng mọi Player đang bị Dunk, xóa toàn bộ vật phẩm bầu chọn/power-up (giữ đồng phục đội) rồi đếm ngược **3s** trước khi dịch chuyển vào đấu trường.

---

## Hệ thống 5 Power-ups

Bắt đầu từ **Game 2** trở đi, các Power-up được phát ngẫu nhiên vào Decision Dome với ưu tiên dành cho **các đội đang xếp hạng thấp** trên bảng xếp hạng tổng, giúp tăng cơ hội lật ngược thế trận.

| Power-up | Vật phẩm | Hiệu ứng trong Decision Dome |
| :--- | :--- | :--- |
| **Mega Chicken Egg** | <img class="wiki-item-icon" src="./media/items/dome_mega_chicken.png" width="24" height="24" alt="Mega Chicken Egg"> `Egg` | Triệu hồi gà kích thước `2×` có giá trị **3 phiếu** cho ô được ném trúng. Ném ra ngoài sàn được tự động hoàn trả. |
| **Chicken Swap** | <img class="wiki-item-icon" src="./media/items/dome_chicken_swap.png" width="24" height="24" alt="Chicken Swap"> `Blaze Rod` | Hoán đổi toàn bộ gà giữa **2 ô ngẫu nhiên đang có gà**. Nếu chưa có đủ 2 ô có gà, vật phẩm không bị trừ. |
| **Chicken Crossbow** | `Crossbow` + 5 `Arrow` | Bắn xóa gà bầu chọn của đối thủ (hiện hiệu ứng khói và thông báo khi bắn hạ **Mega Chicken** `-3` phiếu). Mũi tên bắn hụt tự biến mất và không nhặt lại được. |
| **Dunk Tank** | <img class="wiki-item-icon" src="./media/items/dome_dunk_tank.png" width="24" height="24" alt="Dunk Tank"> `Water Bucket` | Đưa ngẫu nhiên **1 đội đối thủ** vào bể kính có nước trong **5s** (khóa tương tác trong lúc bị Dunk; hết giờ tự trả về khán đài đội đó). Nếu không có đội đối thủ online, vật phẩm không bị trừ. |
| **Firebomb** | <img class="wiki-item-icon" src="./media/items/dome_firebomb.png" width="24" height="24" alt="Firebomb"> `Fire Charge` | Phóng cầu lửa đẩy văng gà trong bán kính **9 block** sang các ô lân cận và tính lại phiếu theo vị trí mới. Không phá hoặc đốt block và người chơi không thể đánh bật cầu lửa. |

> [!TIP]
> Sử dụng **Chicken Swap** hoặc **Firebomb** vào khoảng **5–8 giây cuối** để đối thủ không kịp phản ứng bằng **Voting Egg** hoặc **Chicken Crossbow**.
