Journey: FA-03 Harvest within the pre-harvest interval
Group: Harvest and Traceability
Story: `JOURNEYS/Harvest and Traceability/FA-03 Harvest within the pre-harvest interval` → `journeys/fa-03-harvest-within-the-pre-harvest-interval.story.ts`
Version: Implemented

## 1. Overview

| Item          | Value |
| ------------- | ----- |
| Persona       | Farmer: Nguyễn Thái Phong, head of household HO-001, 2 durian gardens. Not tech-savvy, records the harvest on his phone in the garden. |
| App / device  | Farm app · mobile |
| Goal          | The harvest is recorded only when it is safe, with the quantity harvested. |
| Trigger       | The fruit in Vườn 1 is ripe; today is 25/04/2027, stage *Thu hoạch (21/04 – 15/05/2027)* of Niên vụ 2027. |
| Preconditions | FA-01 logs for the season, including the last pesticide sprays of each garden. |
| Done when     | The harvest record of Vườn 1 is listed in *Thu hoạch* as synced and *An toàn* (or, in the alternate path, synced and flagged "Trong thời gian cách ly"). |
| Source        | `_docs/journeys/4.harvest-and-traceability.md` (FA-03); epics E4.3, E4.5 (M4); growing area dossier 82-PUC-SR0001-00714: quy trình thu hoạch, sổ nhật ký canh tác 2026. |

## 2. Steps

| #   | Step | Screen | User action | System response |
| --- | ---- | ------ | ----------- | --------------- |
| 1   | Choose garden | `gardens` | Opens the app; sees each garden's harvest status; taps *Vườn 1* | Opens the garden |
| 2   | Check the safe date | `garden` | Reads the last pesticide application and the earliest safe harvest date; taps *Ghi thu hoạch* | Opens the harvest form (no warning: past the interval) |
| 3   | Record the harvest | `harvest-form` | Enters date, quantities per grade and rejected fruit, keeps the three pre-harvest checks ticked, takes 2 photos; taps *Lưu thu hoạch* | Saves and syncs the record |
| 4   | See the record | `harvests` | Checks the harvest list | The record shows 2.565 kg, *An toàn*, synced |

## 3. Flow

```mermaid
flowchart LR
    G["gardens"] -->|"Vườn 1 / Vườn 2"| GD["garden"]
    GD -->|Ghi thu hoạch| D1{"Past the pre-harvest<br/>interval?"}
    D1 -->|yes| F["harvest-form"]
    D1 -->|no| FW["harvest-form<br/>with warning"]
    FW -->|"confirm + reason"| C
    FW -->|Hủy| GD
    F -->|Lưu thu hoạch| C{"Checks ticked?"}
    C -->|no| F
    C -->|yes| S{"Online?"}
    S -->|yes| H["harvests<br/>synced"]
    S -->|no| HO["harvests<br/>Chưa đồng bộ"]
    HO -->|"connection returns"| H
```

## 4. Screens

Same Farm app conventions as FA-01: large touch targets, header connection toggle "Trực tuyến" / "Ngoại tuyến". In this journey the tab *Nhật ký* is replaced by *Thu hoạch* (the harvest list); see Open Questions.

### 4.1. My gardens (`gardens`)

**Purpose:** see which gardens are safe to harvest.
**Shell:** MobileShell, title "Vườn của tôi", tabs Vườn · Thu hoạch (cart) · Thông báo · Tài khoản; active Vườn

| Element | Component | Content / sample data | Notes |
| ------- | --------- | --------------------- | ----- |
| Season | Card | "Niên vụ 2027 · Giai đoạn: Thu hoạch (21/04 – 15/05/2027)" | |
| Gardens | List | `Vườn 1` · "Ri 6 · 0,7 ha" · trailing Badge success "Có thể thu hoạch"; `Vườn 2` · "Ri 6 · 0,5 ha" · trailing Badge warning "Cách ly đến 28/04" | |

**Interactions:**
- Vườn 1, Vườn 2 → `garden` of that garden.
- Tab Thu hoạch → `harvests`. Thông báo, Tài khoản → toast "Not part of this journey".

