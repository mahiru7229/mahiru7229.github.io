---
document_id: ace_race
title: Ace Race
category: Movement
group: movement
order: 1
status: active
last_updated: 2026-12-26
description: Đua 3 vòng trên Clouds (300s + 60s Grace), Jump Pads Auto-Pilot và nhảy tự do, Elytra, Trident giữ túi đồ và tính điểm Scale-Aware.
---

# Ace Race

| Thông tin | Chi tiết |
| :--- | :--- |
| **Thể loại** | Đua tốc độ cá nhân (Time Trial / Obstacle Race) |
| **Số vòng** | **`3` vòng đua (Laps)** |
| **Thời lượng** | `300s` (`5` phút) + **`60s` Grace Timer** khi hạng `#1` về đích |
| **Bản đồ** | Bản đồ chính: **Clouds** (bản đồ custom, `12` checkpoint; tác giả: [Agnor](https://www.planetminecraft.com/member/agnor/), Planet Minecraft); bản đồ dự phòng Demo (`8` checkpoint) |
| **Reconnect** | Tiếp tục thi đấu |
| **Hiển thị địch** | **Visibility Boots** (mặc định **Chỉ đồng đội**) |

---

## Mục tiêu & luật chơi

Toàn bộ tay đua xuất phát đồng thời và hoàn thành **`3` vòng đua** nhanh nhất có thể qua hệ thống **Jump Pads**, đường tăng tốc, đường hầm nước (hiệu ứng Dolphin's Grace) và chặng bay **Elytra**. Trên bản đồ **Clouds**, tay đua bắt buộc phải đi qua checkpoint cuối mới được tính hoàn thành vòng. Khi tay đua hạng `#1` về đích, **Grace Timer** rút thời gian còn lại xuống **`60s`** (hoặc kết thúc ngay khi toàn bộ tay đua online đã về đích).

---

## Cơ chế đặc thù

- **Phân loại Jump Pads:**
  - **`3` cụm Jump Pad liên hoàn (`17` bệ / `21` liên kết):** Dùng chế độ **Auto-Pilot** dẫn hướng tới bệ kế tiếp khi nhìn trong góc **`+/-65°`** (cụm `3` bệ Tây Bắc, `5` bệ leo Tây Nam và `9` bệ tháp zigzag phía Đông).
  - **`8` bệ nhảy đơn lẻ** (và bệ bản đồ Demo): Dùng cơ chế **nhảy tự do**, không ép sàn tốc độ hay hãm rơi, cho phép tự điều khiển hướng bằng `WASD` và air-strafe.
- **Quy tắc Elytra:** Tự động tháo Elytra ngay khi chạm bất kỳ block đặc nào sau **`500ms`** kể từ lúc nhận; chặn hướng boost ngược quá `90°` tại vòng Elytra. Trần bay ở đoạn chuyển từ nước sang Elytra đạt `Y = 85`.
- **Riptide Trident giữ nguyên trong túi đồ:** Mỗi tay đua nhận **Ace Riptide Trident** khi bắt đầu và khi vào lại; vật phẩm luôn giữ trong túi đồ dù rời khỏi nước hay quay lại checkpoint, giữ nguyên ô mà người chơi tự sắp xếp.
- **Quay lại Checkpoint & ngưỡng rơi động:** <img class="wiki-item-icon" src="./media/items/checkpoint_return.png" width="28" height="28" alt="checkpoint_return"> Mỗi tay đua mang vật phẩm **Quay lại Checkpoint** (hồi chiêu **`3s`**, không thể vứt bỏ). Ngưỡng rơi tự điều chỉnh theo độ cao giữa checkpoint hiện tại và kế tiếp để tránh kéo nhầm về checkpoint ở các đoạn thả rơi xuống hầm nước.
- **Timing Tower & `4` màu Sector:** Bảng thời gian hiển thị `INTERVAL`, `EST`, `LDR` (số vòng bị dẫn trước) và **`4` trạng thái Sector** (`PURPLE`: nhanh nhất giải, `GREEN`: kỷ lục cá nhân, `YELLOW`: hoàn thành nhưng chậm hơn cá nhân, `PENDING`: chưa qua). Người chơi thấy **Top `4`**, Observer thấy **Top `10`**.

---

## Hệ thống tính điểm (Scale-Aware)

Với `N` là số tay đua tham gia:

- **Điểm cơ bản về đích:** `round(60 + 290 x (1 - (rank - 1) / (N - 1)))` (`#1`: **`350`**, hạng chót: **`60`** xu).
- **Podium Bonus** *(khi `N >= 6`)*: `#1: +100`, `#2: +60`, `#3: +30` xu.
- **Extended Top-10 Bonus** *(khi `N >= 16`)*: `#4-#5: +20`, `#6-#10: +10` xu.
- **Fastest Lap Bonus:** **`+25` xu** trao cuối trận cho tay đua có vòng nhanh nhất cả trận.
- **DNF (chưa về đích khi hết giờ):** `round((60 - 5) x progressRatio)` theo tiến độ đường đua (tối đa **`55` xu**, luôn thấp hơn sàn về đích `60` xu).

---

## Lưu ý

- Tay đua đã về đích vẫn giữ tên trên Timing Tower dù thoát mạng sau khi hoàn thành.
- Màu Sector cuối của vòng vừa hoàn thành giữ hiển thị ngắn trước khi sang vòng tiếp theo.

*(Thông tin ghi nhận nguồn bản đồ và tài nguyên: [Bản quyền & Ghi nhận nguồn](../01-overview/credits-and-legal.md).)*
