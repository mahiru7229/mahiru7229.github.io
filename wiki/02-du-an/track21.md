---
title: Track21 — Tiện ích xử lý đa luồng âm thanh gameplay
category: Dự án & Phần mềm
order: 4
tags: [Track21, Rust, egui, Audio, OBS]
description: Giới thiệu Track21 — công cụ desktop viết bằng Rust để tách, trộn và đóng gói lại nhiều luồng âm thanh từ bản ghi gameplay OBS.
---

# Track21 — Công cụ xử lý âm thanh từ bản ghi gameplay

**Track21** là tiện ích desktop gọn nhẹ viết bằng **Rust** (gồm workspace `track21-core` và `track21-gui`), được thiết kế chuyên biệt cho việc xử lý hàng loạt luồng âm thanh trong các tệp video ghi hình gameplay (như OBS Studio).

---

## Bài toán giải quyết

Khi quay màn hình bằng OBS, một tệp video thường chứa nhiều luồng âm thanh tách biệt nhau:

- Âm thanh trong game (Game audio)
- Micro cá nhân
- Thoại nhóm (Discord / voice chat)

Số lượng và thứ tự các track có thể thay đổi giữa từng tệp ghi hình. **Track21** đọc trực tiếp thông tin các luồng âm thanh bên trong từng tệp để người dùng thao tác chính xác thay vì giả định cố định ba track.

---

## Ba chế độ xử lý chính

1. **Extract (Trích xuất):** Xuất một luồng âm thanh đã chọn ra thành tệp audio riêng biệt.
2. **Mix (Trộn âm):** Kết hợp từ hai luồng âm thanh trở lên thành một track duy nhất thông qua bước giải mã, lọc trộn và mã hóa lại.
3. **Keep separate (Giữ tách biệt):** Đưa các luồng âm thanh đã chọn vào container đầu ra như từng track độc lập, có thể giữ nguyên luồng video gốc bằng stream copy khi tương thích.

---

## Quy trình sử dụng theo hàng đợi

1. Thêm một hoặc nhiều tệp media (kéo thả hoặc chọn tệp).
2. Kiểm tra danh sách luồng âm thanh phát hiện được trong từng tệp.
3. Chọn chế độ xử lý (`Extract`, `Mix` hoặc `Keep separate`) và các track cần giữ.
4. Chọn xuất chỉ âm thanh hoặc xuất kèm video gốc.
5. Đưa vào hàng đợi tác vụ (`Job queue`), theo dõi tiến độ theo thời gian thực và mở thư mục kết quả khi hoàn tất.

> [!NOTE]
> Track21 được định hướng là công cụ xử lý hàng loạt gọn gàng, không tích hợp timeline cắt ghép video hay bộ lọc phức tạp nhằm giữ giao diện tập trung vào thao tác tệp và hàng đợi.
