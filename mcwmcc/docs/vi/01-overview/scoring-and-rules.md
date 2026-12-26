---
document_id: scoring_and_rules
title: Hệ số xu, Quy tắc chung & Reconnect
category: Tổng quan
group: overview
order: 4
status: active
last_updated: 2026-12-26
description: Bảng hệ số xu, Global Border Standard, quy tắc công bằng, Lobby Giáng Sinh & nhạc nền, Server Resource Pack và chính sách Reconnect.
---

# Hệ số xu, Quy tắc chung & Reconnect

Toàn bộ các trang minigame trong Wiki đều ghi **xu cơ bản** (trước khi nhân hệ số). Cuối mỗi ván đấu trong giải, xu đội kiếm được nhân với **Coin Multiplier** tương ứng.

---

## Hệ số xu & vòng chọn game

- Một giải đấu tiêu chuẩn gồm **`8` minigame** (Admin có thể cấu hình từ `1` đến tối đa số game đang bật trong pool, tối đa `12` game chọn qua Decision Dome + chung kết Dodgebolt).
- Hai chế độ hệ số xu:
  - **Progressive (Mặc định):** xu đội kiếm được nhân theo tiến độ ván đấu.
  - **Flat:** mọi ván đấu cố định hệ số **`1.0x`**.

| Ván đấu | Game 1 | Game 2 | Game 3 | Game 4 | Game 5 | Game 6 | Game 7 | Game 8 |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **Hệ số xu (Progressive)** | `1.0x` | `1.5x` | `1.5x` | `2.0x` | `2.0x` | `2.5x` | `2.5x` | `3.0x` |

- **Thông báo trước khi teleport (`3s`), Pha `Round Over` (`6s`) & Quy tắc Title toàn giải:** Toàn bộ Title hiển thị trong plugin đều **không kèm phụ đề mô tả (`Component.empty()`)**, kể cả thông báo chọn game, thắng vòng **Dodgebolt** và lễ đăng quang (tên đội/tỉ số được đưa trực tiếp vào dòng Title chính). Sau mỗi vòng/trận đấu kết thúc, hệ thống giữ pha **`Round Over` / nghỉ giữa vòng (`6s`)**. Sau khi xác định minigame tiếp theo (từ **Decision Dome** hoặc chế độ **Random**), hệ thống hiển thị Title tên game và đếm ngược **`3s`** trên màn hình, BossBar và Client Mod trước khi dịch chuyển người chơi vào sân.

---

## Chuẩn vòng bo toàn giải (Global Border Standard)

Áp dụng thống nhất trên **`4` game**: **Sky Battle**, **Survival Games**, **Meltdown (Phòng Trung Tâm)** và **Rocket Spleef Rush**.

- **Co hẹp tới `0m`:** bán kính bo thu dần tuyến tính và đạt đúng **`0.0m`** tại mốc **`92%`** thời lượng ván đấu.
- **Sát thương theo giai đoạn (`True Damage`, bỏ qua giáp):**

| Giai đoạn | Mốc thời gian / Bán kính | Sát thương |
| :--- | :--- | :---: |
| **Phase 1** | `0%-35%` thời lượng | `1.2 HP/s` |
| **Phase 2** | `35%-65%` thời lượng | `2.2 HP/s` |
| **Phase 3** | `65%-92%` thời lượng | `3.5 HP/s` |
| **Endgame 0m** | `>= 92%` thời lượng hoặc bán kính `<= 0.5m` | `5.0 HP/s` |

- **Cơ chế không giật hình (`No-Flinch`):** sát thương bo trừ trực tiếp vào `Absorption` trước rồi đến `Health` mà **không gọi sát thương vanilla**, do đó không gây animation rung/giật màn hình ở client lẫn server và không kích hoạt `noDamageTicks` làm mất đòn đánh PvP. Người chơi vẫn nghe âm thanh nhận sát thương thủ công; Client Mod `mcc_hud` hiển thị nhãn `⚠ OUTSIDE BORDER!` trên Top Banner và viền màn hình cảnh báo.

---

## Quy tắc công bằng & bảo vệ trận đấu

