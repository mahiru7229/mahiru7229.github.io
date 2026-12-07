---
title: MCW Launcher: Rust Edition (v1.3.3)
category: Dự án & Phần mềm
order: 1
tags: [MCW Launcher, Rust, Minecraft, Cloudflare Pages]
description: Tổng quan về MCW Launcher: Rust Edition, kiến trúc multi-crate, 5 nguồn modpack, trình xem Skin/Cape 3D và hạ tầng cập nhật Cloudflare Edge CDN.
---

# MCW Launcher: Rust Edition (v1.3.3)

**MCW Launcher: Rust Edition** là thế hệ mới của MCW Launcher được viết lại hoàn toàn bằng **Rust** (`egui` / `eframe` + `tokio`), hướng tới tốc độ phản hồi nhanh, mức tiêu thụ RAM thấp và khả năng chạy portable trên **Windows** và **Linux**.

- **Cổng tải xuống:** [mcwlauncher.pages.dev](https://mcwlauncher.pages.dev/)
- **Mã nguồn chính (Rust):** [github.com/mahiru7229/mcw-launcher-rust](https://github.com/mahiru7229/mcw-launcher-rust)

---

## So sánh với phiên bản Python trước đây

| Tiêu chí | MCW Launcher (Python / PySide6) | MCW Launcher: Rust Edition (`v1.3.3`) |
| :--- | :--- | :--- |
| **RAM khi nghỉ / duyệt ảnh** | Khoảng 150 MB trở lên | Khoảng 45–70 MB khi nghỉ, 85–110 MB khi duyệt thumbnail |
| **Đóng gói phân phối** | Kèm runtime Python và Qt | Gọn nhẹ (`mcw-desktop` + `mcw-updater` độc lập) |
| **Trạng thái kho mã nguồn** | Đã chuyển lưu trữ (Legacy) | Đang phát triển chính |

---

## Kiến trúc Workspace

```mermaid
graph TD
    Desktop[apps/desktop - mcw-desktop] --> Models[mcw-models]
    Desktop --> Storage[mcw-storage]
    Desktop --> Net[mcw-net]
    Desktop --> Auth[mcw-auth]
    Desktop --> Runtime[mcw-runtime]
    Desktop --> Minecraft[mcw-minecraft]
    Desktop --> Mods[mcw-mods]
    Desktop --> Providers[mcw-providers]
    Updater[apps/updater - mcw-updater] --> CDN[mcw-download.pages.dev & GitHub]
```

---

## Các tính năng chính

### 1. Quản lý đa instance và Mod Loader

- Hỗ trợ đầy đủ **Vanilla**, **Fabric**, **Quilt**, **Forge** (từ 1.12.2 tới bản mới), **NeoForge** và **OptiFine**.
- Hỗ trợ chuyển dữ liệu an toàn từ phiên bản Python Launcher cũ, Prism Launcher / MultiMC, Modrinth App, CurseForge App và `.minecraft` gốc.
- Hỗ trợ tạo shortcut chạy thẳng từng thế giới hoặc máy chủ (Quick Play cho Minecraft 1.20 trở lên), xuất/nhập gói `.mrpack` và `.mcwpack`.

### 2. Hệ sinh thái 5 nguồn Mod & Modpack

- Tìm kiếm, phân trang và tải trực tiếp từ **Modrinth**, **CurseForge**, **FTB**, **ATLauncher** và **Technic**.
- Bộ quét song song `.jar` dựa trên `rayon` kèm kiểm tra trùng lặp mod theo tên tệp, Project ID và mod stem.
- Giỏ tải nhiều mod cùng lúc (`+ Cart`) và cơ chế sửa chữa giao dịch (`Repair`) bảo toàn thư mục `saves/`, `mods/` và `options.txt`.

### 3. Tài khoản, Skin/Cape 3D và bảo mật

- Đăng nhập Microsoft OAuth2 (PKCE và Device Code kèm mã QR) hoặc tài khoản Offline, mã hóa refresh token bằng DPAPI kết hợp HMAC-SHA256.
- Trình xem **Skin & Cape 3D** viết thuần Rust đồng bộ trực tiếp với Mojang Profile API.
- Cơ chế bảo vệ hai lớp **Minecraft2Shell** cho các bản Minecraft `1.20.5`–`1.21.11`, đồng bộ FreeType chính thức và agent kiểm soát font.

### 4. Hạ tầng web & Edge CDN (`mcw-web` và `mcw-download`)

- **MCW Web Portal (`mcw-web`):** Giao diện giới thiệu và tải xuống viết bằng React, Vite và Tailwind CSS, tự động nhận diện hệ điều hành Windows/Linux.
- **MCW Edge CDN (`mcw-download`):** Triển khai trên Cloudflare Pages & Edge Functions (`mcw-download.pages.dev`), lưu cache tại edge, hỗ trợ HTTP Range resume và kiểm tra mã băm SHA-256.

> [!NOTE]
> Phiên bản Python trước đây (`mahiru7229/mcw-launcher`) và nhân `mcw-launcher-core` hiện đã được lưu trữ ở trạng thái archived sau khi hoàn thiện bản Rust Edition.
