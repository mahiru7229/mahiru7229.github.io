---
title: TGTTOSAWAF
category: Movement
group: movement
order: 2
description: 6 chặng bốc từ 9 bản đồ, 8 Modifiers (60%), Time Skip 45s/30s/20s, hệ thống Karma và bảng tính điểm Scale-Aware.
---

# TGTTOSAWAF

*(To Get To The Other Side And Whack A Fan / Chicken)*

Minigame chạy đua vượt chướng ngại và bắc cầu qua **6 chặng** được bốc ngẫu nhiên không trùng từ **9 bản đồ**; mỗi chặng kết thúc khi tay đua **đấm trúng 1 con Gà (`Chicken`)** trong chuồng đích ở phía bên kia bản đồ.

| Thông số | Chi tiết |
| :--- | :--- |
| **Thể loại** | Chạy đua vượt chướng ngại & Bắc cầu |
| **Thể thức** | 6 chặng ngẫu nhiên không trùng |
| **Thời lượng** | **90s/chặng** (45s với **Double Time**, 120s với **Red Light, Green Light**), + 6s nghỉ và 5s đếm ngược |
| **Bản đồ** | **9 bản đồ** (6 chặng cho phép xây / 3 chặng cấm xây), chuồng gà đích có hàng rào |
| **Hiển thị đối thủ** | Bình thường (đấm gây knockback 0 sát thương, có hệ thống **Karma**) |
| **Khi mất kết nối** | Tiếp tục ngay chặng hiện tại và giữ **Mid-Checkpoint** |

---

## Mục tiêu & Time Skip

Người chơi xuất phát đồng loạt, vượt địa hình sang bờ đối diện và **đấm trúng 1 con Gà (`Chicken`)** đứng yên trong chuồng đích để ghi nhận hoàn thành (thời gian đo chuẩn tới **mili-giây**, ví dụ `14.32s`).

- **Time Skip (rút gọn thời gian):**
  - Hạng 1 về đích: rút còn tối đa **45s**.
  - ≥ 50% người chơi online về đích: rút còn tối đa **30s**.
  - ≥ 80% người chơi online về đích: rút còn tối đa **20s**.
  - Chặng kết thúc ngay khi mọi người chơi online đã hoàn thành (hoặc bị **DNF** trong **One Life**).

---

## Danh sách 9 bản đồ

| Bản đồ | Quyền xây | Đặc trưng địa hình |
| :--- | :---: | :--- |
| **Skybridge Chaos** | Có | 3 nhánh đường thạch anh/vàng hội tụ về pháo đài đá trung tâm. |
| **Split Pillars & Ice Drift** | Không | 2 tuyến rìa băng/thạch anh rộng (khe ≤ 2 block) và 1 tuyến giữa hẹp (khe ≤ 3 block). |
| **Twin Walls & Climb** | Không | 3 cầu thang song song leo cao +22 block kèm cầu băng bắc ngang. |
| **Slime & Bridge Gamble** | Có | Tuyến bắc cầu thấp ổn định hoặc chuỗi bệ **Slime** viền ngọc lục bảo trên cao. |
| **Siege Walls** | Có | Hành lang đá thành có 2 bức tường **Concrete** dày 3 block cần đào xuyên; 2 biên khóa bằng tường chắn vô hình. |
| **Skydive Gauntlet** | Có | Bệ nhảy cao có vòng dẫn hướng rơi xuống bệ **Slime** trung tâm hoặc rìa *(tắt **TNT Time** & **RLGL**)*. |
| **Cliff** | Có | Vách núi bậc thang leo dốc +20 block có gờ đá hẹp *(tắt **RLGL**)*. |
| **Shallow Lava** | Có | Hồ dung nham phía dưới đá bazan/gạch Nether; chạm dung nham hồi sinh ngay (0 sát thương lửa). |
| **Treetop** | Không | Parkour trên chuỗi tán lá rừng bền vững (không rụng) gồm tuyến chính 15 bệ, 3 nhánh phụ và nhà cây **Mid-Checkpoint**. |

---

## Hệ thống 8 Modifiers (60%/chặng)

Mỗi chặng có xác suất **60%** kích hoạt **1 Modifier** không lặp lại với chặng liền kề và tự lọc theo đặc tính bản đồ:

- **Crack Shot:** Cấp cung **Punch III** + 2 **Arrow** (tự hồi +1 tên mỗi 5s, tối đa 2; 0 sát thương máu).
- **Crumbling Blocks** *(chỉ map cho xây)*: Block người chơi đặt đổi sang màu đỏ sau **2s** và vỡ sau **3s**.
- **Double Time:** Toàn bộ người chơi nhận **Speed III**, thời lượng chặng rút còn **45s**.
- **Early Birds:** Xuất hiện thêm **2–3 Gà vàng phát sáng** sớm dọc đường đua.
- **One Life:** Mỗi người chơi chỉ có **1 mạng** — rơi vực hoặc dung nham tính **DNF** ngay.
- **Red Light, Green Light** *(tắt trên **Skydive Gauntlet** & **Cliff**)*: Thời gian mở rộng **120s**. Đèn Xanh chạy tự do → Đèn Vàng cảnh báo → Đèn Đỏ cấm di chuyển *(đấm và đặt/phá block vẫn hợp lệ; vi phạm bị nổ hất về vạch xuất phát và xóa checkpoint)*.
- <img class="wiki-item-icon" src="./media/items/slap_stick.png" width="24" height="24" alt="Slap Stick"> **Slap Stick:** Cấp gậy **Knockback III** (0 sát thương máu).
- **TNT Time** *(tắt trên **Skydive Gauntlet**)*: Mưa 3 **TNT** đã châm ngòi mỗi **3s** dọc đường đua (bảo vệ vùng xuất phát và chuồng gà đích; 0 sát thương máu, khôi phục toàn bộ block sau chặng).

---

## Trang bị, Khiên & Hệ thống Karma

- **Trang bị xây dựng (6/9 chặng cho phép xây):** **Pickaxe (Efficiency III)** đặt ở ô đầu và **64 Concrete màu đội vô hạn** mặc định đặt ở **tay phụ** (tự do bấm `F` hoặc kéo thả sang ô bất kỳ; khi hồi sinh rơi vực, hệ thống nạp đầy đúng stack hiện có mà không nhân đôi).
- **Khiên chống đấm 3s đầu chặng:** Miễn toàn bộ lực đấm trong **3s** đầu sau xuất phát. Sau 3s, mọi đòn tay chỉ đẩy lùi **đối thủ** (0 sát thương, chặn đấm đồng đội).
- **Karma (chống spam đấm):** Duy trì xuyên suốt 6 chặng của một trận và tự hồi dần về `0` mỗi giây. Đấm người khác liên tục khiến nhận thêm tối đa **+35%** knockback khi bị đấm lại; bị đấm liên tục nhận giảm tạm thời tối đa **-35%** knockback.
- **Mid-Checkpoint & biên xây dựng:** Hồi sinh tại checkpoint giữa chặng (trừ **One Life**) và giới hạn vùng đặt block trong khu vực thi đấu.

---

## Bảng tính điểm (Scale-Aware)

| Thành tích | Xu cơ bản | Áp dụng |
| :--- | :--- | :--- |
| Cá nhân về đích (`N` người) | `round(8 + 40 × (1 - (rank - 1) / (N - 1)))` (`#1`: **+48**, hạng chót: **+8**) | Cá nhân |
| **Podium Bonus** (`N ≥ 6`) | `#1: +12`, `#2: +8`, `#3: +4` | Cá nhân |
| **DNF** (chưa về đích) | 0 | Cá nhân |

### Team Completion Bonus (theo số đội `T`)

*(Tính theo danh sách thành viên đội chụp từ đầu chặng; thành viên mất kết nối giữa chặng không được tính là đã về đích.)*

| Số đội `T` | Thưởng thứ hạng đội hoàn thành đủ thành viên |
| :--- | :--- |
| `T ≤ 3` | `#1: +50` |
| `T = 4` | `#1: +60`, `#2: +25` |
| `T = 5–7` | `#1: +80`, `#2: +50`, `#3: +25` |
| `T ≥ 8` | `#1: +100`, `#2: +75`, `#3: +50`, `#4: +25` |

---

## Chiến thuật & Lưu ý

> [!TIP]
> Ưu tiên cả đội về đích đủ người để giành **Team Completion Bonus** — phần thưởng tập thể này thường lớn hơn việc mạo hiểm dừng lại đấm người dẫn đầu và bị tích lũy **Karma** xấu.

- Trong **Red Light, Green Light**, vẫn được phép đặt/phá block khi Đèn Đỏ để chuẩn bị lối chạy ngay khi chuyển sang Đèn Xanh.
- Trong **One Life**, chọn tuyến rìa rộng ở **Split Pillars & Ice Drift** và hạn chế giao tranh trên không để tránh **DNF**.
- Player đã hoàn thành chặng (hoặc **DNF**) chuyển sang **Spectator** và không còn nhận thêm block **Concrete**.