- **Khóa thao tác trước giờ bắt đầu:** trong suốt `GAME_INTRO` và `COUNTDOWN`, toàn bộ người chơi thi đấu bị khóa di chuyển ngang/nhảy (vẫn xoay camera được) và bị chặn mở rương, đặt/phá block hay sử dụng vật phẩm.
- **Phân bổ spawn đối xứng:** khi số đội ít hơn sức chứa bản đồ, vị trí xuất phát được phân bổ giãn đều và đối xứng nhau.
- **Ẩn Nametag & HP đối thủ:** áp dụng tại **`8` game**: `Battle Box`, `Sky Battle`, `Survival Games`, `Meltdown`, `Sands of Time`, `Parkour Tag`, `Rocket Spleef Rush`, `Dodgebolt`. Người chơi chỉ thấy nametag và thanh HP của đồng đội; **Observer** thấy đầy đủ tất cả các đội.
- **Visibility Boots:** cấp tại **`3` game**: `Ace Race`, `Hole in the Wall`, `Parkour Warrior`, mặc định ở chế độ **`TEAM_ONLY`**. Nhấn chuột phải để xoay vòng `TEAM_ONLY -> HIDE_ALL -> SHOW_ALL`.
- **Night Vision cố định:** cấp hiệu ứng Night Vision vô hạn (không hạt) xuyên suốt trận đấu cho người chơi và khán giả tại **Meltdown** và **Sands of Time**; tự động gỡ bỏ khi kết thúc trận.
- **Vô hiệu hóa rơi vật phẩm & XP từ quái vật:** toàn bộ thực thể không phải người chơi (zombie, skeleton, creeper, spider, pillager, ravager, gà...) khi bị tiêu diệt đều bị xóa sạch vật phẩm rơi (`drops`) và kinh nghiệm (`XP`) trên toàn bộ server MCC.
- **Khóa độ đói & thao tác túi đồ:** thanh đói chỉ tiêu hao trong `Sky Battle`, `Survival Games` và `Sands of Time`; các game còn lại khóa độ đói ở mức tối đa và khóa tháo/chỉnh ô giáp (trừ Creative). Trong Hub/Lobby/Decision Dome/Results/Ceremony, các thao tác dùng xô nước/dung nham và phá/đặt block bị khóa đối với người chơi thường.

---

## Chính sách Reconnect

| Chính sách | Hành vi khi mất kết nối và quay lại | Minigame áp dụng |
| :--- | :--- | :--- |
| **`RESUME_ACTIVE`** | Giữ nguyên tiến độ thi đấu (vòng đua, checkpoint, phòng hiện tại) và tiếp tục ngay khi vào lại. | `Ace Race`, `Grid Runners`, `TGTTOSAWAF`, `Parkour Warrior` |
| **`ELIMINATE_CURRENT_ROUND`** | Bị loại khỏi vòng đang diễn ra (kể cả khi thoát trong pha đếm ngược đầu vòng) và ở chế độ khán giả chờ vòng tiếp theo. | `Battle Box`, `Sky Battle`, `Meltdown`, `Hole in the Wall`, `Parkour Tag`, `Rocket Spleef Rush`, `Dodgebolt` |
| **`ELIMINATE_MATCH`** | Bị đánh dấu đã loại trong phần còn lại của trận đấu. | `Survival Games`, `Sands of Time` |

---

## Lobby Giáng Sinh & nhạc nền đồng bộ

- **Tuyết rơi tại Hub:** hiệu ứng hạt tuyết (`SNOWFLAKE` + `WHITE_ASH`) phủ nhẹ quanh Hub `mcc_arena` (Admin bật/tắt qua `/mcc christmas snow`, cấu hình `christmas.snow-particles`).
- **Nhạc nền đồng bộ toàn server:** phát **`2` bài nhạc gốc** tích hợp sẵn trong Resource Pack (`"stream": true`, `44.1 kHz` Stereo, tự động phát lại sau khi client tải xong pack, bám theo người chơi ở khoảng cách `0` không suy giảm 3D):
  1. ***Last Christmas* - WHAM!** (`mcc:music.last_christmas`, `04:38` / `278s`).
  2. ***Em Trang Trí* - Ngọt** (`mcc:music.em_trang_tri`, `03:28` / `208s`).
