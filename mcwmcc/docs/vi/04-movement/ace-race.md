---
document_id: ace_race
title: Ace Race
category: Movement
group: movement
order: 1
status: active
last_updated: 2026-12-26
description: Đua 3 vòng trên Clouds (300s + 60s Grace), Jump Pads Auto-Pilot & nhảy tự do, Elytra, Trident giữ túi đồ và tính điểm Scale-Aware.
---

# Ace Race

| Thông tin | Chi tiết |
| :--- | :--- |
| **Thể loại** | Đua tốc độ cá nhân (Time Trial / Obstacle Race) |
| **Số vòng** | **`3` vòng đua (Laps)** |
| **Thời lượng** | `300s` (`5` phút) + **`60s` Grace Timer** khi hạng `#1` về đích |
| **Bản đồ** | Bản đồ chính: **`mcc_ace_race` (Clouds, Schema `v27`, `12` checkpoint - đã xóa khung kim cương dư ở đoạn nước; tác giả: [Agnor](https://www.planetminecraft.com/member/agnor/), Planet Minecraft)**; bản đồ dự phòng Demo (`8` checkpoint) |
| **Reconnect** | Tiếp tục đúng vòng & checkpoint hiện tại (`RESUME_ACTIVE`) |
| **Hiển thị địch** | **Visibility Boots** (mặc định **`TEAM_ONLY`**) |

---

## Mục tiêu & luật chơi

Toàn bộ tay đua xuất phát đồng thời và hoàn thành **`3` vòng đua** nhanh nhất có thể qua hệ thống **Jump Pads**, đường tăng tốc, đường hầm nước (hiệu ứng Dolphin's Grace) và chặng bay **Elytra**. Trên bản đồ `Clouds`, tay đua bắt buộc phải đi qua checkpoint cuối **`cp_11`** mới được tính hoàn thành vòng. Khi tay đua hạng `#1` về đích, **Grace Timer** rút thời gian còn lại xuống **`60s`** (hoặc kết thúc ngay khi toàn bộ tay đua đang online đều đã về đích).

---

## Cơ chế đặc thù

- **Phân tách Jump Pads:**
  - **`3` cụm Jump Pad liên hoàn (`17` bệ / `21` liên kết):** giữ chế độ **Auto-Pilot** dẫn hướng đạn đạo tới bệ kế tiếp khi người chơi nhìn trong góc **`+/-65°`** (gồm cụm `3` bệ Tây Bắc, `5` bệ leo Tây Nam và `9` bệ tháp zigzag phía Đông).
  - **`8` bệ nhảy đơn lẻ** (và bệ bản đồ Demo): sử dụng cơ chế **nhảy tự do**, không ép sàn tốc độ và không hãm rơi, để người chơi tự điều khiển hướng bằng phím di chuyển (`WASD` / air-strafe).
- **Quy tắc Elytra:** tự động tước Elytra ngay khi người chơi chạm bất kỳ block đặc nào sau **`500ms`** grace kể từ lúc nhận; chặn hướng boost ngược quá `90°` tại vòng Elytra. Trần bay tại đoạn chuyển nước sang Elytra (`cp_6` / `cp_7`) được mở rộng tới `Y = 85`.
- **Riptide Trident luôn giữ trong túi đồ:** mỗi tay đua được cấp **`Ace Riptide Trident`** ngay từ lúc chuẩn bị (`prepare()`), khi reconnect và **không bao giờ bị tước khỏi túi đồ khi ra khỏi nước hoặc khi respawn tại checkpoint** (chống lỗi lag làm mất đinh ba). Hệ thống quét toàn bộ kho đồ và tay phụ; nếu người chơi tự kéo Trident sang ô khác thì giữ nguyên đúng vị trí đã xếp.
- **Quay lại Checkpoint & `void_y` động:** <img class="wiki-item-icon" src="./media/items/checkpoint_return.png" width="28" height="28" alt="checkpoint_return"> mỗi tay đua nhận vật phẩm **Quay lại Checkpoint** (`mcc:checkpoint_return`, hồi chiêu **`3s`**, không vứt được). Ngưỡng rơi `void_y` tính động theo độ cao tối thiểu giữa checkpoint hiện tại và checkpoint kế tiếp để tránh kéo nhầm về spawn ở các đoạn thả rơi xuống đường hầm nước.
- **Telemetry `4 Hz` & `4` màu Sector:** dựa trên đường spline liên tục, bảng thời gian cập nhật `INTERVAL`, `EST`, `LDR` (số vòng bị dẫn trước chính xác) và **4 trạng thái Sector** (`PURPLE`: nhanh nhất giải, `GREEN`: cải thiện kỷ lục cá nhân, `YELLOW`: hoàn thành nhưng chậm hơn cá nhân, `PENDING`: chưa qua). Người chơi thấy **Top `4`**, Observer thấy **Top `10`**.

---

## Hệ thống tính điểm (Scale-Aware)

Với `N` là số tay đua tham gia:

- **Điểm cơ bản về đích:** `round(60 + 290 x (1 - (rank - 1) / (N - 1)))` (`#1`: **`350`**, hạng chót: **`60`** xu).
- **Podium Bonus** *(chỉ bật khi `N >= 6`)*: `#1: +100`, `#2: +60`, `#3: +30` xu.
- **Extended Top-10 Bonus** *(chỉ bật khi `N >= 16`)*: `#4-#5: +20`, `#6-#10: +10` xu.
- **Fastest Lap Bonus:** **`+25` xu** trao cuối trận cho tay đua giữ vòng nhanh nhất cả trận.
- **DNF (chưa về đích khi hết giờ):** `round((60 - 5) x progressRatio)` theo tiến độ spline (tối đa **`55` xu**, luôn thấp hơn sàn về đích `60` xu).

---

## Lưu ý

- Danh sách tay đua đã về đích vẫn được giữ nguyên trên bảng xếp hạng `Timing Tower` ngay cả khi người đó thoát mạng sau khi hoàn thành.
- Màu Sector `S3` của vòng vừa hoàn thành được giữ hiển thị ngắn trước khi sang bộ sector vòng tiếp theo.
- `void_y` tự động reset `airControlUntilMs` khi đưa tay đua về checkpoint.

*(Thông tin ghi nhận nguồn bản đồ và tài nguyên: [Bản quyền & Ghi nhận nguồn](../01-overview/credits-and-legal.md).)*
