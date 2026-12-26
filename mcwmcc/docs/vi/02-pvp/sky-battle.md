---
document_id: sky_battle
title: Sky Battle
category: PvP
group: pvp
order: 2
status: active
last_updated: 2026-12-26
description: 3 bản đồ xoay vòng (Medieval, Candy Land, Mesa), Solo vs Team, rương 4 tầng, Creeper Bomb di động, TNT Jump, bo kép 0m và tính điểm.
---

# Sky Battle

| Thông tin | Chi tiết |
| :--- | :--- |
| **Thể loại** | PvP sinh tồn trên không |
| **Số vòng** | `3` vòng |
| **Thời lượng** | **`120s`/vòng** khi chế độ **Solo** (`1` người/đội); **`150s`** khi đội bình thường `<= 4` đội; **`210s`** khi `>= 5` đội (+ `6s` Round Over + `5s` đếm ngược) |
| **Bản đồ** | Xoay vòng không lặp **`3` bản đồ**: **Medieval** (lâu đài 2 tầng), **Candy Land** (bánh doughnut + thang máy nước), **Mesa** (hẻm núi đỏ nhiều tầng); mỗi bản đồ gồm `10` đảo đội, `10` đảo giữa, `4` đảo Hub (quặng kim cương), và trung tâm (`2x` quặng kim cương) |
| **Reconnect** | Loại khỏi vòng hiện tại |
| **Hiển thị địch** | Ẩn Nametag & HP đối thủ |

---

## Mục tiêu & luật chơi

Các đội xuất phát tại đảo rìa, thu thập tài nguyên từ rương và tiến vào đảo trung tâm khi vòng bo ngang và bo dọc thu hẹp. Đội chiến thắng vòng được xác định ưu tiên theo **thứ tự bị loại**: đội có thành viên bị loại **sau cùng** giành hạng `#1` (kể cả khi thành viên đó tử nạn sau đó trong giai đoạn cuối). Khi hết giờ mà vẫn còn nhiều đội sống, phân hạng dựa trên số người sống và tổng HP (không trao đồng hạng `#1`).

---

## Trang bị khởi đầu (Không hỏng)

- Áo & mũ da màu đội, **Stone Sword** (ô `0`), **Iron Pickaxe (Efficiency II)** (ô `1`), **Bow** (ô `2`), **`8x` Cooked Beef** (ô `3`), **`3` mũi tên** (ô `8`).
- **`64` bê tông màu đội vô hạn** mặc định ở tay phụ (tự do chuyển vị trí bằng phím `F`; tự nạp đầy khi đặt block và không thể vứt bỏ).

---

## Cơ chế đặc thù

- **Khóa rương đảo trống:** Chỉ rương trên đảo xuất phát có đội chơi mới chứa đồ và cho phép mở; rương tại đảo trống bị khóa hoàn toàn.
- **Rương ngẫu nhiên `4` tầng (Solo vs Team):**
  - **Quy tắc chế độ:** **Sky Battle Solo** chỉ kích hoạt khi mọi đội đều có `1` người (`120s`/vòng, rương Starter cá nhân và Spark of Regeneration ở đảo Hub). Từ `2` người/đội trở lên luôn áp dụng **Team Sky Battle** (rương Starter đầy đủ cho đồng đội và Orb of Regeneration diện rộng ở đảo Hub).
  - **Tier 0 - Starter (Đảo đội):** Giáp nhẹ, phôi sắt (`1` Solo / `2` Team), gỗ/que, mũi tên (`4` Solo / `8` Team), Golden Apple, `1x` TNT (thêm Chainmail Chestplate ở chế độ Team).
  - **Tier 1 - Mid Island:** Giáp sắt ngẫu nhiên, Iron Sword hoặc Crossbow (Quick Charge I), tên, TNT, Cobweb, Splash Healing I, <img class="wiki-item-icon" src="./media/items/spark_speed.png" width="22" height="22" alt="spark_speed"> **Spark of Speed** / <img class="wiki-item-icon" src="./media/items/spark_levitation.png" width="22" height="22" alt="spark_levitation"> **Spark of Levitation**, và `50%` Fishing Rod (câu trúng địch ghi nhận công hạ gục `10s`).
  - **Tier 2 - Hub (`4` đảo):** Giáp sắt, Crossbow (Quick Charge I) hoặc Bow (Power I), Ender Pearl, Golden Apple, TNT, và <img class="wiki-item-icon" src="./media/items/spark_regen.png" width="22" height="22" alt="spark_regen"> **Spark of Regeneration** *(Solo)* hoặc <img class="wiki-item-icon" src="./media/items/orb_regen.png" width="22" height="22" alt="orb_regen"> **Orb of Regeneration** *(Team)* / <img class="wiki-item-icon" src="./media/items/orb_harming.png" width="22" height="22" alt="orb_harming"> **Orb of Harming** / <img class="wiki-item-icon" src="./media/items/spark_levitation.png" width="22" height="22" alt="spark_levitation"> **Spark of Levitation**.
  - **Tier 3 - Center (`4` rương Trung tâm, có nhãn `CENTER LOOT`):** Iron Chestplate (Prot I), Iron Sword (Sharp I), mảnh giáp Diamond, `2x` Ender Pearl, <img class="wiki-item-icon" src="./media/items/creeper_bomb.png" width="24" height="24" alt="creeper_bomb"> **`1x` Creeper Bomb**, `2x` TNT, và <img class="wiki-item-icon" src="./media/items/orb_harming.png" width="22" height="22" alt="orb_harming"> **Orb of Harming** / <img class="wiki-item-icon" src="./media/items/orb_levitation.png" width="22" height="22" alt="orb_levitation"> **Orb of Levitation** / Splash Harming.
