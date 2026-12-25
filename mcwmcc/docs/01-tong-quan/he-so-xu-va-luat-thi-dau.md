---
title: Hệ số xu, Luật công bằng & Reconnect
category: Tổng quan
group: overview
order: 4
description: Bảng Coin Multiplier cho 8 ván đấu, chuẩn vòng bo toàn giải (Global Border Standard), quy tắc công bằng và 3 chính sách Reconnect.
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

Sau mỗi vòng hoặc trận đấu kết thúc, hệ thống giữ pha **Round Over / nghỉ giữa vòng (6s)** để người chơi xem tổng kết thành tích trước khi sang vòng kế tiếp hoặc bảng xếp hạng. Sau khi xác định minigame tiếp theo từ **Decision Dome** hoặc chế độ **Random**, màn hình hiển thị Title tên game kèm đếm ngược **3s** trước khi dịch chuyển vào sân đấu. Toàn bộ Title hiển thị trong giải đấu (kể cả chọn game, thắng vòng **Dodgebolt** và lễ đăng quang) chỉ gồm dòng Title chính, không kèm phụ đề mô tả — tên đội và tỉ số hiển thị trực tiếp trên dòng tiêu đề chính.

---

## Chuẩn vòng bo toàn giải (Global Border Standard)

Áp dụng thống nhất trên **4 minigame**: **Sky Battle**, **Survival Games**, **Meltdown (Phòng Trung Tâm)** và **Rocket Spleef Rush**.

- **Thu tuyến tính về 0m:** Bán kính vòng bo thu dần và đạt đúng **0m** tại mốc **92%** thời lượng ván đấu.
- **Cơ chế No-Flinch (không giật hình):** Sát thương bo trừ trực tiếp vào **Absorption** trước rồi đến máu, không gây animation rung màn hình và không kích hoạt thời gian miễn thương làm mất đòn PvP. Player vẫn nghe âm thanh nhận sát thương; Client Mod `mcc_hud` đồng thời hiển thị cảnh báo ngoài bo và viền màn hình.

| Giai đoạn | Mốc thời gian / Bán kính | Sát thương (**True Damage**, bỏ qua giáp) |
| :--- | :--- | :---: |
| **Phase 1** | 0% – 35% thời lượng | 1.2 HP/s |
| **Phase 2** | 35% – 65% thời lượng | 2.2 HP/s |
| **Phase 3** | 65% – 92% thời lượng | 3.5 HP/s |
| **Endgame 0m** | ≥ 92% thời lượng hoặc bán kính ≤ 0.5m | 5.0 HP/s |

---

## Quy tắc công bằng trên sân đấu

- **Khóa thao tác trước giờ xuất phát:** Trong suốt pha giới thiệu và đếm ngược đầu trận, toàn bộ Player chỉ xoay được góc nhìn; mọi thao tác di chuyển, nhảy, mở rương, đặt/phá block và sử dụng vật phẩm đều bị khóa.
- **Vị trí xuất phát đối xứng:** Khi số đội tham gia ít hơn sức chứa bản đồ (ví dụ trận 2 đội hoặc 4 đội), các đội được xếp giãn đều và đối xứng nhau quanh tâm đấu trường.
- **Ẩn Nametag & HP đối thủ:** Áp dụng tại **8 minigame** mang tính đối kháng hoặc ẩn thông tin chiến thuật: **Battle Box**, **Sky Battle**, **Survival Games**, **Meltdown**, **Sands of Time**, **Parkour Tag**, **Rocket Spleef Rush** và **Dodgebolt**. Player chỉ thấy nametag và HP của đồng đội; **Observer** thấy tất cả.
- **Visibility Boots:** Trang bị riêng tại **3 minigame** kỹ năng cá nhân (**Ace Race**, **Hole in the Wall**, **Parkour Warrior**). Mặc định ở chế độ `TEAM_ONLY` (chỉ hiện đồng đội); nhấn chuột phải để xoay vòng `TEAM_ONLY` → `HIDE_ALL` → `SHOW_ALL`.
- **Night Vision cố định:** Hiệu ứng **Night Vision** vô hạn (không hạt) được bật xuyên suốt trận đấu cho cả Player và Spectator tại **Meltdown** và **Sands of Time**, sau đó tự động gỡ bỏ khi kết thúc.
- **Quái vật không rơi vật phẩm & XP:** Toàn bộ mob không phải Player khi bị tiêu diệt trên toàn server đều không rơi vật phẩm rác hay kinh nghiệm.
- **Độ đói & bảo vệ túi đồ:** Thanh đói chỉ tiêu hao trong **Sky Battle**, **Survival Games** và **Sands of Time**; các game còn lại khóa độ đói tối đa và khóa tháo ô giáp. Trong Hub, Lobby, Decision Dome, Results và Ceremony, mọi thao tác đặt/phá block hoặc dùng xô nước/lava đều bị khóa đối với người chơi thường.

