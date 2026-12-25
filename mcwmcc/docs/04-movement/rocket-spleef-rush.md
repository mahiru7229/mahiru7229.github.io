---
title: Rocket Spleef Rush
category: Movement
group: movement
order: 6
description: 3 bản đồ đảo động (Classic, Journey, Temple), Elytra Stamina, Rocket Launcher 0.95s (Direct Hit +25%), Final Rush 30s cuối và xếp hạng độ cao Y.
---

# Rocket Spleef Rush

Minigame không chiến với **Elytra (có Stamina)**, **Rocket Launcher** và **Updraft**, xoay vòng qua **3 bản đồ đảo động** trong khi mặt đảo sập dần và vòng bo khép về **0m**.

| Thông số | Chi tiết |
| :--- | :--- |
| **Thể loại** | Không chiến Elytra & Phá đảo |
| **Thể thức** | 3 vòng |
| **Thời lượng** | 150s/vòng, 6s nghỉ giữa vòng (Round Over) và 5s đếm ngược |
| **Bản đồ** | Xoay vòng ngẫu nhiên 3 bản đồ: **Classic**, **Journey**, **Temple** (10 đảo xuất phát đối xứng + đảo trung tâm trung lập + đảo mới sinh động) |
| **Hiển thị đối thủ** | Ẩn Nametag & HP đối thủ |
| **Khi mất kết nối** | Loại vòng hiện tại |

---

## Mục tiêu & 3 bản đồ đảo động

Các đội xuất phát trên 10 đảo vành *(đảo trung tâm là khu vực trung lập, không đội nào xuất phát tại đó)*. Khi giải có từ 2 đội trở lên, vòng kết thúc ngay khi chỉ còn tối đa **1 đội** có thành viên sống sót.

| Bản đồ | Bố cục chính | Chu kỳ đảo mới sinh thêm | Sụp rìa ngoài |
| :--- | :--- | :--- | :---: |
| **Classic** | Đảo trung tâm + 4 bệ trung tầng cao + 10 đảo vành | **1 đảo/20s** ở tầng cao (cảnh báo cam +22s, đỏ +26s, sụp +29s) | Mỗi 12s |
| **Journey** | Đảo trung tâm + 10 đảo phóng | **2 đảo/16s** xoay góc theo đợt (cam +18s, đỏ +22s, sụp +25s) | Mỗi 10s |
| **Temple** | Đảo đền trung tâm (4 trụ đá + vòm dầm), 4 tàn tích trung tầng + 10 đảo ngoài | **1 đảo phế tích/24s** có cột chắn đạn (cam +24s, đỏ +28s, sụp +31s) | Mỗi 12s |

*(Khi vòng bo thu nhỏ dưới **9m** hoặc thời gian còn dưới **18s**, hệ thống ngừng sinh đảo mới.)*

---

## Trang bị, Elytra Stamina & Final Rush

- **Leather Helmet** (màu đội) và **Elytra** không bao giờ vỡ (tự đồng bộ lại nếu thiếu).
- **Elytra Stamina (hiển thị trên thanh XP):**
  - Bay lượn tiêu hao khoảng **13s** để cạn từ 100%; đáp xuống mặt rắn hồi đầy trong khoảng **2.5s**.
  - Trúng tên lửa đối thủ khóa hồi Stamina trong **2s**.
  - Khi Stamina cạn về 0% lúc đang lượn, **Elytra** tự gập **1.5s** *(chạm đất hoặc dùng **Updraft** để hủy trạng thái gập và hồi ngay **+25%** Stamina theo trần hiện tại)*.
  - Trần Stamina tối đa giảm dần theo tiến độ vòng: **100%** (0–45%) → **85%** (45–78%) → **70%** (78–100%).
- <img class="wiki-item-icon" src="./media/items/rsr_rocket_launcher.png" width="32" height="32" alt="Rocket Launcher"> **Rocket Launcher (Model 3D):** Hồi chiêu **0.95s**, tên lửa không trọng lực phá block bán kính **2.2** và đẩy lùi bán kính **4.4m** (hỗ trợ **Rocket Jumping**, tắt sát thương đồng đội). Trúng trực diện hoặc trong bán kính **1.8m** (**Direct Hit**) tăng **+25%** lực hất ngang.
- <img class="wiki-item-icon" src="./media/items/rsr_updraft.png" width="24" height="24" alt="Updraft"> <img class="wiki-item-icon" src="./media/items/rsr_updraft_empty.png" width="24" height="24" alt="Updraft hết sạc"> **Updraft & Final Rush:**
  - Khởi đầu **2 Charges**, tự động hồi **+1 Charge mỗi 10s** ngay cả khi đang bay, và hồi ngay **+1 Charge** khi hạ gục đối thủ *(chỉ cộng nếu người bắn còn sống)*.
  - **Final Rush (30s cuối vòng):** Giới hạn tối đa còn **1 Charge** và ngừng hồi tự động theo thời gian *(vẫn nhận +1 Charge khi hạ gục, tối đa 1)*.
- **Kill Credit 15s:** Người bắn vẫn nhận đủ xu hạ gục dù rơi trước nạn nhân.
- **Global Border Standard & trần bay cứng:** Bo thu tuyến tính về **0m** (True Damage tăng 4 giai đoạn, cơ chế **No-Flinch**); vượt quá trần bay cứng sẽ kích hoạt cảnh báo quá cao trên HUD.

---

## Bảng tính điểm (Scale-Aware) & Tie-break độ cao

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

*(Khi vòng kết thúc do hết **150s** hoặc chỉ còn 1 đội sống gồm nhiều đồng đội, những người chơi còn sống được **xếp hạng theo độ cao Y giảm dần**; chênh lệch độ cao ≤ 0.15 block sẽ chia đều trung bình các bậc Top Bonus đang chiếm giữ.)*

---

## Chiến thuật & Lưu ý

> [!TIP]
> Chủ động đáp nhẹ lên các **đảo động vừa sinh** để hồi đầy **Elytra Stamina** (chỉ mất ~2.5s), tránh để cạn 0% giữa không trung và bị gập cánh **1.5s** đúng lúc đang bị truy đuổi.

- Tận dụng **Direct Hit** (trúng trong 1.8m) để đẩy văng đối thủ ra ngoài vùng đảo an toàn khi bước vào **Final Rush (30s cuối)** — lúc này họ chỉ còn tối đa **1 Charge Updraft**.
- Thoát mạng trong pha giới thiệu hoặc đếm ngược đầu vòng bị loại ngay khỏi vòng đó.
