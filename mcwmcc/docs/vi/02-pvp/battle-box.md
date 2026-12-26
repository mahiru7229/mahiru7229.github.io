---
document_id: battle_box
title: Battle Box
category: PvP
group: pvp
order: 1
status: active
last_updated: 2026-12-26
description: Luật thắng 9/9 len, 12s chọn Bonus Kit ẩn bản đồ, Sparks/Orbs biến đổi theo 3 map, Wool Clutch, Split-Pedestal Mid Pads và tính điểm.
---

# Battle Box

| Thông tin | Chi tiết |
| :--- | :--- |
| **Thể loại** | PvP đối kháng đồng đội (`Round-Robin`) |
| **Số vòng** | `3-4` đội: **Double Round-Robin (`6` vòng)**; `5-10` đội: **Single Round-Robin (`5-9` vòng)**; cấu hình `min-rounds: 3`, `max-rounds: 9` |
| **Thời lượng** | `12s` chọn Bonus Kit + `60s` giao tranh + `6s` nghỉ (`Round Over`) mỗi vòng |
| **Bản đồ** | Luân phiên ngẫu nhiên (ẩn trước trận) `3` chủ đề trên `5` sân tách biệt (`battle_box_0..4`): **`Canal Bridges`** (hào dung nham + `4` cầu hẹp), **`Sunken Fortress`** (sân trũng + `4` lô cốt góc có cửa vào), **`Twin Towers`** (`2` tháp canh + cầu trên cao) |
| **Reconnect** | Loại trong vòng hiện tại (`ELIMINATE_CURRENT_ROUND`) |
| **Hiển thị địch** | Ẩn Nametag & HP đối thủ |

---

## Mục tiêu & luật chơi

Hai đội đối đầu trong đấu trường khép kín. **Điều kiện thắng duy nhất** của một vòng là **lấp đầy đủ `9/9` ô len ở chính giữa sân bằng màu len của đội mình**.

- Nếu hết `60s` mà chưa đội nào lấp đủ `9/9` ô len, vòng đấu **được tính Hòa** - **kể cả khi một đội đã hạ gục toàn bộ đối thủ**.
- Nếu cả hai đội đều bị hạ hết thành viên trước khi có đội đủ `9/9` len, vòng đấu được tính Hòa.
- Trong giải có số đội lẻ, mỗi vòng có `1` đội được xếp **Bye Round** (nghỉ vòng).

---

## Pha chọn Bonus Kit (`12s`, ẩn bản đồ) & trang bị theo map

Trong `12s` chọn Kit, người chơi được **đi lại tự do trong phòng chờ kín sau cổng bê tông đục** (`RED_CONCRETE` / `BLUE_CONCRETE`) và **không biết trước bản đồ** (`midTheme = "???"` trên HUD). Bản đồ chỉ được tiết lộ ngay khi cổng mở vào pha `COMBAT`. Mỗi khi một thành viên chọn hoặc đổi Kit, hotbar cả đội tự động cập nhật chủ sở hữu trực tiếp (`★ Bạn đang chọn`, `✗ Đã chọn bởi <Tên>`, `Bonus: <Tên>`).

- **Base Kit chung (toàn bộ `Unbreakable`):** full giáp da màu đội, `Stone Sword`, `Bow` + `6` mũi tên, **`Shears` (`Efficiency V`)** và **`64` len màu đội vô hạn mặc định ở tay phụ (`OFF_HAND`)** (tự do đổi vị trí/bấm `F` sang hotbar; tự bổ sung đầy `64` sau khi đặt trong hố `3x3` dù ở tay chính hay tay phụ).
- **`4` Bonus Kit duy nhất/đội** *(nếu chưa chọn khi hết giờ, tự gán lần lượt `Xạ Thủ -> Công Phá -> Hỗ Trợ -> Cơ Động`; bộ kỹ năng tự đổi theo bản đồ vừa mở)*:

| Bonus Kit | `Canal Bridges` | `Sunken Fortress` | `Twin Towers` |
| :--- | :--- | :--- | :--- |
| **Xạ Thủ (`RANGED`)** | `Crossbow (Quick Charge I)` + `8` tên + `1x Spark of Levitation` | `Crossbow (Piercing II, Quick Charge I)` + `6` tên + `3x Spectral Arrow` | `Bow (Power I)` + `Crossbow (Multishot)` + `8` tên |
| **Công Phá (`ASSAULT`)** | `1x Orb of Harming` + `2x Wind Charge` | `2x Splash Harming I` + `2x Cobweb (tự tan 6s)` | `1x Orb of Harming` + `1x Orb of Levitation` |
| **Hỗ Trợ (`HEALER`)** | `1x Splash Healing II` + `1x Spark of Regeneration` | `1x Orb of Regeneration` + `1x Splash Healing I` | `2x Splash Healing II` |
| **Cơ Động (`FLANKER`)** | `2x Spark of Speed` + `Sword (Knockback I)` | `2x Spark of Speed` + `Chainmail Chestplate` | `1x Spark of Speed` + `1x Spark of Levitation` + `Boots (Feather Falling III)` |

---

## Cơ chế đặc thù (`Sparks`, `Orbs`, `Wool Clutch`)

