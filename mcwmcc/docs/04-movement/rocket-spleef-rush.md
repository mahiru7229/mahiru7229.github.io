---
title: Rocket Spleef Rush
category: Movement
group: movement
order: 6
description: Luật không chiến Elytra trên 10 đảo vành + 1 đảo giữa, Rocket Launcher, Updraft (hồi 10s), Global Border Standard 0m và điểm Scale-Aware.
---

# Rocket Spleef Rush

Minigame không chiến với **Elytra** và **Rocket Launcher** trên cụm **10 đảo vành đối xứng** cùng **1 đảo trung tâm trung lập**, nơi mặt đảo sập dần từ ngoài vào trong và vòng bo khép về **0m**.

| Thông số | Chi tiết |
| :--- | :--- |
| **Thể loại** | Không chiến Elytra & Phá đảo |
| **Thể thức** | 3 vòng |
| **Thời lượng** | 150s/vòng, 8s nghỉ giữa vòng và 5s đếm ngược |
| **Bản đồ** | **10 đảo vành đối xứng** (mỗi đội 1 đảo) + **1 đảo trung tâm trung lập** |
| **Hiển thị đối thủ** | Ẩn Nametag & HP đối thủ |
| **Khi mất kết nối** | Loại vòng hiện tại |

---

## Mục tiêu & Diễn biến vòng đấu

Các đội xuất phát trên **10 đảo vành** *(đảo trung tâm là khu vực trung lập, không đội nào xuất phát tại đó)*. Player dùng **Rocket Launcher** bắn nổ block dưới chân đối thủ, kết hợp **Elytra** và **Updraft** để trụ lại trên không khi các hòn đảo sập dần từ ngoài vào trong.

- **Global Border Standard:** Vòng bo thu tuyến tính về **0m** (True Damage tăng 4 giai đoạn, cơ chế **No-Flinch** không giật hình).
- **Trần bay cứng:** Vượt quá độ cao giới hạn sẽ kích hoạt cảnh báo quá cao trên HUD và ngăn giữ độ cao vô hạn.

---

## Trang bị & Cơ chế đặc thù

- **Leather Helmet** (màu đội) và **Elytra** không bao giờ vỡ (tự động đồng bộ lại nếu thiếu).
- **Rocket Launcher:** Hồi chiêu **1.1s**, nổ phá block đảo và đẩy văng Player (hỗ trợ **Rocket Jumping**; tắt sát thương đồng đội).
- **Updraft (tối đa 2 Charges):** Đẩy thẳng người lên cao.
  - Tự động hồi **+1 Charge mỗi 10s** ngay cả khi đang bay trên không.
  - Hồi ngay **+1 Charge** khi hạ gục đối thủ *(chỉ cộng nếu người bắn vẫn còn sống)*.
- **Kill Credit 15s:** Nếu người bắn rơi xuống trước nạn nhân, người bắn vẫn nhận đầy đủ xu hạ gục.

---

## Bảng tính điểm (Scale-Aware theo `N` người chơi)

| Thành tích | Xu cơ bản | Áp dụng |
| :--- | :--- | :--- |
| Sống sót mỗi khi 1 Player khác rơi | `max(3, round(72 / (N - 1)))` (`2×2`: +24, `3×2`: +14, `4×3`: +7, `10×4`: +3) | Cá nhân |
| Hạ gục đối thủ | +20 | Cá nhân |

### Top Bonus cuối vòng (theo quy mô `N`)

| Quy mô `N` | Phân bổ Top Bonus |
| :--- | :--- |
| `N ≤ 5` | 75 / 35 |
| `N = 6–8` | 75 / 45 / 25 |
| `N = 9–16` | 75 / 55 / 40 / 25 / 15 |
| `N ≥ 17` | 65 / 50 / 40 / 30 / 25 / 20 / 15 / 10 / 8 / 5 |

*(Nhiều Player cùng sống sót hết 150s sẽ chia đều trung bình các mức Top đang chiếm giữ.)*

---

## Chiến thuật & Lưu ý

> [!TIP]
> Luôn giữ lại tối thiểu **1 Charge Updraft dự phòng** để cứu bản thân khi bị tên lửa đối thủ hất văng xuống dưới mặt đảo; đồng thời để ý cảnh báo **quá cao** khi dùng **Rocket Jumping** ở giữa vòng.

- Nhắm bắn vào cụm đông đang đứng trên một hòn đảo nhỏ dễ tạo hiệu ứng đẩy dây chuyền, giúp hồi ngay **+1 Charge Updraft** nếu có mạng hạ gục.
- Thoát mạng trong pha giới thiệu hoặc đếm ngược đầu vòng bị loại ngay khỏi vòng đó.