- **Rơi đồ chọn lọc:** Khi bị hạ gục trên đảo (không phải rơi vực), người chơi rơi ra vật phẩm giá trị đang mang (bỏ qua bê tông màu đội vô hạn, giáp da và đồ khởi đầu không hỏng).
- **Creeper Bomb di động:** Tự châm ngòi ngay khi sinh ra (bán kính nổ `3`, thời gian nổ `1.9s`). Không thể bị hạ sớm bởi đòn đánh hay sát thương môi trường; người chơi có thể đánh hoặc bắn để hất văng (tốc độ ngang `1.20` khi đi / `1.45` khi chạy nước rút, vòng cung đứng `0.45`), và công hạ gục chuyển cho người đánh cuối.
- **TNT Jump tăng cường:** TNT đặt ra tự châm ngòi ngay (`2.0s`). Khi nổ trong bán kính `5.0` block quanh chính người đặt, nó đẩy mạnh theo hướng thoát/hướng nhìn, giới hạn sát thương tự gây tối đa **`4.0` HP**, và giảm sát thương rơi tiếp đất trong **`4.5s`** còn `40%` (tối đa **`2.0` HP**).
- **Cobweb & Ender Pearl:** Cobweb đặt ra tự xóa sau **`12s`**. Dịch chuyển bằng Ender Pearl không gây sát thương va chạm lẫn sát thương rơi.
- **Chế tạo & Tự nung quặng:** Bản đồ giữ Crafting Table, **Quặng Sắt** (rơi thẳng phôi sắt) và **Quặng Kim Cương** tại đảo Hub & Trung tâm (rơi thẳng kim cương).
- **Vòng bo kép:** Áp dụng **Global Border Standard** thu ngang về **`0m`** (không giật hình) kèm **bo dọc** có cảnh báo trước **`15s`** trên HUD và hạt hiệu ứng ở trần/sàn (`5` block dưới tâm đấu trường).

---

## Hệ thống tính điểm (xu cơ bản)

- Sống sót mỗi khi có `1` người chơi khác bị loại: **`+2` xu** (co giãn theo số người tham gia).
- Hạ gục đối thủ: **`+40` xu** / kill.
- Thưởng sống sót cuối vòng: **`+50` xu**.
- Thưởng đội cuối cùng sống sót: **`+50` xu**.
- Thưởng thứ hạng đội (bảng `10` đội, tự co giãn khi `< 10` đội): **`65 / 55 / 46 / 37 / 29 / 22 / 16 / 12 / 8 / 5` xu**.

---

## Lưu ý

- Trước khi vòng bắt đầu, mọi thao tác mở rương, chạy, nhảy, đặt/phá block và dùng vật phẩm đều bị khóa.
- Độ đói (**Hunger**) và hồi máu tự nhiên được **bật** trong Sky Battle.
- Thoát game trong pha đếm ngược sẽ bị loại ngay khỏi vòng.
- Thời gian ghi nhận công hạ gục kéo dài **`10s`**, gồm cả đẩy rơi vực và sát thương bo.