- **`Sparks` (kích hoạt tức thì):**
  - <img class="wiki-item-icon" src="./media/items/spark_speed.png" width="28" height="28" alt="spark_speed"> `Spark of Speed` (`mcc:spark_speed`): chuột phải nhận **`Speed II` (`6s`)**.
  - <img class="wiki-item-icon" src="./media/items/spark_regen.png" width="28" height="28" alt="spark_regen"> `Spark of Regeneration` (`mcc:spark_regen`): chuột phải hồi **`+1.5 HP/s` trong `4s` (`+6 HP`)** trực tiếp (không bị chặn bởi No-Regen).
  - <img class="wiki-item-icon" src="./media/items/spark_levitation.png" width="28" height="28" alt="spark_levitation"> `Spark of Levitation` (`mcc:spark_levitation`): chuột phải tự bay (**`Levitation III`, `2.0s`**); đánh chuột trái trúng địch hất bay địch (**`Levitation II`, `2.5s`**).
- **`Orbs` (ném diện rộng bán kính `3.5` block):**
  - <img class="wiki-item-icon" src="./media/items/orb_regen.png" width="28" height="28" alt="orb_regen"> `Orb of Regeneration` (`mcc:orb_regen`): tạo vùng hạt hồi **`+1.5 HP/s` trong `5s`** chỉ cho **đồng đội**.
  - <img class="wiki-item-icon" src="./media/items/orb_harming.png" width="28" height="28" alt="orb_harming"> `Orb of Harming` (`mcc:orb_harming`): cảnh báo **`0.5s`** rồi gây **`5.0` HP** sát thương chỉ lên **địch**.
  - <img class="wiki-item-icon" src="./media/items/orb_levitation.png" width="28" height="28" alt="orb_levitation"> `Orb of Levitation` (`mcc:orb_levitation`): áp **`Levitation II` (`3s`)** chỉ lên **địch**.
- **`Timed Cobweb`:** chỉ đặt được trong khu vực giao tranh ngoài hố len `3x3` và ngoài phòng spawn; **tự biến mất sau `6s`** (hoặc bị phá không rơi đồ).
- **Wool Clutch:** `Shears Efficiency V` + len màu đội vô hạn khi đặt vào `3x3`; mỗi ô len mới phát `mcc:bb.wool_place` **pitch tăng dần theo `1/9 -> 8/9`**, cảnh báo `mcc:bb.wool_steal_warn` + ActionBar cho đội địch khi đạt **`6/9`, `7/9`, `8/9`**, và phát `mcc:bb.wool_capture` khi khóa đủ `9/9`.
- **Tắt hồi máu tự nhiên:** `saturation` đặt bằng `0.0` đầu mỗi vòng và toàn bộ hồi máu tự nhiên (`SATIATED` / `REGEN`) bị hủy. Máu chỉ hồi từ bình hồi máu hoặc `Spark/Orb of Regeneration`.
- **Power-up tranh chấp (`Split-Pedestal Mid Pads`):** `2` bệ vật phẩm đặt tại `cz +/- 6..7` (có tầm nhìn thẳng xuống hố len `3x3`), có bệ phát sáng, cột hạt, vật phẩm `Glowing` và hologram đếm ngược mở khóa.
  - **Mở khóa:** **`13s`** sau khi bắt đầu giao tranh (chế độ `1v1` chỉ mở **`1` bệ** luân phiên sau **`11s`**).
  - **Cặp vật phẩm theo Map Theme:**

| Map Theme | Bệ 1 (Hồi máu) | Bệ 2 (Chiến thuật) |
| :--- | :--- | :--- |
| **Canal Bridges** | `1x Splash Healing II` | `2x Wind Charge` |
| **Sunken Fortress** | `1x Splash Healing II` | `1x Splash Slowness I` + `3x Spectral Arrow` |
| **Twin Towers** | `1x Splash Healing II` | `1x Splash Instant Damage I` |

---

## Hệ thống tính điểm

Hệ số chuẩn hóa theo số trận mỗi đội: `scale = clamp(9.0 / matchesPerTeam, 1.0, 2.0)`.

- **Thắng vòng:** `round(160 x scale)` xu đội (chia đều qua `awardTeamSplit`). Ví dụ: `10` đội = `160`; `4` đội = `240`; `3` đội = `320`.
- **Hòa vòng:** `round(60 x scale)` xu đội (chia đều). Ví dụ: `10` đội = `60`; `4` đội = `90`; `3` đội = `120`.
- **Hạ gục đối thủ:** `round(60 x scale / enemyTeamSize)` xu cá nhân (trước `scale`: `4v4 = 15`, `3v3 = 20`, `2v2 = 30`).

---

## Lưu ý

- Trong trường hợp đội có `> 4` người, các thành viên dư ngoài `4` Bonus Kit duy nhất được gán mặc định `Xạ Thủ` (`RANGED`).
- Nếu người chơi mất kết nối giữa pha `KIT_SELECT`, hệ thống tự động nhả quyền giữ Kit đó, làm mới hotbar đồng đội và xóa khỏi danh sách sống của vòng.
- Cửa sổ ghi nhận công hạ gục (`kill credit`) kéo dài **`10s`**, bao gồm cả trường hợp đối thủ tự sát bằng bình sát thương (`ThrownPotion`), `Orb`, hoặc rơi dung nham sau khi trúng đòn.
- `fireTicks` được đặt về `0` ngay khi chuyển sang pha giao tranh.
