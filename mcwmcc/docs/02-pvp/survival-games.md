---
title: Survival Games
category: PvP
group: pvp
order: 3
description: Luật chơi Battle Royale, Grace Period 12 giây, Airdrop mỗi 75 giây (chiếm giữ 4 giây), Global Border Standard và bảng tính điểm Survival Games.
---

# Survival Games

Minigame Battle Royale PvP quy mô lớn diễn ra trong một trận duy nhất, kết hợp **Grace Period 12s**, cuộc đua chiếm giữ **Airdrop** và mức thưởng thứ hạng đội rất cao.

| Thông số | Chi tiết |
| :--- | :--- |
| **Thể loại** | Battle Royale PvP |
| **Thể thức** | 1 trận duy nhất |
| **Thời lượng** | 360s (**225s** khi ≤ 4 đội), gồm **12s Grace Period** đầu trận |
| **Bản đồ** | 4 quần xã địa hình có vật cản che chắn tự nhiên và 6 điểm rơi Airdrop |
| **Hiển thị đối thủ** | Ẩn Nametag & HP đối thủ; bật độ đói và hồi máu tự nhiên |
| **Khi mất kết nối** | Loại khỏi trận |

---

## Mục tiêu & Diễn biến trận đấu

Các đội xuất phát đối xứng quanh tâm đấu trường và nhanh chóng thu thập vũ khí, giáp (bao gồm cả mũ giáp), cung tên và thức ăn từ rương rải rác trên bản đồ để trở thành đội sống sót cuối cùng:

1. **Grace Period (12s đầu):** Tắt hoàn toàn PvP và sát thương từ sàn dung nham để các đội tản ra mở rương an toàn.
2. **Giai đoạn sinh tồn & giao tranh:** PvP mở, vòng bo thu hẹp dần về trung tâm và **Airdrop** định kỳ xuất hiện để kéo các đội vào điểm nóng.
3. **Phân định thứ hạng:** Ưu tiên **thứ tự bị loại**. Nếu hết giờ mà vẫn còn nhiều đội sống, phân hạng dựa trên số thành viên sống sót và tổng HP (không trao đồng hạng 1).

---

## Cơ chế đặc thù

- **Địa hình & rương trang bị:** 4 quần xã có bố trí vật cản địa hình (cây, tường tàn tích, trụ đá, gò đất) không chắn bục xuất phát hay điểm rơi Airdrop. Nguồn vật phẩm gồm **Cornucopia** (trung tâm), **Outer** (vòng ngoài, có đủ mũ giáp) và **Airdrop**.
- **Airdrop mỗi 75s:** Hòm tiếp tế hạ xuống mặt sàn (**Y = 65**), hiển thị trực tiếp tọa độ `X / Y / Z` trên HUD. Để mở khóa và nhận thưởng, đội cần **chiếm giữ liên tục 4s** tại vị trí hòm (tiến độ chiếm hiển thị trên HUD).
- **Vòng bo (Global Border Standard):** Thu tuyến tính về **0m** với True Damage tăng qua 4 giai đoạn và cơ chế **No-Flinch** không giật hình.
- **Giới hạn thao tác:** Người chơi **không được phép đặt hoặc phá block** suốt trận đấu; mọi tương tác mở rương và dùng vật phẩm đều bị khóa trước khi vòng bắt đầu.

> [!IMPORTANT]
> **Survival Games** áp dụng chính sách mất kết nối loại khỏi toàn bộ trận đấu (kể cả khi rời trong pha giới thiệu hoặc đếm ngược). Điểm hạng đội rất cao (từ +50 đến +550 xu cơ bản), vì vậy giữ quân số sống sót quan trọng không kém số mạng hạ gục.

---

## Bảng tính điểm (xu cơ bản)

| Thành tích | Xu cơ bản | Áp dụng |
| :--- | :---: | :--- |
| Sống sót mỗi khi có 1 Player khác bị loại | +3 | Cá nhân |
| Hạ gục đối thủ (Kill) | +65 | Cá nhân |
| Chiếm thành công Airdrop | +125 | Đội |
| Đội sống sót cuối cùng | +100 | Đội |

### Thưởng thứ hạng đội cuối trận (xu cơ bản, tự co giãn khi dưới 10 đội)

| Hạng | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **Xu đội** | +550 | +430 | +340 | +270 | +215 | +170 | +130 | +100 | +75 | +50 |

---

## Chiến thuật & Lưu ý

- Trong **12s Grace Period**, tranh thủ cướp nhanh rương **Cornucopia** hoặc rút ngay về các cụm rương **Outer** rồi tập hợp đội hình trước khi PvP mở.
- Khi **Airdrop** hạ xuống, hãy cử đồng đội che chắn trong lúc 1 người giữ vị trí đủ **4s**, hoặc phục kích đội đối thủ đang tiến vào chiếm hòm.
