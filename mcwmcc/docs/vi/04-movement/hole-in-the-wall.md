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
| **Bản đồ** | Xoay vòng ngẫu nhiên **`3` bản đồ chuẩn MCC Island** (`Classic`, `Beach`, `Medieval`), nền sàn `13x13` lơ lửng |
| **Reconnect** | Loại trong vòng hiện tại (`ELIMINATE_CURRENT_ROUND`) |
| **Hiển thị địch** | **Visibility Boots** (mặc định **`TEAM_ONLY`**); tự tạm hiện toàn bộ người chơi khi kích hoạt Item Trap có tương tác PvP |

---

## Mục tiêu & luật chơi

Các bức tường có khoét lỗ trượt ngang qua sàn từ nhiều hướng với tốc độ và độ khó tăng dần. Người chơi phải di chuyển, nhảy (hiệu ứng **`Jump Boost II`**) hoặc bò để đi qua lỗ trống và trụ lại trên sàn. Mọi người chơi **cùng sống sót hết `160s`** đều **đồng nhận đủ thưởng Top 1**.

---

## Bản đồ xoay vòng (`schema v24`)

- **Classic:** Sàn vuông `13x13` phân vành màu (`Lime` / `Yellow` / `Orange` / `Quartz`). Áp dụng Trap riêng **`Sticky Shoes`**.
- **Beach:** Sàn gỗ - cát bát giác vát góc đặt phía trên mặt nước trang trí dưới `void_y`.
- **Medieval:** Sàn đá cổ `4` cánh chữ thập; tại mốc `80s`, đường nối chữ thập ngoài bị cảnh báo và sụp xuống.

---

## Hệ thống `15` loại tường (`Wall Types`)

- Mỗi vòng khởi đầu với **`3` loại tường** (`Standard`, `Sike`, và `1` loại `Normal` ngẫu nhiên). Tại mốc **`50s`** mở khóa thêm loại `Normal` thứ `4`; tại **`105s`** mở khóa loại thứ `5` (có thể là `Special`). Có tỉ lệ **`10%`** xuất hiện vòng **`Showdown`** (chỉ `Standard` + `1` loại `Normal` xuyên suốt vòng).
- **Nhóm Default (`2`):**
  - **Standard:** trượt đều qua sàn.
  - **Sike** (màu **`MAGENTA_STAINED_GLASS`**): luôn xuất hiện cặp cùng một tường thật từ hướng khác; dừng sát mép sàn rồi **`50%` biến mất** hoặc **`50%` chờ sàn trống** rồi tiếp tục trượt qua (đã sửa lỗi đẩy người chơi khi đang ở trạng thái không va chạm).
- **Nhóm Normal (`10`):** **Dance** (bước lùi ngẫu nhiên `2-3` nhịp), **Dash** (tăng tốc đột ngột `4` bước), **Ender** (dịch chuyển sang phía đối diện khi chạm mép sàn), **Ghost** (tối màu `GRAY_STAINED_GLASS` và đi xuyên qua không đẩy), **Returning** (trượt hết sàn rồi đổi hướng quay lại màu vàng), **Rush** (lao nhanh tới mép sàn rồi giảm tốc), **Sandwich** (cặp `2` tường đối diện đâm vào nhau ở tâm sàn rồi tan), **Trick** (tăng tốc sát mép rồi vỡ trước khi đẩy), **Waltz** (nhịp `3/4`: `2` bước nhanh, `1` bước nghỉ), **Warp** (chờ rồi dịch chuyển thẳng tới mép sàn).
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
- Tối đa **`2` tường** đồng thời (trừ cặp `Sandwich`), luôn lọc theo cấp độ khó và đảm bảo có **ít nhất `1` lỗ trống nằm trọn trong bán kính sàn hiện tại**.

---

## Hệ thống `15` Traps & Tricks (gói cân bằng `3A`)

Kích hoạt từ **`12s`** đến trước **`8s`** cuối vòng (`games.hole_in_the_wall.traps-enabled: true`); mọi Trap đều gây **`0` sát thương máu**:

- **Movement:** `Low Gravity` (`Slow Falling II` `7s`), `Springy Shoes` (`Jump Boost IV` `7s`, hết hạn tự hoàn về `Jump Boost II`), `Super Speed` (`Speed III` `7s`), `Leg Day` (`Slowness II` `6s`).
- **Projectile:** `Matrix` (`4` cầu lửa bay chậm, đấm bật lại được), `Arrow Storm` (`10` mũi tên `3` đợt), `Sandfall` (`6` khối cát rơi tồn tại `6s`).
- **Mob:** `Revenge` (`3` Slime húc nhẹ `10s`), `Chicken Storm` (`8` gà `8s`), `Jack Frost` (`2` Snow Golem ném tuyết `10s`).
- **Item (tạm hiện toàn bộ người chơi `9-10s`, không ghi đè `Visibility Boots` ở ô `8`):** <img class="wiki-item-icon" src="./media/items/hot_potato.png" width="28" height="28" alt="hot_potato"> `Hot Potato` (`mcc:hot_potato`, chuyền trong `7s` trước khi nổ đẩy lùi), `Blast-Off` (nỏ pháo hoa `1` phát), `Fishing Rod` (`2` lượt kéo), `Snowball Fight` (`16` cầu tuyết).
- **Map-Specific:** `Sticky Shoes` (phủ `Cobweb` tạm `5s` ở vòng trong, chỉ kích hoạt trên **`Classic`**).

---

## `Shift` Crawl & **`Shift + Space` nhảy thấp Vanilla (`1` block)**

- **Nhảy bình thường (`Space`):** luôn mang **`Jump Boost II`** (cao ~`2.5` block; tăng lên `Jump Boost IV` trong `7s` khi dính `Springy Shoes` rồi tự hoàn về `Jump Boost II`).
- **`Shift + Space` (Nhảy thấp `1` block):** giữ `Shift` khi bấm `Space` sẽ tạm gỡ `Jump Boost` (kẹp lực `vy <= 0.42`) để nhảy đúng chiều cao **Vanilla (~`1.25` block)** - hoạt động ngay cả khi Bò đang hồi chiêu, tự đứng dậy về `SCALE = 1.0` nếu trần trống và **hoàn hồi chiêu Bò** nếu chỉ nhấn giữ `Shift <= 450ms`.
- **`Shift` Crawl:** nhấn giữ `Shift` để thu nhỏ cơ thể (`Attribute.SCALE = 0.45`) lách qua khe `1` block. Mỗi lần kích hoạt giới hạn tối đa **`2.5s`** kèm hồi chiêu **`1.8s`** (chỉ tự đứng dậy khi phía trên đầu không có block cản; trạng thái hiển thị trực tiếp trên Sidebar/HUD).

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

- `Attribute.SCALE` luôn được đặt lại về `1.0` ngay khi kết thúc mỗi vòng hoặc bị loại.
- Push cooldown của tường là `80ms`.
- Các Trap `Hot Potato`, `Fishing Rod` và `Snowball Fight` chỉ xuất hiện khi còn từ `2` người chơi sống sót trở lên.
- Chế độ tạm hiện người chơi khi kích hoạt Item Trap không làm mất bộ lọc đội của Tournament Observer.
- Mọi người chơi mất kết nối trong `COUNTDOWN` / `GAME_INTRO` bị loại ngay khỏi danh sách sống của vòng.
- Cần chạy `/mcc arena generate hole_in_the_wall` (hoặc để server tự tái tạo khi nạp `schema v24`) để cập nhật đầy đủ `3` bản đồ.
