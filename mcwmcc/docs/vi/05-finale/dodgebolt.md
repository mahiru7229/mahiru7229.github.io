---
document_id: dodgebolt
title: Dodgebolt
category: Finale
group: finale
order: 1
status: active
last_updated: 2026-12-26
description: Chung kết Dodgebolt 1-hit KO, mặc định BO5, phát mũi tên xoay vòng, khóa bắn 2s, không Shot Clock, thu sàn 30s/23s, Double-KO và 0 xu thưởng.
---

# Dodgebolt

| Thông tin | Chi tiết |
| :--- | :--- |
| **Thể loại** | Chung kết đấu cung `1-hit KO` |
| **Thể thức** | Mặc định **`BO5`** (thắng `3` vòng); Admin tùy chỉnh **`BO1 / BO3 / BO5 / BO7`** và nhánh **`Top 2 / Top 4 / Top 8 / Không Dodgebolt`** |
| **Thời lượng** | Không giới hạn tổng; **`5s`** intro đầu vòng, **`6s`** Round Over (giữ thêm **`3s`** match point), **`30s` / `23s`** thu sàn, **không có Shot Clock** |
| **Bản đồ** | Bản đồ custom **Dodgebolt** (tác giả: [Vitruv](https://www.planetminecraft.com/member/vitruv/), Planet Minecraft) |
| **Reconnect** | Loại khỏi vòng hiện tại |
| **Hiển thị địch** | Ẩn Nametag & HP đối thủ; biểu tượng giữ mũi tên **chỉ hiện cho đồng đội và Observer** |

---

## Mục tiêu & luật chơi

Hai đội đứng ở hai nửa sàn đấu đối diện, dùng cung bắn hạ đối thủ (**`1` mũi tên trúng đích = loại ngay lập tức**). Không được phép bước qua vạch ngăn giữa sân. Đội loại hết thành viên bên kia thắng vòng; đội đạt đủ số vòng thắng trước trở thành nhà vô địch giải đấu và nhận <img class="wiki-item-icon" src="./media/items/champion_crown.png" width="32" height="32" alt="champion_crown"> **MCC Champion Crown** trong lễ trao giải. **Dodgebolt không cộng xu (`0` xu thưởng).**

---

## Cơ chế đặc thù

- **Phát mũi tên đầu vòng xoay vòng:** Đầu mỗi vòng, mỗi đội nhận sẵn `1` mũi tên xoay vòng theo thứ tự danh sách cố định (tự bỏ qua người đã loại hoặc offline) kèm thông báo công khai cho cả đội.
- **Khóa bắn `2s` đầu vòng:** Toàn bộ cung bị khóa bắn trong **`2s`** đầu sau khi mở di chuyển.
- **Chuyền mũi tên:** Bắn mũi tên xuống chính phần sân đội mình sẽ rơi lại tại chỗ; bắn trúng đồng đội **không gây sát thương** (`0` sát thương) và chuyền lại mũi tên.
- **Không có Shot Clock:** Người chơi giữ mũi tên tự do không giới hạn thời gian.
- **Thu sàn:**
  - Mỗi mạng bị hạ thu **`1` vòng sàn**.
  - Sau mỗi **`30s`** không có mạng hạ (rút còn **`23s`** khi tổng số người sống còn **`3`** trở xuống), sàn tự thu thêm `1` vòng.
  - Viền kính đỏ cảnh báo **`1.5s`** trước khi biến mất; quá trình thu sàn dừng lại khi kích thước còn dưới **`4` block**.
- **Double-KO:** Nếu hai người chơi cuối cùng của hai đội bị hạ cùng lúc, vòng đấu xử hòa và đấu lại.

---

## Lưu ý

- Người chơi mất kết nối trong **`5s` intro đầu vòng** bị loại thẳng khỏi vòng mà **không kích hoạt thu sàn** và không sinh thêm mũi tên; nếu cả đội rời hết trước khi giao tranh mở, đối thủ thắng vòng ngay.
- Mọi va chạm mũi tên bị bỏ qua ngoài lúc đang thi đấu.
- Trận đấu luôn duy trì đúng **`2` mũi tên** trên sân.
- Trên `mcc_hud`, dấu hiệu giữ mũi tên trên banner đôi cánh được ẩn với đối thủ nên **đội địch không thể thấy ai đang giữ mũi tên**.

*(Thông tin ghi nhận nguồn bản đồ và tài nguyên: [Bản quyền & Ghi nhận nguồn](../01-overview/credits-and-legal.md).)*
