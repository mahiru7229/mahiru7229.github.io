---
title: Hole in the Wall
category: Movement
group: movement
order: 3
description: Luật né 24 mẫu tường trượt, tư thế bò bằng phím Shift, Fake Wall, 3 mốc thu sàn và bảng tính điểm Hole in the Wall.
---

# Hole in the Wall

Sinh tồn trên sàn đấu lơ lửng bằng cách quan sát và vượt qua những bức tường có khoét lỗ trượt tới từ bốn hướng với tốc độ và mật độ tăng dần.

| Thông số | Chi tiết |
| :--- | :--- |
| **Thể loại** | Di chuyển & Phản xạ |
| **Thể thức** | 3 vòng |
| **Thời lượng** | 160s/vòng và 8s nghỉ giữa vòng |
| **Bản đồ** | Sàn vuông trên không, thu hẹp theo 3 mốc thời gian |
| **Hiển thị đối thủ** | Có **Visibility Boots** ẩn người chơi đội khác |
| **Khi mất kết nối** | Loại vòng hiện tại |

---

## Mục tiêu & Diễn biến vòng đấu

Những bức tường trượt ngang qua sàn đấu từ Bắc, Nam, Đông hoặc Tây. Người chơi cần nhanh chóng xác định vị trí khe hở để chạy, nhảy hoặc chui qua nhằm tránh bị đẩy rơi xuống khoảng không. Vòng đấu kết thúc khi hết **160s** hoặc chỉ còn **1 Player** sống sót.

---

## Cơ chế đặc thù

- **Tư thế bò qua khe thấp:** Nhấn giữ phím `Shift` khi đối mặt khe hở cao 1 block để tự động chuyển sang tư thế bò và lách qua mượt mà.
- **24 mẫu tường & tăng áp lực liên tục:** Bộ tường gồm 12 mẫu tiêu chuẩn và 12 mẫu nâng cao. Trận đấu khởi đầu với **1 tường** mỗi đợt, tăng lên **2 tường song song từ giây 45** và **3 tường song song từ giây 90**, kèm tốc độ trượt nhanh dần.
- **Fake Wall (Tường giả):** Từ giây **60** trở đi, các bức tường làm từ kính tím (**Magenta**) có thể xuất hiện để đánh lạc hướng. Tường giả tự biến mất trước khi chạm tâm sàn và không đẩy rơi người chơi.
- **Sàn đấu thu hẹp & nứt vỡ:** Vòng rìa sàn lần lượt thu hẹp ở các mốc **40s**, **80s** và **115s**. Từ giây **120** trở đi, các ô sàn ngẫu nhiên bắt đầu nứt vỡ mỗi **4s**.

---

## Bảng tính điểm (xu cơ bản)

| Thành tích | Xu cơ bản | Áp dụng |
| :--- | :---: | :--- |
| Sống sót mỗi khi có 1 Player khác rơi | +2 | Cá nhân |
| Vượt qua mỗi bức tường thật | +2 | Cá nhân |
| Hạng 1 cuối vòng | +100 | Cá nhân |
| Hạng 2 cuối vòng | +70 | Cá nhân |
| Hạng 3 cuối vòng | +30 | Cá nhân |

---

## Chiến thuật & Lưu ý

> [!TIP]
> Bật **Visibility Boots** ngay đầu vòng để không bị đối thủ che khe hở ở các giây cuối, và luôn quay về gần tâm sàn sau mỗi đợt tường để rút ngắn quãng đường di chuyển cho hướng tiếp theo.

- Khi thấy khe hở thấp sát sàn, giữ `Shift` sớm trước khi tường chạm người thay vì đợi tới sát mặt.
- Trong giai đoạn từ giây **60**, ưu tiên kiểm tra màu tường trước khi lao ra mép sàn để tránh bị **Fake Wall** đánh lừa.
