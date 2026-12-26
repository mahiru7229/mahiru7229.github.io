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
| **Thời lượng** | Không giới hạn tổng; **`5s`** intro đầu vòng, **`6s`** nghỉ cuối vòng (`Round Over`, giữ thêm **`3s`** match point), **`30s` / `23s`** thu sàn, **không có Shot Clock** |
| **Bản đồ** | Bản đồ custom **`mcc_dodgebolt`** (tác giả: [Vitruv](https://www.planetminecraft.com/member/vitruv/), Planet Minecraft) |
| **Reconnect** | Không vào giữa vòng; chờ vòng kế tiếp (`ELIMINATE_CURRENT_ROUND`) |
| **Hiển thị địch** | Ẩn Nametag & HP đối thủ; biểu tượng giữ mũi tên (`hasArrow`) **chỉ hiện cho đồng đội + Observer** |

---

## Mục tiêu & luật chơi

Hai đội đứng ở hai nửa sàn đấu đối diện, dùng cung bắn hạ đối thủ (**`1` mũi tên trúng đích = loại ngay lập tức**). Người chơi không được phép bước qua vạch ngăn giữa sân. Đội loại hết thành viên bên kia thắng vòng; đội đạt đủ số vòng thắng trước trở thành nhà vô địch giải đấu và nhận <img class="wiki-item-icon" src="./media/items/champion_crown.png" width="36" height="36" alt="champion_crown"> **`MCC Champion Crown` (`GOLD_INGOT` + `EQUIPPABLE HEAD` + Model 3D `mcc:champion_crown`)** trong lễ trao giải. **Dodgebolt không cộng xu (`0` xu thưởng).**

---

## Cơ chế đặc thù

- **Phát mũi tên đầu vòng xoay vòng:** mỗi đầu vòng, mỗi đội nhận sẵn `1` mũi tên phát cho thành viên **xoay vòng theo thứ tự `roundNum`** trong danh sách cố định của đội (tự bỏ qua nếu đã loại/offline) kèm thông báo công khai cho cả đội.
- **Khóa bắn `2s` đầu vòng:** toàn bộ cung bị khóa bắn trong **`2s`** đầu khi bắt đầu di chuyển.
- **Chuyền mũi tên:** bắn mũi tên cắm xuống chính phần sân đội mình sẽ rơi lại tại chỗ; bắn trúng đồng đội **không gây sát thương** (`0` dmg) và chuyển lại mũi tên.
- **Không có Shot Clock:** đã loại bỏ giới hạn `20s` giữ mũi tên (`games.dodgebolt.shot-clock-seconds: 0`), cho phép các đội ngắm bắn tự do.
- **Thu sàn chậm hơn:**
  - Mỗi mạng bị hạ gục thu **`1` vòng sàn**.
  - Sau mỗi **`30s`** không có mạng hạ gục (rút còn **`23s`** khi tổng số người sống **`<= 3`**), sàn tự động thu thêm `1` vòng.
  - Viền `RED_STAINED_GLASS` cảnh báo **`1.5s`** trước khi biến mất; quá trình thu sàn dừng lại khi kích thước còn **`< 4` block**.
- **Double-KO:** nếu hai người chơi cuối cùng của hai đội bị hạ cùng lúc, vòng đấu xử hòa và đấu lại.

---

## Lưu ý

- Người chơi mất kết nối trong pha `INTRO` (`5s`) bị loại thẳng khỏi vòng mà **không kích hoạt thu sàn** và không sinh thêm mũi tên; nếu cả đội rời hết trước khi vào `PLAYING`, đối thủ thắng vòng ngay.
- Mọi va chạm mũi tên đều bị bỏ qua ngoài pha `PLAYING`.
- Hệ thống watchdog luôn duy trì cân bằng tổng cộng **`2` mũi tên** trong trận đấu.
- Trên Client Mod `mcc_hud`, dấu hiệu **`hasArrow`** trên banner đôi cánh bị lọc từ phía server - **đối thủ hoàn toàn không nhìn thấy ai đang giữ mũi tên**.

*(Thông tin ghi nhận nguồn bản đồ và tài nguyên: [Bản quyền & Ghi nhận nguồn](../01-overview/credits-and-legal.md).)*