- **Điều khiển & Vote chuyển bài:** bấm chuột phải đĩa nhạc ở **slot `7`** tại Hub hoặc gõ `/mcc music` (mở GUI, bấm ô **Jukebox** ở giữa để phát lại/đồng bộ nếu cần). Yêu cầu tối thiểu `ceil(n/2)` phiếu đồng ý để chuyển bài; hỗ trợ `/mcc music skip`, `/mcc music vote <last_christmas|em_trang_tri>`, `/mcc music mute` (tắt cá nhân), `/mcc music resync` (đồng bộ phát lại).

---

## Hệ thống âm thanh & Custom Item Textures (Server Resource Pack)

Đóng gói độc lập trong **`resource-pack/mc-championship-resource-pack.zip`** (**`202` entries**: `15` base `pack.mcmeta`/`pack.png`/`13` HUD sprite vanilla, `assets/mcc/sounds.json`, `62` SFX `.ogg`, `2` nhạc gốc Giáng Sinh `.ogg`, `32` `items/*.json`, `35` `models/item/*.json`, `35` `textures/item/*.png`, và **`20` file World/Placed Block**). Cả **Vanilla `26.4.1`** lẫn **Client Mod `mcc_hud v2.1.4`** đều nhận đầy đủ tài nguyên.

- **62 Custom SFX (`mcc:*`, cờ `audio.custom-sfx: true`) & 2 Nhạc nền (`music.*`):**
  - Toàn bộ `62` SFX đã được cân bằng biên độ, phân tách `4` phạm vi nghe (`PERSONAL`, `TEAM_MATCH` có lọc đúng đội cho **Observer**, `POSITIONAL_3D` dùng `.ogg` MONO, `GLOBAL`) và `3` kênh `SoundCategory` (`PLAYERS`, `BLOCKS`, `RECORDS`).
  - Bảo vệ âm thanh giao tranh: throttle xu lẻ **`70ms`** (tăng pitch combo `1.0 -> 1.24`, reset sau `1200ms`), giãn `core.kill` -> xu **`3` ticks (`150ms`)**, cooldown sát thương bo **`>= 950ms`**.
  - Khi tắt `audio.custom-sfx` trong `config.yml`, plugin tự động fallback về `minecraft:*`.
- **32 Custom Item Models (`mcc:*`, cờ `textures.custom-models: true`) & 4 World/Placed Block Textures:**
  - Gắn bằng chuẩn `item_model` Paper `26.4.1` (`meta.setItemModel(new NamespacedKey("mcc", "<id>"))`), gồm **`3` Model 3D JSON cuboid** (`rsr_rocket_launcher`, `meltdown_heater`, `champion_crown`), **`4` frame kéo dây** cho `meltdown_bow` (`standby`, `pulling_0..2`), **`3` texture mới** (`sot_coin_bag`, `pkt_runner_dash`, `pkt_smoke_bomb`), và **`4` block thế giới** có đầy đủ `blockstates/` + `models/block/` + `textures/block/` + `assets/minecraft/items/` (`copper_bulb` -> Heater 3D khi đặt xuống, `gold_ore`, `deepslate_gold_ore`, `raw_gold_block`) đảm bảo cả đồ rơi lẫn block đặt ra đều hiển thị đúng texture MCC.
  - Khi tắt `textures.custom-models` hoặc người chơi từ chối tải Resource Pack, vật phẩm hiển thị bằng icon `Material` vanilla gốc.

![Texture vật phẩm tùy chỉnh nhóm PvP: Battle Box, Sky Battle và Meltdown](./media/sheet_items_pvp_vi.png)

![Texture vật phẩm tùy chỉnh nhóm Movement: Parkour Tag, Ace Race, Parkour Warrior, TGTTOSAWAF, Hole in the Wall và Rocket Spleef Rush](./media/sheet_items_movement_vi.png)

![Texture vật phẩm nhóm Team, Decision Dome và Finale: Chìa khóa & Túi Xu Sands of Time, Power-up Decision Dome và Vương miện Vô địch 3D](./media/sheet_items_team_dome_vi.png)

![Texture block thế giới và khi đặt xuống: Meltdown Heater 3D và 3 khối vàng MCC](./media/sheet_world_blocks_vi.png)
