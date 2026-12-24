---
title: Ace Race
category: Movement
group: movement
order: 1
description: Luật đua 3 Laps trên map Clouds (300s + 60s Grace), Jump Pads Auto-Pilot & nhảy tự do, Timing Tower 4 màu Sector và bảng tính điểm Scale-Aware.
---

# Ace Race

Minigame đua tốc độ cá nhân (Time Trial / Obstacle Race) diễn ra trên đường đua custom **Clouds**, nơi toàn bộ tay đua hoàn thành **3 Laps** qua hệ thống **Jump Pads**, đường tăng tốc, đoạn nước với **Trident** và đoạn bay **Elytra**.

| Thông số | Chi tiết |
| :--- | :--- |
| **Thể loại** | Đua tốc độ cá nhân |
| **Thể thức** | 3 Laps |
| **Thời lượng** | 300s (5 phút) + **60s Grace Timer** khi hạng 1 về đích |
| **Bản đồ** | **Clouds** (12 checkpoint; tác giả: [Agnor](https://www.planetminecraft.com/member/agnor/), Planet Minecraft) |
| **Hiển thị đối thủ** | Có **Visibility Boots** (mặc định `TEAM_ONLY`) |
| **Khi mất kết nối** | Tiếp tục ngay vòng và checkpoint hiện tại |

*(Có kèm bản đồ dự phòng **Demo** 8 checkpoint.)*

---

## Mục tiêu & Diễn biến

Tất cả tay đua xuất phát đồng thời trên bản đồ **Clouds** và bám theo các checkpoint tuần tự qua **3 Laps** (bắt buộc đi qua checkpoint cuối cùng để được tính hoàn thành vòng). Khi tay đua hạng 1 về đích, **Grace Timer** rút thời gian còn lại xuống **60s**, hoặc kết thúc ngay khi toàn bộ tay đua đang online đều đã về đích.

---

## Cơ chế đặc thù

- **Phân tách 2 loại Jump Pads:**
  - **3 cụm Jump Pad liên hoàn (17 bệ / 21 liên kết):** Chế độ **Auto-Pilot** tự tính quỹ đạo đạn đạo đẩy tới bệ kế tiếp khi tay đua giữ hướng nhìn trong góc **±65°** (gồm cụm 3 bệ Tây Bắc, 5 bệ leo Tây Nam và 9 bệ tháp zigzag phía Đông).
  - **8 bệ nhảy đơn lẻ:** Sử dụng cơ chế **nhảy tự do**, không ép tốc độ hay hãm rơi, để tay đua tự điều khiển hướng bằng phím di chuyển (`WASD` / air-strafe).
- **Quy tắc Elytra:** Tự động thu hồi **Elytra** ngay khi tay đua chạm block đặc sau 0.5s đệm kể từ lúc nhận; chặn hướng boost ngược quá 90° tại vòng **Elytra**; trần bay thoáng ở đoạn chuyển nước sang **Elytra**.
- **Riptide Trident luôn giữ trong túi đồ:** Mỗi tay đua được cấp **Ace Riptide Trident** ngay từ lúc chuẩn bị và khi reconnect; vật phẩm không bao giờ bị thu hồi khi rời nước hay hồi sinh tại checkpoint và luôn giữ nguyên đúng ô nếu tay đua tự sắp xếp lại.
- **Quay lại Checkpoint & vùng rơi thích ứng:** <img class="wiki-item-icon" src="./media/items/checkpoint_return.png" width="24" height="24" alt="Quay lại Checkpoint"> Mỗi tay đua có vật phẩm **Quay lại Checkpoint** (hồi chiêu **3s**, không vứt được). Ngưỡng rơi tự tính theo độ cao giữa checkpoint hiện tại và kế tiếp để tránh kéo nhầm về spawn ở các đoạn thả rơi xuống hầm nước.
- **Timing Tower & 4 trạng thái Sector:** Cập nhật trực tiếp thứ hạng, khoảng cách **INTERVAL**, thời gian dự đoán **EST**, số vòng bị dẫn trước **LDR** và 4 màu Sector (`PURPLE`: nhanh nhất giải, `GREEN`: cải thiện kỷ lục cá nhân, `YELLOW`: hoàn thành nhưng chậm hơn cá nhân, `PENDING`: chưa đi qua). Player thấy **Top 4**; Observer theo dõi **Top 10**. Thứ hạng tay đua đã về đích được giữ nguyên ngay cả khi thoát mạng sau đó.

---

## Bảng tính điểm (Scale-Aware theo `N` tay đua)

| Thành tích | Xu cơ bản | Ghi chú |
| :--- | :--- | :--- |
| Điểm cơ bản về đích | `round(60 + 290 × (1 - (rank - 1) / (N - 1)))` | Hạng 1: **+350**; hạng chót: **+60** |
| **Podium Bonus** (`N ≥ 6`) | `#1: +100`, `#2: +60`, `#3: +30` | Cá nhân |
| **Top-10 Bonus** (`N ≥ 16`) | `#4–#5: +20`, `#6–#10: +10` | Cá nhân |
| **Fastest Lap Bonus** | **+25** | Trao cuối trận cho vòng nhanh nhất |
| **DNF** (chưa về đích) | `round(55 × tiến độ)` | Tối đa **+55** (luôn thấp hơn sàn 60 xu) |

---

## Chiến thuật & Lưu ý

> [!TIP]
> Bật **Visibility Boots** (`TEAM_ONLY` hoặc `HIDE_ALL`) ngay từ vạch xuất phát để tránh bị đối thủ che tầm nhìn ở những đoạn parkour hẹp và khi hạ cánh từ **Elytra**.

- Ở **3 cụm Jump Pad liên hoàn**, giữ tầm nhìn thẳng về bệ tiếp theo trong khoảng **±65°** để nhận quỹ đạo Auto-Pilot chuẩn.
- Ở **8 bệ nhảy đơn lẻ**, chủ động căn lực bằng `WASD` và air-strafe để rút ngắn góc cua.
- Quan sát màu Sector (`PURPLE` / `GREEN` / `YELLOW`) sau mỗi đoạn để tối ưu nhịp lấy đà qua từng vòng.

*(Xem đầy đủ thông tin ghi nhận nguồn bản đồ và tài nguyên tại [Bản quyền & Ghi nhận nguồn](../01-tong-quan/ban-quyen-va-ghi-nhan.md).)*
