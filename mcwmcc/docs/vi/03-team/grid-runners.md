---
document_id: grid_runners
title: Grid Runners
category: Team
group: team
order: 2
status: active
last_updated: 2026-12-26
description: Trang bị Unbreakable, chi tiết 6 phòng thử thách phối hợp, bảng tính điểm chia đều đội và lưu ý của Grid Runners.
---

# Grid Runners

| Thông tin | Chi tiết |
| :--- | :--- |
| **Thể loại** | Đua vượt phòng phối hợp đồng đội (PvE / Giải đố / Parkour) |
| **Số vòng** | `1` đường đua gồm **`6` phòng liên tiếp** |
| **Thời lượng** | `300s` (`5` phút) |
| **Bản đồ** | Làn đua độc lập cho từng đội (cổng ngăn dùng **`RED_STAINED_GLASS`** đặc) |
| **Reconnect** | Tiếp tục tại phòng hiện tại (`RESUME_ACTIVE`) |
| **Hiển thị địch** | Bình thường |

---

## Mục tiêu & luật chơi

Các đội hoàn thành tuần tự `6` phòng thử thách trong làn riêng của mình. Cửa kính đỏ giữa hai phòng chỉ mở khi điều kiện hoàn thành của phòng hiện tại được thỏa mãn; hệ thống tự động dọn sạch toàn bộ quái còn sót của phòng cũ trước khi sang phòng tiếp theo.

---

## Trang bị mỗi thành viên (Unbreakable)

- Mũ & giày da màu đội, **`Iron Chestplate` (`Protection I`)**, **`Iron Leggings`**, **`Shield`** (tay phụ).
- **`Iron Sword` (`Sharpness II`)**, **`Bow` (`Power II + Infinity`)** + `1` mũi tên, **`Iron Pickaxe` (`Efficiency III`)**.
- **`16` Cooked Beef**, **`2` Golden Apple**.

---

## Chi tiết `6` phòng thử thách

| Phòng | Tên phòng | Yêu cầu hoàn thành |
| :---: | :--- | :--- |
| **1** | **Diệt Quái (`2` Đợt)** | Tiêu diệt `2` đợt quái (số lượng đợt `2` tự điều chỉnh theo sĩ số đội `2/3/4` người). |
| **2** | **Bắn Bia Phối Hợp** | Bắn trúng **`8` bia mục tiêu** dưới áp lực `2` xạ thủ; `2` bia trên cao được bọc kính đỏ `5` mặt, bắt buộc phối hợp **đĩa áp lực** (`1.5s`/`8s`) để mở. Bia đã bắn trúng chuyển sang màu xanh. |
| **3** | **Mê Cung Công Tắc** | Tìm và gạt **`5` cần gạt ẩn** (vị trí ngẫu nhiên hóa theo **chung `1` seed** cho mọi làn mỗi trận; cần gạt khóa sau khi bật `ON`) rồi kích hoạt **cần gạt tổng (Master)** dưới sự truy cản của `2` quái tuần tra. |
| **4** | **Parkour Đồng Đội** | Vượt parkour dung nham so le (có cầu hỗ trợ tồn tại **`5s`**, hồi chiêu **`10s`**). Yêu cầu **`100%` thành viên đang online** chạm bệ đích. |
| **5** | **Khai Mỏ Áp Lực** | Khai thác đủ số block quặng mục tiêu (<img class="wiki-item-icon" src="./media/blocks/gold_ore.png" width="20" height="20" alt="gold_ore"> <img class="wiki-item-icon" src="./media/blocks/deepslate_gold_ore.png" width="20" height="20" alt="deepslate_gold_ore"> <img class="wiki-item-icon" src="./media/blocks/raw_gold_block.png" width="20" height="20" alt="raw_gold_block">) trong khi chống trả **Guardians** và đợt tiếp viện (số quặng & quái tự điều chỉnh theo sĩ số đội). |
| **6** | **Vượt Chướng Ngại** | Chạy qua bệ Slime, hố dung nham và `2` **Gatekeepers** để về đích. Yêu cầu **`100%` thành viên đang online** chạm vùng đích. |

---

## Hệ thống tính điểm (xu cơ bản, chia đều đội)

- **Thưởng qua `5` phòng đầu** (hạng `1 -> 10`, tự co giãn theo số đội): **`120 / 105 / 90 / 75 / 60 / 50 / 40 / 30 / 20 / 15` xu**.
- **Thưởng về đích Phòng `6`** (hạng `1 -> 10`, tự co giãn theo số đội): **`450 / 385 / 325 / 270 / 220 / 175 / 135 / 100 / 75 / 50` xu**.
- Đội chưa về đích khi hết `300s` (**DNF**) vẫn nhận điểm tiến độ tương ứng với phòng đã vượt.

---

## Lưu ý

- PvP bị tắt hoàn toàn; người chơi tử nạn trong phòng được hồi sinh tại đầu phòng hiện tại.
- Nếu thành viên cuối cùng chưa chạm đích ở Phòng `4` hoặc Phòng `6` bị mất kết nối, hệ thống kiểm tra lại ngay và tự động mở cửa/công nhận hoàn thành để tránh treo đội.
- Đánh quái trong các phòng không rơi vật phẩm rác hay XP.
