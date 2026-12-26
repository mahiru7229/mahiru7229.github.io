---
document_id: hole_in_the_wall
title: Hole in the Wall
category: Movement
group: movement
order: 3
status: active
last_updated: 2026-12-26
description: 3 bản đồ (Classic, Beach, Medieval), 15 loại tường, 4 cấp độ khó, 15 Traps & Tricks, Shift Crawl, Shift + Space nhảy 1 block và tính điểm.
---

# Hole in the Wall

| Thông tin | Chi tiết |
| :--- | :--- |
| **Thể loại** | Sinh tồn né tường trượt phản xạ |
| **Số vòng** | `3` vòng |
| **Thời lượng** | `160s`/vòng + `8s` nghỉ giữa vòng + `5s` đếm ngược |
| **Bản đồ** | Xoay vòng ngẫu nhiên **`3` bản đồ** (**Classic**, **Beach**, **Medieval**), nền sàn `13x13` lơ lửng |
| **Reconnect** | Loại khỏi vòng hiện tại |
| **Hiển thị địch** | **Visibility Boots** (mặc định **Chỉ đồng đội**); tự tạm hiện toàn bộ người chơi khi kích hoạt Item Trap có tương tác PvP |

---

## Mục tiêu & luật chơi

Các bức tường có khoét lỗ trượt ngang qua sàn từ nhiều hướng với tốc độ và độ khó tăng dần. Di chuyển, nhảy (**Jump Boost II**) hoặc bò để lọt qua lỗ trống và trụ lại trên sàn. Mọi người chơi **sống sót hết `160s`** đều nhận **đủ thưởng Top 1**.

---

## Bản đồ xoay vòng

- **Classic:** Sàn vuông `13x13` phân vành màu (Lime, Yellow, Orange, Quartz). Trap riêng: **Sticky Shoes**.
- **Beach:** Sàn gỗ và cát hình bát giác vát góc đặt trên mặt nước trang trí dưới ngưỡng rơi.
- **Medieval:** Sàn đá cổ `4` cánh chữ thập; tại mốc **`80s`**, đường nối chữ thập ngoài cảnh báo và sụp xuống.

---

## Hệ thống `15` loại tường

- Mỗi vòng khởi đầu với **`3` loại tường** (Standard, Sike và `1` loại Normal ngẫu nhiên). Tại mốc **`50s`** mở khóa loại Normal thứ `4`; tại **`105s`** mở khóa loại thứ `5` (có thể là Special). Có **`10%`** khả năng xuất hiện vòng **Showdown** (chỉ Standard + `1` loại Normal xuyên suốt vòng).
- **Nhóm Default (`2`):**
  - **Standard:** Trượt đều qua sàn.
  - **Sike** (kính màu hồng tím): Luôn xuất hiện cặp cùng một tường thật từ hướng khác; dừng sát mép sàn rồi **`50%` biến mất** hoặc **`50%` chờ sàn trống** rồi tiếp tục trượt qua.
- **Nhóm Normal (`10`):** **Dance** (bước lùi ngẫu nhiên `2-3` nhịp), **Dash** (tăng tốc đột ngột `4` bước), **Ender** (dịch chuyển sang phía đối diện khi chạm mép sàn), **Ghost** (kính xám tối, đi xuyên qua không đẩy), **Returning** (trượt hết sàn rồi đổi hướng quay lại màu vàng), **Rush** (lao nhanh tới mép sàn rồi giảm tốc), **Sandwich** (cặp `2` tường đối diện đâm vào nhau ở tâm sàn rồi tan), **Trick** (tăng tốc sát mép rồi vỡ trước khi đẩy), **Waltz** (nhịp `3/4`: `2` bước nhanh, `1` bước nghỉ), **Warp** (chờ rồi dịch chuyển thẳng tới mép sàn).
- **Nhóm Special (`3`):** **Hidden** (ẩn hình khi tiến lại, chỉ phát âm thanh piston cho tới sát mép sàn), **Possessed** (xoay vòng `2-4` hướng rồi mới lao vào), **Bulldoze** (đâm vỡ tường đang đi ngược chiều).

---

## Phân tầng độ khó & thu hẹp sàn

| Mốc thời gian | Cấp độ khó | Khoảng cách spawn tường | Nhịp Trap |
| :--- | :---: | :---: | :---: |
| `0-35s` | **Easy** | `16` block | `25s` (`0-45s`) |
| `35-75s` | **Medium** | `15` block | `18s` (`45-85s`) |
| `75-115s` | **Hard** | `14` block | `12s` (`85-120s`) |
| `115-160s` | **Extreme** | `13` block | `8s` (`120s+`) |