---

## Lobby Giáng Sinh & Nhạc nền đồng bộ

- **Tuyết rơi tại Hub:** Hiệu ứng hạt tuyết phủ nhẹ quanh Hub (Admin bật/tắt bằng `/mcc christmas snow`).
- **2 bài nhạc nền đồng bộ toàn server:** Đóng gói sẵn trong Server Resource Pack (Stereo, tự phát lại sau khi client tải xong pack và bám theo người chơi không suy giảm âm lượng theo khoảng cách):
  1. ***Last Christmas* — WHAM!** (`04:38` / `278s`).
  2. ***Em Trang Trí* — Ngọt** (`03:28` / `208s`).
- **Điều khiển & Vote chuyển bài:** Chuột phải đĩa nhạc ở **slot 7** tại Hub hoặc gõ `/mcc music` (mở GUI, bấm ô **Jukebox** ở giữa để phát lại/đồng bộ). Cần tối thiểu `⌈n/2⌉` phiếu đồng ý để chuyển bài; hỗ trợ các lệnh `/mcc music skip`, `/mcc music vote <last_christmas|em_trang_tri>`, `/mcc music mute` (tắt cá nhân) và `/mcc music resync`.

---

## Hệ thống âm thanh & Custom Item Textures (Server Resource Pack)

Gói tài nguyên máy chủ (**Server Resource Pack**, **202 entries**) tích hợp **13 sprite HUD**, **62 hiệu ứng âm thanh tùy chỉnh (Custom SFX)**, **2 bài nhạc nền Giáng Sinh**, **32 Custom Item Models** và **4 World/Placed Block Textures**, đồng bộ trực tiếp cho cả **Vanilla `26.4.1`** lẫn `mcc_hud v2.1.4`. Nếu không tải gói, trò chơi vẫn hoạt động bình thường với âm thanh và biểu tượng vật phẩm vanilla mặc định.

- **62 Custom SFX & 2 Nhạc nền:** Phân tách 4 phạm vi nghe (cá nhân, đội hoặc trận đấu có lọc đúng đội cho **Observer**, âm thanh 3D định hướng và toàn giải), kèm cơ chế làm mượt âm thanh xu liên tiếp và tránh chồng âm trong giao tranh.
- **32 Custom Item Models:** Gồm **3 Model 3D** (**Rocket Launcher**, **Heater**, **MCC Champion Crown**), **4 trạng thái kéo dây** cho **Meltdown Bow**, cùng **3 texture mới**: **Túi Xu Rơi** (Sands of Time), **Lướt Parkour** và **Bom Khói** (Parkour Tag).
- **4 World/Placed Block Textures:** **Meltdown Heater 3D** (`copper_bulb`), **Gold Ore**, **Deepslate Gold Ore** và **Raw Gold Block** hiển thị đúng texture MCC cả khi rơi thành vật phẩm lẫn khi đặt trực tiếp trong thế giới.

![Toàn bộ Custom Item Textures (Trang 1/2)](./media/preview_p1_sheet_1.png)

![Toàn bộ Custom Item Textures (Trang 2/2)](./media/preview_p1_sheet_2.png)

![World / Placed Block Textures (Meltdown Heater 3D & 3 Khối Vàng MCC)](./media/preview_world_blocks.png)

---

## Chính sách mất kết nối (Reconnect)

Tùy theo tính chất từng thể loại, Player thoát đột ngột và đăng nhập lại giữa trận sẽ được xử lý theo một trong ba chính sách:

| Chính sách | Hành vi khi vào lại trận | Minigame áp dụng |
| :--- | :--- | :--- |
| **Tiếp tục ngay** | Giữ nguyên tiến độ hiện tại (vòng đua, chặng parkour, phòng hoặc làn đua) để tiếp tục thi đấu ngay. | Ace Race, Grid Runners, TGTTOSAWAF, Parkour Warrior |
| **Loại vòng hiện tại** | Bị tính loại trong vòng đang diễn ra (kể cả khi mất kết nối trong lúc đếm ngược đầu vòng) và chuyển sang Spectator; tự động quay lại thi đấu từ vòng tiếp theo. | Battle Box, Sky Battle, Meltdown, Hole in the Wall, Parkour Tag, Rocket Spleef Rush, Dodgebolt |
| **Loại khỏi trận** | Bị đánh dấu đã rời trận và ngồi xem cho tới khi minigame kết thúc hoàn toàn. | Survival Games, Sands of Time |

> [!IMPORTANT]
> Ở **Sands of Time** và **Survival Games**, mất kết nối sẽ khiến bạn bị loại khỏi toàn bộ trận đấu. Hãy kiểm tra ổn định mạng trước khi trận bắt đầu.
