---
document_id: sky_battle
title: Sky Battle
category: PvP
group: pvp
order: 2
status: active
last_updated: 2026-12-26
description: 3 bản đồ xoay vòng (Medieval, Candy Land, Mesa), Solo vs Team, rương 4 tầng, Creeper bom di động, TNT Jump, bo kép 0m và tính điểm.
---

# Sky Battle

| Thông tin | Chi tiết |
| :--- | :--- |
| **Thể loại** | PvP sinh tồn trên không |
| **Số vòng** | `3` vòng |
| **Thời lượng** | **`120s`/vòng** khi chế độ **Solo** (`1` người/đội); **`150s`** khi đội bình thường `<= 4` đội; **`210s`** khi `>= 5` đội (+ `6s` nghỉ giữa vòng `Round Over` + `5s` đếm ngược) |
| **Bản đồ** | Xoay vòng ngẫu nhiên không lặp **`3` bản đồ chuẩn MCC** (`sky_battle_0..2`): **`Medieval`** (lâu đài 2 tầng), **`Candy Land`** (bánh doughnut + thang máy nước `SOUL_SAND`), **`Mesa`** (hẻm núi đỏ nhiều tầng); mỗi bản đồ gồm `10` đảo đội, `10` đảo giữa, `4` đảo Hub (`DIAMOND_ORE`), và trung tâm (`2x DIAMOND_ORE`) |
| **Reconnect** | Loại trong vòng hiện tại (`ELIMINATE_CURRENT_ROUND`) |
| **Hiển thị địch** | Ẩn Nametag & HP đối thủ |

---

## Mục tiêu & luật chơi

Các đội xuất phát tại đảo rìa, thu thập tài nguyên từ rương và tiến vào đảo trung tâm trong khi vòng bo ngang và bo dọc thu hẹp. Đội chiến thắng vòng được xác định ưu tiên theo **thứ tự bị loại**: đội có thành viên bị loại **sau cùng** giành hạng `#1` (kể cả khi thành viên đó cũng tử nạn sau đó trong giai đoạn cuối). Khi hết giờ mà vẫn còn nhiều đội sống, phân hạng dựa trên số người sống và tổng HP (không trao đồng hạng `#1`).

---

## Trang bị khởi đầu (`Unbreakable`)

- Áo & mũ da màu đội, **`Stone Sword`** (ô `0`), **`Iron Pickaxe` (`Efficiency II`)** (ô `1`), **`Bow`** (ô `2`), **`8x Cooked Beef`** (ô `3`), **`3` mũi tên** (ô `8`).
- **Stack `64` bê tông màu đội vô hạn mặc định ở tay phụ (`OFF_HAND`)** (kiểu TGTTOS: tự do đổi vị trí/bấm `F`, tự nạp đầy đúng stack đang có khi đặt block hoặc chạy refill định kỳ - không nhân đôi stack vào hotbar, chặn vứt bỏ).

---

## Cơ chế đặc thù

- **Khóa rương đảo trống:** chỉ những rương trên đảo xuất phát **có đội chơi** mới được nạp vật phẩm và cho phép mở; rương tại đảo không có đội bị khóa hoàn toàn.
- **Hệ thống rương random `4` tầng (tự phân tách `Solo` vs `Team`):**
  - **Quy tắc chế độ:** chỉ khi mọi đội đều có **`1` người (`maxTeamSize <= 1`)** mới kích hoạt **`Sky Battle Solo`** (`120s`/vòng, rương Starter cá nhân và dùng **`Spark of Regeneration`** tự hồi thay `Orb of Regeneration` ở rương Hub). Từ **`>= 2` người/đội**, luôn áp dụng **`Sky Battle` đội bình thường** (rương Starter đầy đủ cho đồng đội & `Orb of Regeneration` diện rộng).
  - **Tier 0 - Starter (Đảo đội):** giáp nhẹ, `IRON_INGOT` (`1` ở Solo / `2` ở Team), gỗ/Sticks, mũi tên (`4` ở Solo / `8` ở Team), `Golden Apple`, `1x TNT` (thêm `Chainmail Chestplate` ở chế độ Team).
  - **Tier 1 - Mid Island:** giáp sắt ngẫu nhiên, `Iron Sword` hoặc `Crossbow (Quick Charge I)`, tên, `TNT`, `Cobweb`, `Splash Healing I`, <img class="wiki-item-icon" src="./media/items/spark_speed.png" width="22" height="22" alt="spark_speed"> **`Spark of Speed`** / <img class="wiki-item-icon" src="./media/items/spark_levitation.png" width="22" height="22" alt="spark_levitation"> **`Spark of Levitation`**, và `50%` **`Fishing Rod`** (câu trúng địch ghi nhận `lastDamager` `10s`).
  - **Tier 2 - Hub (`4` đảo):** giáp sắt, `Crossbow (Quick Charge I)` hoặc `Bow (Power I)`, `Ender Pearl`, `Golden Apple`, `TNT`, và <img class="wiki-item-icon" src="./media/items/spark_regen.png" width="22" height="22" alt="spark_regen"> **`Spark of Regeneration`** *(Solo)* hoặc <img class="wiki-item-icon" src="./media/items/orb_regen.png" width="22" height="22" alt="orb_regen"> **`Orb of Regeneration`** *(Team)* / <img class="wiki-item-icon" src="./media/items/orb_harming.png" width="22" height="22" alt="orb_harming"> **`Orb of Harming`** / <img class="wiki-item-icon" src="./media/items/spark_levitation.png" width="22" height="22" alt="spark_levitation"> **`Spark of Levitation`**.
  - **Tier 3 - Center (`4` rương Trung tâm, có Hologram `★ CENTER LOOT ★`):** `Iron Chestplate (Prot I)`, `Iron Sword (Sharp I)`, mảnh giáp `Diamond`, `2x Ender Pearl`, <img class="wiki-item-icon" src="./media/items/creeper_bomb.png" width="24" height="24" alt="creeper_bomb"> **`Creeper Bomb x1`** (`mcc:creeper_bomb`), `2x TNT`, và <img class="wiki-item-icon" src="./media/items/orb_harming.png" width="22" height="22" alt="orb_harming"> **`Orb of Harming`** / <img class="wiki-item-icon" src="./media/items/orb_levitation.png" width="22" height="22" alt="orb_levitation"> **`Orb of Levitation`** / `Splash Harming`.
