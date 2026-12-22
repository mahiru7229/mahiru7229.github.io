---
title: Sky Battle
category: PvP
group: pvp
order: 2
description: Luật chơi, rương 3 tầng, Auto-Smelt, Creeper Spawn Egg, vòng bo kép 0m (Global Border Standard) và bảng tính điểm Sky Battle.
---

# Sky Battle

Minigame PvP sinh tồn trên cụm đảo nổi trên không, nơi các đội thu thập tài nguyên từ rương 3 tầng, dùng block bắc cầu và **Creeper Spawn Egg** để chiếm đảo trung tâm trước khi vòng bo kép khép lại.

| Thông số | Chi tiết |
| :--- | :--- |
| **Thể loại** | PvP sinh tồn trên không |
| **Thể thức** | 3 vòng |
| **Thời lượng** | 210s/vòng (**150s** khi ≤ 4 đội), 8s nghỉ giữa vòng và 5s đếm ngược |
| **Bản đồ** | Cụm đảo nổi gồm 10 đảo xuất phát, 4 đảo Hub và đảo trung tâm 2 tầng |
| **Hiển thị đối thủ** | Ẩn Nametag & HP đối thủ; bật độ đói và hồi máu tự nhiên |
| **Khi mất kết nối** | Loại vòng hiện tại |

---

## Mục tiêu & Luật thắng vòng

Các đội xuất phát tại những đảo rìa đối xứng quanh tâm đấu trường, thu thập trang bị từ rương rồi tiến vào đảo trung tâm 2 tầng.

- Thứ hạng vòng ưu tiên theo **thứ tự bị loại**: đội có thành viên bị loại sau cùng giành hạng 1 (kể cả khi thành viên đó cũng tử nạn sau đó trong giai đoạn cuối).
- Khi hết giờ mà vẫn còn nhiều đội sống sót, hệ thống phân hạng dựa trên số thành viên còn sống và tổng HP (không trao đồng hạng 1).

---

## Cơ chế đặc thù

- **Khóa rương đảo trống:** Chỉ rương trên đảo xuất phát có đội thi đấu mới được nạp vật phẩm và cho mở; rương tại đảo không có đội bị khóa hoàn toàn.
- **Hệ thống rương 3 tầng:**
  - **Starter Chest (đảo đội):** Vật phẩm cơ bản, gỗ, Stick và **Iron Ore**.
  - **Hub Chest (4 rương, tầng trung gian):** Vật phẩm chuyển tiếp trước khi tiến vào trung tâm.
  - **Center Chest (4 rương, trung tâm):** Trang bị mạnh nhất cùng **Creeper Spawn Egg** (giới hạn **1 quả/rương**, thời gian ngòi nổ khoảng **1.9s**).
- **Crafting & Auto-Smelt:** Bản đồ có sẵn **Crafting Table**; khi đào **Iron Ore**, quặng tự động nung thành **Iron Ingot**.
- **Vòng bo kép:** Áp dụng **Global Border Standard** thu ngang tuyến tính về **0m** (True Damage tăng 4 giai đoạn, cơ chế **No-Flinch** không giật hình) kèm **bo dọc** có cảnh báo trước **15s** trên HUD và hiệu ứng hạt ở cả trần lẫn sàn.
- **Block & Kill Credit:** Khối **Concrete** màu đội được tự động cấp lại theo luật chơi; cửa sổ ghi nhận hạ gục kéo dài **10s**, bao gồm đẩy rơi void và sát thương bo.

---

## Bảng tính điểm (xu cơ bản)

| Thành tích | Xu cơ bản | Áp dụng |
| :--- | :---: | :--- |
| Sống sót mỗi khi có 1 Player khác bị loại | +2 *(co giãn theo sĩ số)* | Cá nhân |
| Hạ gục đối thủ (Kill) | +40 | Cá nhân |
| Sống sót đến cuối vòng | +50 | Cá nhân |
| Đội sống sót cuối cùng | +50 | Đội |

### Thưởng thứ hạng đội cuối vòng (xu cơ bản, tự co giãn khi dưới 10 đội)

| Hạng | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **Xu đội** | +65 | +55 | +46 | +37 | +29 | +22 | +16 | +12 | +8 | +5 |

---

## Chiến thuật & Lưu ý

> [!TIP]
> Giá trị mỗi mạng hạ gục (+40 xu) lớn gần bằng thưởng sống sót cuối vòng (+50 xu). Giữ cao độ ở đảo trung tâm để đẩy rơi đối thủ thường mang lại tổng điểm cao hơn so với lùi ra rìa map.

- Khai thác **Iron Ore** ngay trên đảo xuất phát nhờ cơ chế **Auto-Smelt** để nhanh chóng chế tạo giáp sắt trước khi tiến vào Hub.
- Khi dùng **Creeper Spawn Egg**, tránh đặt gần đường rút duy nhất của đồng đội.
- Thoát mạng trong pha đếm ngược đầu vòng bị loại ngay khỏi vòng đó.
