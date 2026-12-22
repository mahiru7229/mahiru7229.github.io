---
title: Dodgebolt
category: Finale
group: finale
order: 1
description: Luật Chung kết Dodgebolt 1-hit KO, phát mũi tên xoay vòng, Shot Clock 20 giây, thu sàn nhanh 15s/10s, Double-KO và 0 xu thưởng.
---

# Dodgebolt

Trận **Chung kết (Finale)** quyết định **Nhà Vô Địch The MCW '26** trên đấu trường custom **Dodgebolt**: hai đội đối đầu ở hai đầu sàn đấu bằng cung tên với luật **1 mũi tên trúng đích = hạ gục ngay**.

| Thông số | Chi tiết |
| :--- | :--- |
| **Thể loại** | Chung kết đấu cung (`1-hit KO`) — **0 xu thưởng** |
| **Thể thức** | Mặc định **BO5** (thắng 3 vòng); tùy chỉnh **BO1 / BO3 / BO5 / BO7** |
| **Nhánh đấu** | Mặc định **Top 2** vào thẳng Chung kết; tùy chỉnh **Top 4** (Bán kết), **Top 8** (Tứ kết) hoặc tắt Finale |
| **Thời lượng** | 5s intro đầu vòng, 4s nghỉ cuối vòng, thu sàn **15s / 10s**, **Shot Clock 20s** |
| **Bản đồ** | **Dodgebolt** (tác giả: [Vitruv](https://www.planetminecraft.com/member/vitruv/), Planet Minecraft) |
| **Hiển thị đối thủ** | Ẩn Nametag & HP; biểu tượng giữ mũi tên trên `mcc_hud` **chỉ hiện cho đồng đội và Observer** |
| **Khi mất kết nối** | Loại vòng hiện tại (chờ vòng kế tiếp) |

---

## Mục tiêu & Diễn biến vòng đấu

Hai đội đứng ở hai phía đối diện, bị ngăn cách bởi vạch giới hạn giữa sân (không được bước sang phần sân đội bạn). Đội bắn hạ toàn bộ thành viên đối phương giành chiến thắng vòng. Đội đạt đủ số vòng thắng quy định trước sẽ đăng quang vô địch giải đấu. *(Trận **Dodgebolt** không cộng thêm xu thưởng.)*

---

## Luật độc quyền trên sân đấu

> [!IMPORTANT]
> **5 quy tắc bắt buộc trong Dodgebolt:**
> 1. **Phát mũi tên xoay vòng:** Đầu mỗi vòng, mỗi đội nhận sẵn **1 Arrow**, phát xoay vòng theo thứ tự vòng đấu trong danh sách thành viên (tự bỏ qua người đã loại/offline) kèm thông báo cho cả đội.
> 2. **Khóa cung 2s đầu vòng:** Trong **2s** đầu tiên sau khi mở di chuyển, toàn bộ **Bow** đều bị khóa bắn để hai đội ổn định đội hình.
> 3. **Chuyền mũi tên trên sân nhà:** Bắn **Arrow** cắm xuống **chính phần sân của đội mình** sẽ rơi lại tại chỗ cho đồng đội nhặt. Bắn trúng đồng đội **không gây sát thương** và chuyển lại mũi tên.
> 4. **Shot Clock (20s):** Nếu một đội giữ mũi tên quá **20s** mà không bắn sang sân đối phương *(bắn xuống sân nhà hoặc trúng đồng đội không reset đồng hồ)*, **5s** cuối sẽ hiện cảnh báo đếm ngược kèm âm thanh. Hết **20s**, đội giữ lâu bị trừ 1 mũi tên và **1 mũi tên phát sáng tự xuất hiện bên sân đối phương**.
> 5. **Thu sàn nhanh & Double-KO:** Mỗi mạng hạ gục thu **1 vòng sàn** *(trận bắt đầu với ≤ 2 người/đội như 2v2 hoặc 1v1 thu **2 vòng sàn**/mạng)*. Sau **15s** bế tắc *(rút còn **10s** khi tổng người sống ≤ 3)*, sàn tự thu thêm 1 vòng; viền kính đỏ cảnh báo trước **1.5s** và dừng thu khi sàn nhỏ hơn 4 block. Nếu hai người cuối cùng hạ nhau cùng lúc (**Double-KO**), vòng đấu xử hòa và đấu lại.

---

## Thể thức nhánh Chung kết tùy chỉnh

| Nhánh đấu | Sơ đồ ghép cặp |
| :--- | :--- |
| **Top 2** *(mặc định)* | Hạng 1 gặp Hạng 2 tại Chung kết Dodgebolt. |
| **Top 4** | Bán kết `1 vs 4`, `2 vs 3`, hai đội thắng vào Chung kết. |
| **Top 8** | Tứ kết `1 vs 8`, `2 vs 7`, `3 vs 6`, `4 vs 5` → Bán kết → Chung kết. |

*(Trận đấu luôn duy trì cân bằng tổng cộng **2 Arrow** trên sân. Người chơi mất kết nối trong 5s intro bị loại thẳng mà không kích hoạt thu sàn và không sinh thêm mũi tên; nếu cả đội rời hết trước khi vào vòng, đối thủ thắng vòng ngay.)*

---

## Chiến thuật & Lưu ý

- **Chủ động đọc Shot Clock (20s):** Không giữ mũi tên quá lâu khi chuyền qua lại trong sân nhà; bắn ép góc trước 5s cảnh báo cuối để tránh mất quyền giữ tên sang sân đối phương.
- **Tránh di chuyển đều nhịp:** Thay đổi hướng ngẫu nhiên thay vì chạy qua lại theo chu kỳ cố định để xạ thủ đối phương khó đón điểm rơi tên.
- **Giữ khoảng cách với mép sàn:** Khi trận còn ít người sống hoặc ở thể thức 2v2/1v1, mỗi mạng hạ gục thu tới **2 vòng sàn** và đồng hồ bế tắc chỉ còn **10s**; luôn để ý viền kính đỏ cảnh báo trước **1.5s**.

*(Xem đầy đủ thông tin ghi nhận nguồn bản đồ và tài nguyên tại [Bản quyền & Ghi nhận nguồn](../01-tong-quan/ban-quyen-va-ghi-nhan.md).)*
