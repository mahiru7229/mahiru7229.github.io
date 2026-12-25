---
title: Hole in the Wall
category: Movement
group: movement
order: 3
description: 3 bản đồ (Classic, Beach, Medieval), 15 loại tường (Wall Types), 4 cấp độ khó, 15 Traps & Tricks, Shift Crawl, Shift + Space nhảy thấp 1 block và điểm Scale-Aware.
---

# Hole in the Wall

Sinh tồn trên sàn đấu lơ lửng xoay vòng qua **3 bản đồ** bằng cách quan sát và vượt qua **15 loại tường** trượt tới từ nhiều hướng với tốc độ, độ khó và nhịp bẫy tăng dần.

| Thông số | Chi tiết |
| :--- | :--- |
| **Thể loại** | Di chuyển & Phản xạ |
| **Thể thức** | 3 vòng |
| **Thời lượng** | 160s/vòng, 8s nghỉ giữa vòng và 5s đếm ngược |
| **Bản đồ** | Xoay vòng ngẫu nhiên 3 bản đồ: **Classic**, **Beach**, **Medieval** (nền sàn 13×13) |
| **Hiển thị đối thủ** | **Visibility Boots** (mặc định `TEAM_ONLY`, tự tạm hiện khi kích hoạt Item Trap PvP); hiệu ứng **Jump Boost II** |
| **Khi mất kết nối** | Loại vòng hiện tại |

---

## Mục tiêu & 3 bản đồ xoay vòng

Player tận dụng hiệu ứng **Jump Boost II** hoặc tư thế bò để lách qua khe hở và trụ lại trên sàn. Mọi Player **cùng sống sót hết 160s** đều **đồng nhận đủ thưởng Top 1**.

- **Classic:** Sàn vuông **13×13** phân vành màu (Lime / Yellow / Orange / Quartz); có Trap riêng **Sticky Shoes**.
- **Beach:** Sàn gỗ – cát bát giác vát góc phía trên mặt nước trang trí.
- **Medieval:** Sàn đá cổ 4 cánh chữ thập; tại mốc **80s**, đường nối chữ thập ngoài được cảnh báo và sụp xuống.

---

## Hệ thống 15 loại tường (Wall Types)

Mỗi vòng khởi đầu với **3 loại tường** (**Standard**, **Sike** và 1 loại **Normal** ngẫu nhiên). Tại mốc **50s** mở khóa loại **Normal** thứ 4; tại mốc **105s** mở khóa loại thứ 5 (có thể là **Special**). Có xác suất **10%** xuất hiện vòng **Showdown** (chỉ gồm **Standard** + 1 loại **Normal** xuyên suốt vòng).

- **Nhóm Default (2):**
  - **Standard:** Trượt đều qua sàn.
  - **Sike** *(kính màu tím **Magenta**)*: Luôn đi kèm cặp với một tường thật từ hướng khác; dừng sát mép sàn rồi **50% biến mất** hoặc **50% chờ sàn trống** rồi tiếp tục trượt qua.
- **Nhóm Normal (10):** **Dance** (bước lùi ngẫu nhiên 2–3 nhịp), **Dash** (tăng tốc đột ngột 4 bước), **Ender** (dịch chuyển sang phía đối diện khi chạm mép sàn), **Ghost** (kính xám tối màu, đi xuyên qua không đẩy), **Returning** (trượt hết sàn rồi đổi hướng quay lại màu vàng), **Rush** (lao nhanh tới mép sàn rồi giảm tốc), **Sandwich** (cặp 2 tường đối diện đâm vào nhau ở tâm sàn rồi tan), **Trick** (tăng tốc sát mép rồi vỡ trước khi đẩy), **Waltz** (nhịp 3/4: 2 bước nhanh, 1 bước nghỉ), **Warp** (chờ rồi dịch chuyển thẳng tới mép sàn).
- **Nhóm Special (3):** **Hidden** (ẩn hình khi tiến lại, chỉ phát âm thanh piston tới sát mép sàn), **Possessed** (xoay vòng 2–4 hướng rồi mới lao vào), **Bulldoze** (đâm vỡ tường đang đi ngược chiều).

---

## Phân tầng độ khó, Thu hẹp sàn, Shift Crawl & Nhảy thấp

| Mốc thời gian | Cấp độ khó | Khoảng cách spawn tường | Nhịp Trap |
| :--- | :---: | :---: | :---: |
| 0–35s | **Easy** | 16 block | 25s (0–45s) |
| 35–75s | **Medium** | 15 block | 18s (45–85s) |
| 75–115s | **Hard** | 14 block | 12s (85–120s) |
| 115–160s | **Extreme** | 13 block | 8s (120s+) |