### 4.2. Garden (`garden`)

**Purpose:** know whether it is safe to harvest.
**Shell:** MobileShell, title "Vườn 1" / "Vườn 2", back → `gardens`

| Element | Component | Content / sample data | Notes |
| ------- | --------- | --------------------- | ----- |
| Safety card (safe) | Alert success | Title "Đã qua thời gian cách ly", text "Có thể thu hoạch từ 10/04/2027." | Vườn 1 |
| Safety card (not safe) | Alert danger | Title "Đang trong thời gian cách ly", text "Còn 3 ngày. Thu hoạch an toàn từ 28/04/2027." | Vườn 2 |
| Last spray | KeyValue | Lần phun cuối `03/04/2027` · Thuốc `Bamectin 5.55EC` · Cách ly `7 ngày` (Vườn 2: `21/04/2027`, `Orande 280SC`, `7 ngày`) | Bamectin 5.55EC: Abamectin; Orande 280SC: Mandipropamid + Oxathiapiprolin, against thối quả |
| Main action | Button primary, full width | "Ghi thu hoạch" | Same button in both cases |
| This season | KeyValue | Dự kiến `12,6 tấn` · Đã thu `0 kg` | Vườn 1 |

**Interactions:**
- Ghi thu hoạch → `harvest-form` (with the warning variant for Vườn 2). Back → `gardens`.

### 4.3. Record the harvest (`harvest-form`)

**Purpose:** enter what was harvested.
**Shell:** MobileShell, title "Ghi thu hoạch · Vườn 1", back → `garden`

| Element | Component | Content / sample data | Notes |
| ------- | --------- | --------------------- | ----- |
| PHI warning | Alert danger | "Vườn đang trong thời gian cách ly (Orande 280SC, đến 28/04/2027). Trái thu hoạch có thể còn tồn dư thuốc. Bản ghi sẽ được đánh dấu để cán bộ kỹ thuật kiểm tra." | Vườn 2 only |
| Date | Input date | `25/04/2027` | Default today |
| Quantities | Grid 2 of Input number | Loại 1 (kg) `1850` · Loại 2 (kg) `620` · Trái loại bỏ (sâu bệnh, nứt, méo) (kg) `95` | At least one grade > 0 |
| Total | Stat | "Tổng" `2.565 kg` | Shown after saving in the list; on the form a muted text "Tổng được tính khi lưu" |
| Trees | Input number | Số cây đã thu `48` | Optional |
| Pre-harvest checks | Card + Checkbox ×3 | Title "Kiểm tra trước khi thu hoạch"; "Trái đủ tuổi (Ri 6: 90–100 ngày, Dona: 110–120 ngày sau đậu trái)" · "Dụng cụ (kéo, sào, giỏ) đã vệ sinh, khử trùng" · "Dùng bạt hoặc sọt, không để trái chạm đất" | From the dossier's harvest procedure; all ticked by default; all required |
| Photos | Grid 3 Placeholder + "Chụp ảnh" tile | "IMG_0425_01.jpg", "IMG_0425_02.jpg" | At least 1 |
| PHI confirmation | Checkbox + Select | "Tôi vẫn muốn ghi thu hoạch trong thời gian cách ly" · Lý do: Trái chín rụng, Thương lái yêu cầu, Khác | Vườn 2 only, both required |
| Actions | Button ×2 | "Hủy", "Lưu thu hoạch" (primary) | |

**Interactions:**
- Chụp ảnh → adds a photo.
- Lưu thu hoạch with all quantities empty → inline error "Nhập sản lượng ít nhất một loại."
- Lưu thu hoạch with a pre-harvest check unticked → Alert warning "Hoàn tất kiểm tra trước khi thu hoạch."
- Lưu thu hoạch on Vườn 2 without the confirmation → Alert "Xác nhận và chọn lý do để ghi thu hoạch trong thời gian cách ly."
- Lưu thu hoạch online → `harvests`, toast "Đã lưu và đồng bộ"; offline → `harvests` with *Chưa đồng bộ*.
- Hủy → `garden`.

