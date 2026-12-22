---
title: TGTTOSAWAF
category: Movement
group: movement
order: 2
description: Luật đua 6 chặng ngẫu nhiên (90s/chặng), 4 chặng cho xây / 2 chặng cấm xây, khiên chống đấm 3 giây và bảng tính điểm Scale-Aware.
---

# TGTTOSAWAF

*(To Get To The Other Side And Whack A Fan)*

Minigame chạy đua vượt chướng ngại và bắc cầu qua **6 chặng** được xáo thứ tự ngẫu nhiên mỗi trận; mỗi chặng kết thúc khi tay đua **đấm trúng 1 NPC `MCC Fan`** ở phía bên kia bản đồ.

| Thông số | Chi tiết |
| :--- | :--- |
| **Thể loại** | Chạy đua vượt chướng ngại & Bắc cầu |
| **Thể thức** | 6 chặng ngẫu nhiên |
| **Thời lượng** | 90s/chặng, 6s nghỉ giữa chặng và 5s đếm ngược |
| **Bản đồ** | 6 bản đồ (**4 chặng cho xây** / **2 chặng cấm xây**) |
| **Hiển thị đối thủ** | Bình thường (cho phép đấm gây knockback, 0 sát thương) |
| **Khi mất kết nối** | Tiếp tục ngay chặng hiện tại và giữ **Mid-Checkpoint** |

---

## Mục tiêu & Diễn biến

Người chơi xuất phát đồng loạt, chọn lộ trình chạy, nhảy, bắc cầu hoặc đào tường băng qua chướng ngại vật để tới khu vực đích và **đấm trúng 1 NPC `MCC Fan`** (được bố trí giãn cách trên lưới 2D để tránh chồng lấp).

- **Grace Timer rút ngắn giờ:** Khi hạng 1 về đích, đồng hồ rút xuống **45s**; khi từ **50%** số người chơi online trở lên đã về đích, đồng hồ rút xuống **30s**. Chặng đấu kết thúc ngay khi mọi người chơi online đều hoàn thành.

### Danh sách 6 chặng đấu

| Bản đồ | Quyền xây | Đặc trưng địa hình |
| :--- | :---: | :--- |
| **Skybridge Chaos** | Có | 3 nhánh đường hội tụ về đảo trung tâm dễ xảy ra tranh chấp. |
| **Split Pillars & Ice Drift** | Không | 2 tuyến rìa rộng an toàn và 1 tuyến giữa hẹp; mọi khe nhảy tối đa 3 block. |
| **Twin Walls & Climb** | Không | 3 cầu thang song song kèm các cầu bắc ngang giữa chừng. |
| **Slime & Bridge Gamble** | Có | Lựa chọn giữa bắc cầu thấp ổn định hoặc chuỗi nhảy **Slime** trên cao. |
| **Siege Walls** | Có | 2 bức tường **Concrete** dày 3 block cần đào xuyên; 2 biên hông khóa bằng tường chắn vô hình. |
| **Skydive Gauntlet** | Có | Rơi tự do từ trên cao xuống bệ **Slime** trung tâm hoặc bệ ngoài rộng an toàn. |

---

## Trang bị & Cơ chế đặc thù

- **Trang bị xây dựng (chỉ cấp ở 4 chặng cho phép xây):** **64 Concrete màu đội vô hạn** (tự hồi đủ sau khi đặt) và **Pickaxe (Efficiency III)**.
- **Khiên chống đấm 3s đầu chặng:** Miễn toàn bộ lực đấm trong **3s** đầu sau xuất phát. Sau 3s, mọi đòn tay chỉ đẩy lùi **đối thủ** (0 sát thương, chặn đấm đồng đội).
- **Mid-Checkpoint & biên xây dựng:** Hỗ trợ hồi sinh tại checkpoint giữa đường và giới hạn vùng đặt block trong khu vực thi đấu.

---

## Bảng tính điểm (Scale-Aware)

| Thành tích | Xu cơ bản | Áp dụng |
| :--- | :--- | :--- |
| Cá nhân về đích (`N` người) | `round(8 + 40 × (1 - (rank - 1) / (N - 1)))` (`#1`: **+48**, hạng chót: **+8**) | Cá nhân |
| **Podium Bonus** (`N ≥ 6`) | `#1: +12`, `#2: +8`, `#3: +4` | Cá nhân |
| **DNF** (chưa về đích) | 0 | Cá nhân |

### Team Completion Bonus (theo số đội `T`)

*(Tính theo danh sách thành viên đội chụp từ đầu chặng; thành viên mất kết nối giữa chặng không được tính là đã về đích.)*

| Số đội `T` | Thưởng thứ hạng đội hoàn thành đủ thành viên |
| :--- | :--- |
| `T ≤ 3` | `#1: +50` |
| `T = 4` | `#1: +60`, `#2: +25` |
| `T = 5–7` | `#1: +80`, `#2: +50`, `#3: +25` |
| `T ≥ 8` | `#1: +100`, `#2: +75`, `#3: +50`, `#4: +25` |

---

## Chiến thuật & Lưu ý

> [!TIP]
> Ưu tiên cả đội về đích đủ người để giành **Team Completion Bonus** — phần thưởng tập thể này thường lớn hơn việc mạo hiểm dừng lại đấm người dẫn đầu.

- Ở chặng **Siege Walls**, đi theo lối hầm người phía trước vừa đào sẽ nhanh hơn tự mở đường mới, nhưng cần chú ý góc bị đấm bật lại.
- Player đã hoàn thành chặng chuyển sang **Spectator** và không còn nhận thêm block **Concrete**.