- **Rơi đồ chọn lọc:** khi bị hạ gục **trên đảo** (không phải rơi `VOID`), tự động rơi ra vật phẩm giá trị đang mang (lọc bỏ bê tông màu đội vô hạn, giáp da và đồ khởi đầu `Unbreakable`).
- **Creeper bom di động:** ngay khi sinh ra từ trứng, `Creeper` lập tức vào hoạt ảnh kích nổ (`setIgnited(true)` + `ignite()`, bán kính nổ `3`, ngòi **`38` ticks ≈ `1.9s`**). `Creeper` không bị tiêu diệt sớm bởi đòn đánh hay sát thương môi trường; người chơi có thể đánh/bắn để đẩy văng làm bom di động (vận tốc ngang **`1.20`** thường / **`1.45`** khi chạy nước rút, vòng cung đứng **`0.45`**) và quyền ghi công hạ gục (`creeperOwnerTag`) được cập nhật theo người đánh cuối.
- **TNT Jump tăng cường:** `TNT` đặt ra tự châm ngòi tức thì (`40` ticks = **`2.0s`**). Khi `TNT` phát nổ trong bán kính **`5.0` block** quanh chính chủ đặt, người chơi nhận lực đẩy mạnh hơn theo hướng thoát/hướng nhìn, sát thương tự gây từ `TNT` bị giới hạn tối đa **`4.0` HP gốc**, và sát thương rơi tiếp đất trong cửa sổ **`4.5s`** giảm còn `40%` (tối đa **`2.0` HP**).
- **`Cobweb` tự tan & `Ender Pearl` 0 sát thương:** `Cobweb` đặt ra tự xóa sau **`12s`**; dịch chuyển bằng `Ender Pearl` không gây sát thương va chạm lẫn sát thương rơi (`200ms`).
- **Vòng lặp Crafting & Auto-Smelt:** bản đồ giữ `Crafting Table`, **`IRON_ORE`** (rơi thẳng `IRON_INGOT`) và **`DIAMOND_ORE`** tại đảo Hub & Trung tâm (rơi thẳng **`DIAMOND`**).
- **Vòng bo kép:** áp dụng **Global Border Standard** thu ngang về **`0m`** (không giật animation) kèm **bo dọc** có cảnh báo trước **`15s`** trên HUD và hạt particle tại cả trần lẫn sàn (`centerY - 5`).

---

## Hệ thống tính điểm (xu cơ bản)

- Sống sót mỗi khi có `1` người chơi khác bị loại: **`+2` xu** (co giãn theo số người tham gia).
- Hạ gục đối thủ: **`+40` xu** / kill.
- Thưởng sống sót cuối vòng: **`+50` xu**.
- Thưởng đội cuối cùng sống sót: **`+50` xu**.
- Thưởng thứ hạng đội (bảng `10` đội, tự co giãn khi `< 10` đội): **`65 / 55 / 46 / 37 / 29 / 22 / 16 / 12 / 8 / 5` xu**.

---

## Lưu ý

- Trong giai đoạn `GAME_INTRO` và `COUNTDOWN`, toàn bộ thao tác mở rương cạnh spawn, chạy, nhảy, đặt/phá block và dùng item đều bị khóa.
- Độ đói (`Hunger`) và hồi máu tự nhiên được **bật** trong Sky Battle.
- Mọi người chơi thoát mạng trong pha `COUNTDOWN` bị loại ngay khỏi vòng để tránh giữ vị trí ảo.
- Khối bê tông màu đội là **stack `64` vô hạn** (có tác vụ nạp bù định kỳ làm lớp bảo vệ phụ); cửa sổ ghi nhận hạ gục (`lastDamager`) kéo dài **`10s`**, bao gồm đẩy rơi hư không và sát thương bo.
