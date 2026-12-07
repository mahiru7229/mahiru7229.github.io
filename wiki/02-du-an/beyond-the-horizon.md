---
title: Beyond the Horizon — Máy chủ sự kiện & Plugin PaperMC
category: Dự án & Phần mềm
order: 5
tags: [Minecraft, PaperMC, Java 25, Datapacks, Beyond the Horizon]
description: Tổng quan dự án Beyond the Horizon — máy chủ sự kiện sinh tồn phiêu lưu trên PaperMC kết hợp plugin BeyondHorizon, 6 vai trò và datapacks.
---

# Beyond the Horizon

**Beyond the Horizon** là dự án xây dựng máy chủ Minecraft theo hướng sinh tồn, khám phá và sự kiện phiêu lưu cho nhóm khoảng 5–10 người chơi trong chu kỳ sự kiện 7–10 ngày.

---

## Nền tảng kỹ thuật

- **Nền tảng máy chủ:** PaperMC (`26.2`, `api-version: 26.2`).
- **Ngôn ngữ & công cụ build:** Java 25 với Gradle Kotlin DSL (`build.gradle.kts`).
- **Kiến trúc plugin:** Single Modular Plugin (`BeyondHorizon` / `dev.beyondhorizon`), sử dụng cơ chế vật phẩm tùy biến native-first (`PersistentDataContainer` / Paper Data Components).
- **Thành phần mở rộng:** Tập hợp các datapack chia theo miền chức năng (`beyond-bases`, `beyond-combat`, `beyond-events`, `beyond-quests`, `beyond-relics`, `beyond-roles`, `beyond-survival`...) cùng mod client hỗ trợ chiến đấu và hiệu ứng knockout.

---

## Hệ thống 6 vai trò người chơi (`BeyondRoles`)

Mỗi người chơi chọn một vai trò và nhận hiệu ứng thụ động khi cầm hoặc trang bị vật phẩm đặc trưng đúng vị trí quy định:

| Vai trò | Định hướng | Trang bị đặc trưng |
| :--- | :--- | :--- |
| **Guardian** | Chống chịu tuyến đầu | Khiên Vệ Binh ở tay phụ (tăng giáp và kháng đẩy lùi) |
| **Hunter** | Sát thương chủ lực cận chiến | Kiếm Thợ Săn ở tay chính (tăng tốc đánh) |
| **Sniper** | Xạ thủ tầm xa | Cung Viễn Kích ở tay chính (tăng sát thương cung tên) |
| **Arcanist** | Pháp sư khống chế | Trượng Cổ Thuật ở tay chính (khắc ấn làm chậm / suy yếu) |
| **Medic** | Hồi phục và hỗ trợ | Hộp Cứu Thương ở tay phụ (hào quang hồi phục và cứu thương) |
| **Engineer** | Kỹ sư chế tạo | Cờ Lê Kỹ Sư ở tay chính (hiệu ứng Haste I) |

> [!TIP]
> Vai trò được thiết kế để bổ trợ chiến thuật đồng đội trong khám phá và đối đầu boss mà không khóa chặt tiến trình cơ bản của người chơi lẻ.
