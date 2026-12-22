---
title: Hole in the Wall
category: Movement
group: movement
order: 3
description: Luật né tường trên sàn 13×13 thu nhỏ dần, tối đa 2 tường đồng thời, tư thế bò bằng phím Shift, Fake Wall và bảng tính điểm Scale-Aware.
---

# Hole in the Wall

Sinh tồn trên sàn đấu lơ lửng khởi đầu **13×13** bằng cách quan sát và vượt qua những bức tường có khoét lỗ trượt tới từ nhiều hướng với tốc độ tăng dần.

| Thông số | Chi tiết |
| :--- | :--- |
| **Thể loại** | Di chuyển & Phản xạ |
| **Thể thức** | 3 vòng |
| **Thời lượng** | 160s/vòng, 8s nghỉ giữa vòng và 5s đếm ngược |
| **Bản đồ** | Sàn vuông **13×13** trên không, thu nhỏ theo 3 mốc thời gian |
| **Hiển thị đối thủ** | Có **Visibility Boots** (mặc định `TEAM_ONLY`); hiệu ứng **Jump Boost II** |
| **Khi mất kết nối** | Loại vòng hiện tại |

---

## Mục tiêu & Diễn biến vòng đấu

Các bức tường có khoét lỗ trượt ngang qua sàn đấu từ nhiều hướng. Player tận dụng tốc độ, hiệu ứng **Jump Boost II** hoặc tư thế bò để lách qua khe hở nhằm trụ lại trên sàn. Mọi Player **cùng sống sót hết 160s** đều **đồng nhận đủ thưởng Top 1**.

---

## Cơ chế đặc thù

- **Thu hẹp sàn & nứt ô:** Sàn đấu lần lượt thu từ **13×13** xuống **11×11 (40s)**, **9×9 (80s)** và **7×7 (115s)**. Từ giây **120** trở đi, các ô sàn ngẫu nhiên bắt đầu nứt vỡ.
- **Đa tường đồng thời & lọc mẫu công bằng:** Tối đa **2 tường** xuất hiện cùng lúc trên sân (giãn cách và không xóa đè block của nhau). Mọi mẫu tường đều đảm bảo có ít nhất 1 khe hở nằm trọn trong bán kính sàn hiện tại.
- **Fake Wall (Tường giả):** Từ giây **60** trở đi, các bức tường làm từ kính màu tím (**Magenta**) có thể xuất hiện để đánh lạc hướng. Tường giả cho phép đi xuyên qua và không có cảnh báo trước trên HUD.
- **Tư thế bò bằng phím `Shift`:** Nhấn giữ `Shift` để thu nhỏ cơ thể lách qua khe hở cao 1 block. Mỗi lần bò kéo dài tối đa **2.5s** kèm hồi chiêu **1.5–2s** (chỉ tự đứng dậy khi phía trên đầu không có block cản; trạng thái hồi chiêu hiển thị trực tiếp trên HUD).

---

## Bảng tính điểm (Scale-Aware theo `N` người chơi)

| Thành tích | Xu cơ bản | Áp dụng |
| :--- | :--- | :--- |
| Vượt qua mỗi bức tường thật | +2 | Cá nhân |
| Sống sót mỗi khi 1 Player khác rơi | `max(2, round(50 / (N - 1)))` (`N = 6`: +10, `N = 12`: +5, `N = 40`: +2) | Cá nhân |

### Top Bonus cuối vòng (theo quy mô `N`)

| Quy mô `N` | Top 1 | Top 2 | Top 3 |
| :--- | :---: | :---: | :---: |
| `N ≤ 8` | +80 | +40 | — |
| `N = 9–16` | +90 | +55 | +25 |
| `N ≥ 17` | +100 | +70 | +30 |

---

## Chiến thuật & Lưu ý

> [!TIP]
> Bật **Visibility Boots** (`TEAM_ONLY` hoặc `HIDE_ALL`) ngay đầu vòng để không bị đối thủ che khe hở ở các giây cuối, và luôn quay về gần tâm sàn sau mỗi đợt tường để rút ngắn quãng đường cho hướng tiếp theo.

- Khi đối mặt khe hở thấp 1 block, chỉ giữ `Shift` ngay trước khi qua tường để tránh hết thời lượng **2.5s** hoặc rơi vào thời gian hồi chiêu **1.5–2s** đúng lúc tường tiếp theo tới.
- Từ mốc **60s**, ưu tiên kiểm tra màu tường trước khi lao ra mép sàn để không bị **Fake Wall** đánh lừa.
