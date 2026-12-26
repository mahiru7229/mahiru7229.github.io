---
document_id: battle_box
title: Battle Box
category: PvP
group: pvp
order: 1
status: active
last_updated: 2026-12-26
description: Luật thắng 9/9 len, 12s chọn Bonus Kit ẩn bản đồ, Sparks và Orbs biến đổi theo 3 map, Wool Clutch, bệ vật phẩm giữa sân và tính điểm.
---

# Battle Box

| Thông tin | Chi tiết |
| :--- | :--- |
| **Thể loại** | PvP đối kháng đồng đội (Round-Robin) |
| **Số vòng** | `3-4` đội: **Double Round-Robin (`6` vòng)**; `5-10` đội: **Single Round-Robin (`5-9` vòng)** |
| **Thời lượng** | `12s` chọn Bonus Kit + `60s` giao tranh + `6s` Round Over mỗi vòng |
| **Bản đồ** | Luân phiên ngẫu nhiên (ẩn trước trận) `3` chủ đề trên `5` sân tách biệt: **Canal Bridges** (hào dung nham + `4` cầu hẹp), **Sunken Fortress** (sân trũng + `4` lô cốt góc có cửa vào), **Twin Towers** (`2` tháp canh + cầu trên cao) |
| **Reconnect** | Loại khỏi vòng hiện tại |
| **Hiển thị địch** | Ẩn Nametag & HP đối thủ |

---

## Mục tiêu & luật chơi

Hai đội đối đầu trong đấu trường khép kín. **Điều kiện thắng duy nhất** của một vòng là **lấp đầy đủ `9/9` ô len ở chính giữa sân bằng màu len của đội mình**.

- Nếu hết `60s` mà chưa đội nào lấp đủ `9/9` ô len, vòng đấu **được tính Hòa** - **kể cả khi một đội đã hạ gục toàn bộ đối thủ**.
- Nếu cả hai đội đều bị hạ hết thành viên trước khi có đội đủ `9/9` len, vòng đấu được tính Hòa.
- Khi số đội lẻ, mỗi vòng có `1` đội được xếp **Bye Round** (nghỉ vòng).

---

## Pha chọn Bonus Kit (`12s`, ẩn bản đồ) & trang bị

Trong `12s` chọn Kit, người chơi di chuyển tự do trong phòng chờ kín sau cổng bê tông đục và **không biết trước bản đồ**. Bản đồ chỉ hiện ra ngay khi cổng mở vào giao tranh. Mỗi khi đồng đội chọn hoặc đổi Kit, hotbar cả đội tự cập nhật trạng thái trực tiếp.

- **Base Kit chung (không hỏng):** Full giáp da màu đội, Stone Sword, Bow + `6` mũi tên, **Shears (Efficiency V)**, và **`64` len màu đội vô hạn** mặc định ở tay phụ (tự do chuyển sang hotbar bằng phím `F`; tự nạp đầy `64` sau khi đặt trong hố `3x3`).
- **`4` Bonus Kit duy nhất/đội** *(nếu chưa chọn khi hết giờ, tự gán theo thứ tự `Xạ Thủ -> Công Phá -> Hỗ Trợ -> Cơ Động`; bộ vật phẩm tự đổi theo bản đồ vừa mở)*:

| Bonus Kit | Canal Bridges | Sunken Fortress | Twin Towers |
| :--- | :--- | :--- | :--- |
| **Xạ Thủ** | Crossbow (Quick Charge I) + `8` tên + `1x` Spark of Levitation | Crossbow (Piercing II, Quick Charge I) + `6` tên + `3x` Spectral Arrow | Bow (Power I) + Crossbow (Multishot) + `8` tên |
| **Công Phá** | `1x` Orb of Harming + `2x` Wind Charge | `2x` Splash Harming I + `2x` Cobweb (tự tan `6s`) | `1x` Orb of Harming + `1x` Orb of Levitation |
| **Hỗ Trợ** | `1x` Splash Healing II + `1x` Spark of Regeneration | `1x` Orb of Regeneration + `1x` Splash Healing I | `2x` Splash Healing II |
| **Cơ Động** | `2x` Spark of Speed + Sword (Knockback I) | `2x` Spark of Speed + Chainmail Chestplate | `1x` Spark of Speed + `1x` Spark of Levitation + Boots (Feather Falling III) |

---

## Cơ chế đặc thù

