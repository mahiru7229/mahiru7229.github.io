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
| **Thời lượng** | **`90s`/chặng** (`45s` với `Double Time`, `120s` với `Red Light, Green Light`) + `6s` nghỉ + `5s` đếm ngược |
| **Bản đồ** | **`9` bản đồ** (`6` chặng cho phép xây / `3` chặng cấm xây), có chuồng gà đích có hàng rào |
| **Reconnect** | Tiếp tục chặng hiện tại và giữ `Mid-Checkpoint` (`RESUME_ACTIVE`) |
| **Hiển thị địch** | Bình thường (có thể đấm đối thủ gây knockback `0` sát thương, có hệ thống **Karma**) |

---

## Mục tiêu & luật chơi

Vượt qua địa hình sang bờ đối diện và **đấm trúng `1` con Gà (`Chicken`)** trong chuồng đích để ghi nhận hoàn thành chặng. Hệ thống hiển thị thời gian hoàn thành chuẩn tới **mili-giây** (ví dụ `14.32s`) và bảng Top tốc độ cuối chặng.

**Time Skip (Rút gọn thời gian):**

- Hạng `#1` về đích: rút còn tối đa **`45s`**.
- `>= 50%` người chơi online về đích: rút còn tối đa **`30s`**.
- `>= 80%` người chơi online về đích: rút còn tối đa **`20s`**.
- Chặng kết thúc ngay khi mọi người chơi online đã hoàn thành (hoặc bị `DNF` trong `One Life`).

---

## Danh sách `9` bản đồ (`schema v26`)

| Bản đồ | Quyền xây | Đặc trưng địa hình |
| :--- | :---: | :--- |
| **Skybridge Chaos** | Có (`allow_build`) | `3` nhánh đường thạch anh/vàng hội tụ về pháo đài đá trung tâm |
| **Split Pillars & Ice Drift** | Không | `2` tuyến rìa băng/thạch anh rộng (`<= 2` khe hở) và `1` tuyến giữa hẹp (`<= 3` khe hở) |
| **Twin Walls & Climb** | Không | `3` cầu thang song song leo cao `+22` block kèm cầu băng bắc ngang |
| **Slime & Bridge Gamble** | Có (`allow_build`) | Tuyến bắc cầu thấp hoặc chuỗi bệ Slime viền ngọc lục bảo trên cao |
| **Siege Walls** | Có (`allow_build`) | Hành lang đá thành có `2` bức tường bê tông dày `3` block cần đào xuyên; `2` biên khóa bằng `BARRIER` |
| **Skydive Gauntlet** | Có (`allow_build`) | Bệ nhảy cao `cy + 28` có vòng dẫn hướng rơi xuống bệ Slime trung tâm/rìa (tắt `TNT Time` & `RLGL`) |
| **Cliff** | Có (`allow_build`) | Vách núi bậc thang leo dốc `cy -> cy + 20` có gờ đá hẹp (tắt `RLGL`) |
| **Shallow Lava** | Có (`allow_build`) | Hồ dung nham `LAVA` phía dưới với đá bazan/gạch Nether; chạm dung nham hồi sinh ngay (`0` sát thương lửa) |
| **Treetop** | Không | Parkour trên chuỗi tán lá rừng bền vững (`persistent = true`, không rụng) gồm tuyến chính `15` pad + `3` nhánh phụ và treehouse Mid-CP; khoảng nhảy chuẩn vanilla được kiểm chứng (`airGapX <= 1` khi lên `+1Y`, `airGapX <= 2` khi đi bằng/xuống, thẳng trục Z) |

---

## Hệ thống `8` Modifiers (Chuẩn MCC Island - `60%`/chặng)

Mỗi chặng có xác suất **`60%`** (`games.tgttos.modifier-chance`) kích hoạt `1` Modifier không lặp lại với chặng liền kề và tự lọc theo thuộc tính bản đồ:

- **Crack Shot:** Cấp cung **`Punch III`** + `2` mũi tên (tự hồi `+1` tên mỗi `5s`, tối đa `2`, `0` sát thương máu).
- **Crumbling Blocks** *(chỉ map cho xây)*: Block người chơi đặt đổi sang `RED_CONCRETE` sau `2s` và vỡ sau `3s`.
- **Double Time:** Toàn bộ người chơi nhận **`Speed III`**, thời lượng chặng rút còn **`45s`**.
- **Early Birds:** Xuất hiện thêm **`2-3` Gà vàng phát sáng** sớm dọc đường đua.
- **One Life:** Mỗi người chơi chỉ có **`1` mạng** - rơi vực hoặc dung nham tính **`DNF`** ngay.
- **Red Light, Green Light** *(chặn trên `Skydive` & `Cliff`)*: Thời gian mở rộng **`120s`**. Đèn Xanh chạy tự do -> Đèn Vàng cảnh báo -> Đèn Đỏ cấm di chuyển (đấm và đặt/phá block vẫn hợp lệ; vi phạm bị nổ hất về vạch xuất phát và xóa checkpoint).
- **Slap Stick:** <img class="wiki-item-icon" src="./media/items/slap_stick.png" width="28" height="28" alt="slap_stick"> Cấp gậy **`Knockback III`** (`mcc:slap_stick`, `0` sát thương máu).
- **TNT Time** *(chặn trên `Skydive`)*: Mưa `3` TNT đã châm ngòi mỗi `3s` dọc đường đua (bảo vệ vùng xuất phát và chuồng gà đích; `0` sát thương máu, khôi phục toàn bộ block sau chặng).

---

## Trang bị, khiên & hệ thống Karma

- **Block & Cúp:** tại **`6/9` chặng có `allow_build = true`**, cấp cúp **`Efficiency III`** ở ô `0` và **`64` bê tông màu đội vô hạn mặc định ở tay phụ (`OFF_HAND`)** (người chơi tự do bấm `F`/kéo thả sang ô bất kỳ; khi hồi sinh rơi vực, hệ thống quét cả tay phụ lẫn kho đồ để nạp đầy stack hiện có và tránh nhân đôi).
- **Khiên chống đấm đầu chặng:** **`3s`** đầu sau xuất phát miễn toàn bộ lực đấm; hết `3s`, người chơi chỉ đấm đẩy được **đối thủ** (`0` sát thương, chặn đấm đồng đội).
- **Karma (Chống spam đấm):** duy trì xuyên suốt `6` chặng của một trận và tự hồi dần về `0.0` mỗi giây. Đấm người khác liên tục làm tăng Karma xấu (nhận thêm tối đa **`+35%`** knockback khi bị đấm lại); bị đấm liên tục nhận giảm tạm thời tối đa **`-35%`** knockback.
- **Mid-Checkpoint & Khóa biên:** hồi sinh tại checkpoint giữa chặng (trừ `One Life`); giới hạn xây dựng bằng `build_bounds`.

---

## Hệ thống tính điểm (Scale-Aware)

- **Điểm cá nhân về đích** (với `N` người chơi): `round(8 + 40 x (1 - (rank - 1) / (N - 1)))` (`#1`: **`48`**, hạng chót: **`8`** xu).
- **Podium Bonus** *(khi `N >= 6`)*: `#1: +12`, `#2: +8`, `#3: +4` xu.
- **DNF:** **`0` xu**.
- **Team Completion Bonus** (thưởng cho đội có toàn bộ thành viên hoàn thành chặng sớm nhất, theo số đội `T`):

| Số đội `T` | Thưởng thứ hạng đội hoàn thành |
| :--- | :--- |
| `T <= 3` | `#1: +50` |
| `T = 4` | `#1: +60`, `#2: +25` |
| `T = 5..7` | `#1: +80`, `#2: +50`, `#3: +25` |
| `T >= 8` | `#1: +100`, `#2: +75`, `#3: +50`, `#4: +25` |

---

## Lưu ý

- Danh sách thành viên xét **Team Completion Bonus** được chụp (`snapshot`) từ đầu chặng - thành viên mất kết nối giữa chặng **không** được tính là đã về đích.
- Gà đích (`Chicken`) được tắt AI để không rời khỏi chuồng đích hoặc điểm `Early Birds`.
- Người chơi đã hoàn thành chặng (hoặc `DNF`) chuyển sang `SPECTATOR` và không bị cấp ngược lại block bê tông vào túi đồ.
- Nếu reconnect giữa pha `INTERMISSION`, người chơi được đặt ở `SPECTATOR` và không nhận vật phẩm.
- Cần chạy `/mcc arena generate tgttos` (hoặc để server tự tái tạo khi nạp `schema v26`) để cập nhật toàn bộ `9` bản đồ, bao gồm bản dựng mới của `Treetop`.