- Sàn thu hẹp lần lượt tại mốc **`40s` (`11x11`)**, **`80s` (`9x9`)**, **`115s` (`7x7`)** và bắt đầu nứt ô ngẫu nhiên từ **`120s+`**.
- Tối đa **`2` tường** đồng thời (trừ cặp Sandwich), luôn lọc theo cấp độ khó và đảm bảo có **ít nhất `1` lỗ trống nằm trọn trong bán kính sàn hiện tại**.

---

## Hệ thống `15` Traps & Tricks

Kích hoạt từ **`12s`** đến trước **`8s`** cuối vòng; mọi Trap đều gây **`0` sát thương máu**:

- **Movement:** Low Gravity (Slow Falling II, `7s`), Springy Shoes (Jump Boost IV, `7s`, hết hạn hoàn về Jump Boost II), Super Speed (Speed III, `7s`), Leg Day (Slowness II, `6s`).
- **Projectile:** Matrix (`4` cầu lửa chậm, đấm bật lại được), Arrow Storm (`10` mũi tên `3` đợt), Sandfall (`6` khối cát rơi tồn tại `6s`).
- **Mob:** Revenge (`3` Slime húc nhẹ, `10s`), Chicken Storm (`8` gà, `8s`), Jack Frost (`2` Snow Golem ném tuyết, `10s`).
- **Item** *(tạm hiện toàn bộ người chơi `9-10s`, không ghi đè Visibility Boots ở ô `8`)*: <img class="wiki-item-icon" src="./media/items/hot_potato.png" width="28" height="28" alt="hot_potato"> **Hot Potato** (chuyền trong `7s` trước khi nổ đẩy lùi), Blast-Off (nỏ pháo hoa `1` phát), Fishing Rod (`2` lượt kéo), Snowball Fight (`16` cầu tuyết).
- **Map-Specific:** Sticky Shoes (phủ Cobweb tạm `5s` ở vòng trong, chỉ kích hoạt trên **Classic**).

---

## `Shift` Crawl & `Shift + Space` nhảy thấp `1` block

- **Nhảy bình thường (`Space`):** Luôn mang **Jump Boost II** (cao khoảng `2.5` block; tăng lên Jump Boost IV trong `7s` khi dính Springy Shoes rồi tự hoàn về Jump Boost II).
- **`Shift + Space` (Nhảy thấp `1` block):** Giữ `Shift` khi bấm `Space` sẽ tạm tắt Jump Boost để nhảy đúng chiều cao **Vanilla (khoảng `1.25` block)** - hoạt động ngay cả khi Bò đang hồi chiêu, tự đứng dậy nếu trần trống và **hoàn hồi chiêu Bò** nếu chỉ giữ `Shift <= 450ms`.
- **`Shift` Crawl:** Nhấn giữ `Shift` để thu nhỏ cơ thể lách qua khe `1` block. Tối đa **`2.5s`** mỗi lần dùng kèm hồi chiêu **`1.8s`** (chỉ tự đứng dậy khi phía trên đầu không có block cản; trạng thái hiển thị trên Sidebar/HUD).

---

## Hệ thống tính điểm (Scale-Aware)

- Vượt qua mỗi bức tường thật: **`+2` xu**.
- Sống sót mỗi khi có `1` người khác rơi: `max(2, round(50 / (N - 1)))` xu (`N = 6`: `+10`, `N = 12`: `+5`, `N = 40`: `+2`).
- **Top Bonus cuối vòng** (theo tổng người chơi `N`):

| Quy mô `N` | Top 1 | Top 2 | Top 3 |
| :--- | :---: | :---: | :---: |
| `N <= 8` | `+80` | `+40` | - |
| `N = 9..16` | `+90` | `+55` | `+25` |
| `N >= 17` | `+100` | `+70` | `+30` |

---

## Lưu ý

- Kích thước nhân vật luôn đặt lại về bình thường khi kết thúc mỗi vòng hoặc bị loại.
- Các Trap **Hot Potato**, **Fishing Rod** và **Snowball Fight** chỉ xuất hiện khi còn ít nhất `2` người chơi sống sót.
- Chế độ tạm hiện người chơi khi kích hoạt Item Trap không làm mất bộ lọc đội của Observer.
- Người chơi mất kết nối trong pha giới thiệu hoặc đếm ngược bị loại ngay khỏi vòng.