- **Sparks (kích hoạt tức thì):**
  - <img class="wiki-item-icon" src="./media/items/spark_speed.png" width="28" height="28" alt="spark_speed"> **Spark of Speed:** Chuột phải nhận **Speed II** (`6s`).
  - <img class="wiki-item-icon" src="./media/items/spark_regen.png" width="28" height="28" alt="spark_regen"> **Spark of Regeneration:** Chuột phải hồi **`+1.5 HP/s` trong `4s` (`+6 HP`)** trực tiếp, bỏ qua luật tắt hồi máu tự nhiên.
  - <img class="wiki-item-icon" src="./media/items/spark_levitation.png" width="28" height="28" alt="spark_levitation"> **Spark of Levitation:** Chuột phải tự bay (**Levitation III**, `2.0s`); đánh chuột trái trúng địch hất bay địch (**Levitation II**, `2.5s`).
- **Orbs (ném diện rộng bán kính `3.5` block):**
  - <img class="wiki-item-icon" src="./media/items/orb_regen.png" width="28" height="28" alt="orb_regen"> **Orb of Regeneration:** Tạo vùng hồi **`+1.5 HP/s` trong `5s`** chỉ cho **đồng đội**.
  - <img class="wiki-item-icon" src="./media/items/orb_harming.png" width="28" height="28" alt="orb_harming"> **Orb of Harming:** Cảnh báo **`0.5s`** rồi gây **`5.0` HP** sát thương chỉ lên **địch**.
  - <img class="wiki-item-icon" src="./media/items/orb_levitation.png" width="28" height="28" alt="orb_levitation"> **Orb of Levitation:** Áp **Levitation II** (`3s`) chỉ lên **địch**.
- **Timed Cobweb:** Chỉ đặt được trong khu vực giao tranh ngoài hố len `3x3` và phòng xuất phát; tự biến mất sau **`6s`** (phá không rơi đồ).
- **Wool Clutch:** Mỗi ô len mới đặt vào hố `3x3` phát âm thanh cao độ tăng dần từ `1/9` đến `8/9`, cảnh báo bằng âm thanh và ActionBar cho đội địch tại **`6/9`, `7/9`, `8/9`**, và phát âm thanh chiếm cứ khi đủ **`9/9`**.
- **Tắt hồi máu tự nhiên:** Không tự hồi máu từ thanh đói. Máu **chỉ** hồi từ bình hồi máu hoặc Spark/Orb of Regeneration.
- **Bệ vật phẩm tranh chấp giữa sân:** `2` bệ đặt cách hố len `3x3` khoảng `6-7` block về hai phía, có bệ sáng, cột hạt, vật phẩm phát sáng và hologram đếm ngược.
  - **Mở khóa:** **`13s`** sau khi bắt đầu giao tranh (`1v1` chỉ mở `1` bệ luân phiên sau **`11s`**).
  - **Cặp vật phẩm theo chủ đề bản đồ:**

| Chủ đề bản đồ | Bệ 1 (Hồi máu) | Bệ 2 (Chiến thuật) |
| :--- | :--- | :--- |
| **Canal Bridges** | `1x` Splash Healing II | `2x` Wind Charge |
| **Sunken Fortress** | `1x` Splash Healing II | `1x` Splash Slowness I + `3x` Spectral Arrow |
| **Twin Towers** | `1x` Splash Healing II | `1x` Splash Instant Damage I |

---

## Hệ thống tính điểm

Hệ số chuẩn hóa theo số trận mỗi đội: `scale = clamp(9.0 / matchesPerTeam, 1.0, 2.0)`.

- **Thắng vòng:** `round(160 x scale)` xu đội, chia đều. Ví dụ: `10` đội = `160`; `4` đội = `240`; `3` đội = `320`.
- **Hòa vòng:** `round(60 x scale)` xu đội, chia đều. Ví dụ: `10` đội = `60`; `4` đội = `90`; `3` đội = `120`.
- **Hạ gục đối thủ:** `round(60 x scale / enemyTeamSize)` xu cá nhân (trước `scale`: `4v4 = 15`, `3v3 = 20`, `2v2 = 30`).

---

## Lưu ý

- Nếu đội có hơn `4` người, các thành viên dư ngoài `4` Bonus Kit duy nhất nhận **Xạ Thủ**.
- Mất kết nối giữa pha chọn Kit sẽ nhả lại Kit đó cho đồng đội chọn và loại người chơi khỏi vòng.
- Thời gian ghi nhận công hạ gục kéo dài **`10s`**, gồm cả trường hợp đối thủ tự chịu sát thương từ bình thuốc ném, Orb, hoặc rơi dung nham sau khi trúng đòn.
- Trạng thái cháy được tắt ngay khi bắt đầu giao tranh.