- Sàn thu hẹp lần lượt tại mốc **40s (11×11)**, **80s (9×9)**, **115s (7×7)** và nứt ô ngẫu nhiên từ **120s+**.
- Tối đa **2 tường** đồng thời (trừ cặp **Sandwich**), luôn lọc theo cấp độ khó và đảm bảo có ít nhất **1 khe hở nằm trọn trong bán kính sàn hiện tại**.
- **Nhảy bình thường (`Space`):** Luôn mang **Jump Boost II** (cao ~2.5 block; tăng lên **Jump Boost IV** trong **7s** khi dính **Springy Shoes** rồi tự hoàn về **Jump Boost II**).
- **`Shift + Space` (Nhảy thấp 1 block):** Giữ `Shift` khi bấm `Space` sẽ tạm gỡ **Jump Boost** để nhảy đúng chiều cao **Vanilla (~1.25 block)** — hoạt động ngay cả khi Bò đang hồi chiêu, tự đứng dậy nếu trần trống và **hoàn hồi chiêu Bò** nếu chỉ nhấn giữ `Shift ≤ 450ms`.
- **`Shift` Crawl:** Nhấn giữ `Shift` để thu nhỏ cơ thể lách qua khe 1 block; mỗi lần giới hạn tối đa **2.5s** kèm hồi chiêu **1.8s** (chỉ tự đứng dậy khi phía trên đầu không có block cản; trạng thái hiển thị trực tiếp trên Sidebar/HUD).

---

## Hệ thống 15 Traps & Tricks

Kích hoạt từ mốc **12s** đến trước **8s** cuối vòng; mọi Trap đều gây **0 sát thương máu**:

- **Movement:** **Low Gravity** (Slow Falling II, 7s), **Springy Shoes** (Jump Boost IV, 7s — hết hạn về lại Jump Boost II), **Super Speed** (Speed III, 7s), **Leg Day** (Slowness II, 6s).
- **Projectile:** **Matrix** (4 cầu lửa bay chậm, đấm bật lại được), **Arrow Storm** (10 mũi tên chia 3 đợt), **Sandfall** (6 khối cát rơi tồn tại 6s).
- **Mob:** **Revenge** (3 Slime húc nhẹ, 10s), **Chicken Storm** (8 gà, 8s), **Jack Frost** (2 Snow Golem ném tuyết, 10s).
- **Item** *(tạm hiện toàn bộ người chơi 9–10s, không ghi đè **Visibility Boots**)*: <img class="wiki-item-icon" src="./media/items/hot_potato.png" width="24" height="24" alt="Hot Potato"> **Hot Potato** (chuyền trong 7s trước khi nổ đẩy lùi), **Blast-Off** (nỏ pháo hoa 1 phát), **Fishing Rod** (2 lượt kéo), **Snowball Fight** (16 cầu tuyết). *(Ba Trap **Hot Potato**, **Fishing Rod** và **Snowball Fight** chỉ bật khi còn ≥ 2 Player sống sót.)*
- **Map-Specific:** **Sticky Shoes** (phủ **Cobweb** tạm 5s ở vòng trong, chỉ kích hoạt trên bản đồ **Classic**).

---

## Bảng tính điểm (Scale-Aware theo `N` người chơi)

| Thành tích | Xu cơ bản | Áp dụng |
| :--- | :--- | :--- |
| Vượt qua mỗi bức tường thật | +2 | Cá nhân |
| Sống sót mỗi khi 1 Player khác rơi | `max(2, round(50 / (N - 1)))` (`N = 6`: +10, `N = 12`: +5, `N = 40`: +2) | Cá nhân |

### Top Bonus cuối vòng (theo quy mô `N`)

| Quy mô `N` | Top 1 | Top 2 | Top 3 |
| :--- | :---: | :---: | :---: |
| `N ≤ 8` | +80 | +40 | — |
| `N = 9–16` | +90 | +55 | +25 |
| `N ≥ 17` | +100 | +70 | +30 |

---

## Chiến thuật & Lưu ý

> [!TIP]
> Với tường **Sike** (màu **Magenta**), không vội lao qua sớm hay bỏ mặc hoàn toàn — luôn quan sát xem nó tan biến hay chờ sàn trống để đi tiếp sau tường thật.

- Lắng nghe tiếng piston khi mở khóa nhóm **Special** để nhận diện sớm tường **Hidden** trước khi hiện hình ở sát mép sàn.
- Chế độ tạm hiện người chơi khi kích hoạt **Item Trap** không làm mất bộ lọc đội của **Observer**.
- Thoát mạng trong pha giới thiệu hoặc đếm ngược đầu vòng bị loại ngay khỏi vòng đó.
