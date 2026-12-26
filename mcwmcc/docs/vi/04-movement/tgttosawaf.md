---
document_id: tgttosawaf
title: TGTTOSAWAF
category: Movement
group: movement
order: 2
status: active
last_updated: 2026-12-26
description: 6 chặng từ 9 bản đồ, 8 Modifiers (60%), Time Skip 45s/30s/20s, Karma và bảng tính điểm Scale-Aware kèm Team Completion Bonus.
---

# TGTTOSAWAF

*(To Get To The Other Side And Whack A Fan / Chicken)*

| Thông tin | Chi tiết |
| :--- | :--- |
| **Thể loại** | Chạy đua vượt chướng ngại & bắc cầu nhanh |
| **Số vòng** | **`6` chặng** (bốc ngẫu nhiên không trùng từ **`9` bản đồ**) |
| **Thời lượng** | **`90s`/chặng** (`45s` với Double Time, `120s` với Red Light, Green Light) + `6s` Round Over + `5s` đếm ngược |
| **Bản đồ** | **`9` bản đồ** (`6` chặng cho phép xây / `3` chặng cấm xây), chuồng gà đích có hàng rào |
| **Reconnect** | Tiếp tục thi đấu |
| **Hiển thị địch** | Bình thường (có thể đấm đối thủ gây knockback `0` sát thương, có hệ thống **Karma**) |

---

## Mục tiêu & luật chơi

Vượt qua địa hình sang bờ đối diện và **đấm trúng `1` con Gà (Chicken)** trong chuồng đích để hoàn thành chặng. Thời gian hoàn thành tính chuẩn tới **mili-giây** (ví dụ `14.32s`) kèm bảng Top tốc độ cuối chặng.

**Time Skip (Rút gọn thời gian):**

- Hạng `#1` về đích: rút còn tối đa **`45s`**.
- `>= 50%` người chơi online về đích: rút còn tối đa **`30s`**.
- `>= 80%` người chơi online về đích: rút còn tối đa **`20s`**.
- Chặng kết thúc ngay khi mọi người chơi online đã hoàn thành (hoặc bị **DNF** trong One Life).

---

## Danh sách `9` bản đồ

| Bản đồ | Quyền xây | Đặc trưng địa hình |
| :--- | :---: | :--- |
| **Skybridge Chaos** | Có | `3` nhánh đường thạch anh và vàng hội tụ về pháo đài đá trung tâm |
| **Split Pillars & Ice Drift** | Không | `2` tuyến rìa băng/thạch anh rộng (khe hở tối đa `2` block) và `1` tuyến giữa hẹp (khe hở tối đa `3` block) |
| **Twin Walls & Climb** | Không | `3` cầu thang song song leo cao `+22` block kèm cầu băng bắc ngang |
| **Slime & Bridge Gamble** | Có | Tuyến bắc cầu thấp hoặc chuỗi bệ Slime viền ngọc lục bảo trên cao |
| **Siege Walls** | Có | Hành lang đá thành có `2` bức tường bê tông dày `3` block cần đào xuyên; `2` bên được chắn kín |
| **Skydive Gauntlet** | Có | Bệ nhảy cao có vòng dẫn hướng rơi xuống bệ Slime trung tâm hoặc rìa (tắt TNT Time & RLGL) |
| **Cliff** | Có | Vách núi bậc thang leo dốc (`+20` block) có gờ đá hẹp (tắt RLGL) |
| **Shallow Lava** | Có | Hồ dung nham dưới đá bazan và gạch Nether; chạm dung nham hồi sinh ngay (`0` sát thương lửa) |
| **Treetop** | Không | Parkour trên chuỗi tán lá rừng gồm tuyến chính `15` bệ, `3` nhánh phụ và nhà cây Mid-Checkpoint |

---

## Hệ thống `8` Modifiers (`60%`/chặng)

Mỗi chặng có xác suất **`60%`** kích hoạt `1` Modifier không lặp lại với chặng liền kề và phù hợp với bản đồ:

- **Crack Shot:** Cấp cung **Punch III** + `2` mũi tên (tự hồi `+1` tên mỗi `5s`, tối đa `2`, `0` sát thương máu).
- **Crumbling Blocks** *(chỉ bản đồ cho xây)*: Block người chơi đặt chuyển màu đỏ sau `2s` và vỡ sau `3s`.
- **Double Time:** Toàn bộ người chơi nhận **Speed III**; thời lượng chặng rút còn **`45s`**.
- **Early Birds:** Xuất hiện thêm **`2-3` Gà vàng phát sáng** sớm hơn dọc đường đua.
- **One Life:** Mỗi người chơi chỉ có **`1` mạng** - rơi vực hoặc dung nham tính **DNF** ngay.
- **Red Light, Green Light** *(chặn trên Skydive Gauntlet & Cliff)*: Thời gian mở rộng **`120s`**. Đèn Xanh chạy tự do, Đèn Vàng cảnh báo, Đèn Đỏ cấm di chuyển (đấm và đặt/phá block vẫn hợp lệ; vi phạm bị đẩy về vạch xuất phát và xóa checkpoint).
- **Slap Stick:** <img class="wiki-item-icon" src="./media/items/slap_stick.png" width="28" height="28" alt="slap_stick"> Cấp gậy **Knockback III** (`0` sát thương máu).
- **TNT Time** *(chặn trên Skydive Gauntlet)*: Rơi `3` TNT đã châm ngòi mỗi `3s` dọc đường đua (vùng xuất phát và chuồng gà đích được bảo vệ; `0` sát thương máu, mọi block khôi phục sau chặng).

---

## Trang bị, khiên & hệ thống Karma

- **Block & Cúp:** Tại **`6` bản đồ cho phép xây**, người chơi nhận cúp **Efficiency III** (ô `0`) và **`64` bê tông màu đội vô hạn** mặc định ở tay phụ (chuyển sang hotbar bằng phím `F`; tự nạp đầy khi đặt block và hồi sinh).
- **Khiên chống đấm đầu chặng:** **`3s`** đầu sau xuất phát miễn toàn bộ lực đấm; hết `3s`, người chơi chỉ đấm đẩy được **đối thủ** (`0` sát thương, chặn đấm đồng đội).
- **Karma (Chống spam đấm):** Duy trì xuyên suốt `6` chặng của trận và tự hồi dần về `0` mỗi giây. Đấm liên tục làm tăng Karma xấu (chịu thêm tối đa **`+35%`** knockback khi bị đấm); bị đấm liên tục được giảm tạm thời tối đa **`-35%`** knockback.
- **Mid-Checkpoint & giới hạn xây:** Hồi sinh tại checkpoint giữa chặng (trừ One Life); chỉ đặt được block trong khu vực đường đua.

---

## Hệ thống tính điểm (Scale-Aware)

- **Điểm cá nhân về đích** (với `N` người chơi): `round(8 + 40 x (1 - (rank - 1) / (N - 1)))` (`#1`: **`48`**, hạng chót: **`8`** xu).
- **Podium Bonus** *(khi `N >= 6`)*: `#1: +12`, `#2: +8`, `#3: +4` xu.
- **DNF:** **`0` xu**.
- **Team Completion Bonus** (thưởng cho đội có toàn bộ thành viên xuất phát hoàn thành chặng sớm nhất, theo số đội `T`):

| Số đội `T` | Thưởng thứ hạng đội hoàn thành |
| :--- | :--- |
| `T <= 3` | `#1: +50` |
| `T = 4` | `#1: +60`, `#2: +25` |
| `T = 5..7` | `#1: +80`, `#2: +50`, `#3: +25` |
| `T >= 8` | `#1: +100`, `#2: +75`, `#3: +50`, `#4: +25` |

---

## Lưu ý

- Danh sách thành viên xét **Team Completion Bonus** được chốt từ đầu chặng - thành viên mất kết nối giữa chặng không được tính là đã về đích.
- Gà đích luôn đứng yên trong chuồng đích hoặc các điểm Early Birds.
- Người chơi đã hoàn thành chặng (hoặc DNF) chuyển sang Spectator và không nhận thêm bê tông.
- Nếu vào lại giữa hai chặng, người chơi tạm ở chế độ Spectator cho đến chặng tiếp theo.
