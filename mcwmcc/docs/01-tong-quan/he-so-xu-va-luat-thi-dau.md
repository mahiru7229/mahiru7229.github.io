---
title: Hệ số xu, Luật công bằng & Reconnect
category: Tổng quan
group: overview
order: 4
description: Bảng Coin Multiplier cho 8 ván đấu, quy tắc công bằng (ẩn nametag/HP, Visibility Boots) và 3 chính sách Reconnect.
---

# Hệ số xu, Luật công bằng & Reconnect

Toàn bộ các trang minigame trong Wiki đều ghi **xu cơ bản** (trước khi nhân hệ số). Ở cuối mỗi ván đấu trong giải, điểm xu mà mỗi Player và đội kiếm được sẽ nhân với **Coin Multiplier** của ván đó để ra điểm thực tế trên bảng xếp hạng tổng.

---

## Hệ số xu (Coin Multiplier)

Chế độ mặc định của giải đấu là **Progressive**, trong đó hệ số tăng dần qua từng lượt đấu nhằm giữ kịch tính tới phút chót:

| Ván đấu | Game 1 | Game 2 | Game 3 | Game 4 | Game 5 | Game 6 | Game 7 | Game 8 |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **Coin Multiplier** | 1.0x | 1.5x | 1.5x | 2.0x | 2.0x | 2.5x | 2.5x | 3.0x |

*(Admin cũng có thể chuyển sang chế độ **Flat** cố định `1.0x` cho mọi ván đấu.)*

---

## Quy tắc công bằng trên sân đấu

- **Khóa di chuyển trước giờ xuất phát:** Toàn bộ Player bị giữ cố định vị trí trong suốt thời gian đếm ngược chuẩn bị; khi đồng hồ kết thúc mới bắt đầu thi đấu.
- **Vị trí xuất phát đối xứng:** Khi số đội tham gia ít hơn sức chứa bản đồ (ví dụ trận 2 đội hoặc 4 đội), các đội được xếp cách xa và đối xứng nhau quanh tâm đấu trường.
- **Ẩn Nametag & HP đối thủ:** Áp dụng tại **8 minigame** mang tính đối kháng hoặc ẩn thông tin chiến thuật: **Battle Box**, **Sky Battle**, **Survival Games**, **Meltdown**, **Sands of Time**, **Parkour Tag**, **Rocket Spleef Rush** và **Dodgebolt**. Player chỉ thấy nametag và HP của đồng đội; **Observer** thấy tất cả.
- **Visibility Boots:** Trang bị riêng tại **3 minigame** kỹ năng cá nhân (**Ace Race**, **Hole in the Wall**, **Parkour Warrior**). Khi kích hoạt, toàn bộ Player đội khác được ẩn khỏi màn hình của bạn (chỉ giữ lại thành viên cùng đội) để đảm bảo tầm nhìn thông thoáng.

---

## Chính sách mất kết nối (Reconnect)

Tùy theo tính chất từng thể loại, Player thoát đột ngột và đăng nhập lại giữa trận sẽ được xử lý theo một trong ba chính sách:

| Chính sách | Hành vi khi vào lại trận | Minigame áp dụng |
| :--- | :--- | :--- |
| **Tiếp tục ngay** | Giữ nguyên tiến độ hiện tại (vòng đua, chặng parkour, phòng hoặc làn đua) để tiếp tục thi đấu ngay. | Ace Race, Grid Runners, TGTTOSAWAF, Parkour Warrior |
| **Loại vòng hiện tại** | Bị tính loại trong vòng đang diễn ra và chuyển sang Spectator; tự động quay lại thi đấu từ vòng tiếp theo. | Battle Box, Sky Battle, Meltdown, Hole in the Wall, Parkour Tag, Rocket Spleef Rush, Dodgebolt |
| **Loại khỏi trận** | Bị đánh dấu đã rời trận và ngồi xem cho tới khi minigame kết thúc hoàn toàn. | Survival Games, Sands of Time |

> [!IMPORTANT]
> Ở **Sands of Time** và **Survival Games**, mất kết nối sẽ khiến bạn bị loại khỏi toàn bộ trận đấu. Hãy kiểm tra ổn định mạng trước khi trận bắt đầu.