### 4.4. Harvests (`harvests`)

**Purpose:** see the harvest records and their status.
**Shell:** MobileShell, title "Thu hoạch", active tab Thu hoạch

| Element | Component | Content / sample data | Notes |
| ------- | --------- | --------------------- | ----- |
| Sync bar | Alert | Offline: "1 bản ghi chưa đồng bộ"; online: "Đã đồng bộ lúc 16:20" | |
| Season total | Stat ×2 | Đã thu mùa này `2.565 kg` · Số lần thu `1` | |
| Records | List | "Vườn 1 · 25/04/2027", subtitle "2.565 kg · L1 1.850 · L2 620 · loại bỏ 95", trailing Badge success *An toàn*; alternate: "Vườn 2 · 25/04/2027" … Badge danger "Trong thời gian cách ly"; offline: Badge *Chưa đồng bộ* | |

**Interactions:**
- Going back online syncs, toast "Đã đồng bộ 1 bản ghi".
- Records → toast "Not part of this journey". Tab Vườn → `gardens`.

## 5. Sample Data

| Entity | Sample |
| ------ | ------ |
| Farmer | Nguyễn Thái Phong, HO-001 |
| Season | Niên vụ 2027, stage Thu hoạch 21/04–15/05/2027; today 25/04/2027 |
| Vườn 1 | Ri 6, 0,7 ha, expected 12,6 tấn; last spray 03/04/2027 Bamectin 5.55EC (Abamectin), PHI 7 ngày → safe from 10/04/2027 |
| Vườn 2 | Ri 6, 0,5 ha; last spray 21/04/2027 Orande 280SC (Mandipropamid + Oxathiapiprolin) against thối quả, PHI 7 ngày → safe from 28/04/2027 (còn 3 ngày) |
| Pre-harvest checks | Trái đủ tuổi (Ri 6: 90–100 ngày, Dona: 110–120 ngày sau đậu trái); dụng cụ đã vệ sinh, khử trùng; dùng bạt hoặc sọt, không để trái chạm đất |
| Harvest record | Vườn 1, 25/04/2027, Loại 1 1.850 kg, Loại 2 620 kg, trái loại bỏ 95 kg, total 2.565 kg, 48 trees, photos IMG_0425_01.jpg, IMG_0425_02.jpg |

## 6. Alternate Paths and Edge Cases

| #   | Situation | Trigger in the prototype | Expected behavior |
| --- | --------- | ------------------------ | ----------------- |
| A1  | Harvest inside the pre-harvest interval | Tap *Vườn 2* on `gardens` → *Ghi thu hoạch* | Danger warning on `garden` and `harvest-form` (Orande 280SC, safe from 28/04/2027); saving requires the confirmation and a reason; the record is flagged "Trong thời gian cách ly" |
| A2  | Offline save | Toggle *Ngoại tuyến* before *Lưu thu hoạch*, then back online on `harvests` | *Chưa đồng bộ*, then synced |
| A3  | No quantity | Clear all quantities, *Lưu thu hoạch* | Inline error, not saved |
| A4  | Pre-harvest check not completed | Untick one of the three checks in *Kiểm tra trước khi thu hoạch*, *Lưu thu hoạch* | Alert warning "Hoàn tất kiểm tra trước khi thu hoạch.", not saved |

## 7. Out of Scope

- Yield estimates, harvest batches and QR codes (TO-06); purchase by the cooperative (AC-02).
- Editing a harvest record; several harvests per day.

## 8. Open Questions

- Should the Farm app block the harvest record inside the pre-harvest interval instead of allowing it with a flag? The journey doc says "warns and flags", which this wireframe follows.
- Where do harvest records live in the Farm app: a separate *Thu hoạch* tab (this wireframe) or inside *Nhật ký* as an activity type?
- Which quality grades does the cooperative use for durian (Loại 1 / Loại 2 / loại bỏ, or by weight class)? Are they configured per cooperative?
