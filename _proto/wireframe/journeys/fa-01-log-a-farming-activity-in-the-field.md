Journey: FA-01 Log a farming activity in the field
Group: Crop Season and Farming Log
Story: `JOURNEYS/Crop Season and Farming Log/FA-01 Log a farming activity in the field` → `journeys/fa-01-log-a-farming-activity-in-the-field.story.ts`
Version: Implemented

## 1. Overview

| Item          | Value |
| ------------- | ----- |
| Persona       | Farmer: Nguyễn Thái Phong, head of household HO-001, 2 durian gardens. Not tech-savvy, uses an Android phone in the garden, often with weak or no connection. |
| App / device  | Farm app · mobile |
| Goal          | An activity done in the garden is recorded with evidence, even without a connection. |
| Trigger       | Phong checked Vườn 1, found thrips (bọ trĩ) on the flowers and sprayed. |
| Preconditions | CA-02 done (Phong invited and signed in); TO-02 done (Niên vụ 2027 active, stage *Nở nhụy*, 01/12–15/12/2026). |
| Done when     | The log appears in *Nhật ký* with status *Chờ duyệt* and a synced mark. |
| Source        | `_docs/journeys/3.crop-season-and-farming-log.md` (FA-01); epics E4.1, E4.3 (M4); growing area dossier 82-PUC-SR0001-00714, Sổ nhật ký canh tác 2026. |

## 2. Steps

| #   | Step | Screen | User action | System response |
| --- | ---- | ------ | ----------- | --------------- |
| 1   | Choose garden | `gardens` | Opens the app; taps *Vườn 1* | Opens the garden with the current season and stage |
| 2   | Start a log | `garden` | Taps *Ghi nhật ký* | Opens the activity types |
| 3   | Pick activity | `activity-type` | Taps *Phun thuốc BVTV* | Opens the input step with season and stage preselected |
| 4   | Pick input and dose | `log-input` | Picks *Movento 150 OD* from the pesticide list; active ingredient, recommended dose, pre-harvest interval and target fill in; checks *Khối lượng sử dụng* (default `16ml/16 lít`) and *Lượng dùng*; taps *Tiếp tục* | Opens the evidence step |
| 5   | Add pests and photos | `log-evidence` | Ticks *Bọ trĩ*, takes 2 photos; GPS is captured; types the note; taps *Lưu nhật ký* | Saves the log; syncs it |
| 6   | See the log | `logs` | Checks the log list | The log shows *Chờ duyệt*, synced |

## 3. Flow

```mermaid
flowchart LR
    G["gardens"] -->|Vườn 1| GD["garden"]
    GD -->|Ghi nhật ký| A["activity-type"]
    A -->|"Phun thuốc BVTV / Bón phân / Phun phân bón lá"| I["log-input"]
    A -->|"Kiểm tra vườn, Thụ phấn, Tưới nước..."| E["log-evidence"]
    I --> D1{"Input in approved list?"}
    D1 -->|yes| E
    D1 -->|"no: Thuốc khác"| W["log-input<br/>warning, flagged"]
    W --> E
    E -->|Lưu nhật ký| D2{"Online?"}
    D2 -->|yes| L["logs<br/>Chờ duyệt"]
    D2 -->|no| LO["logs<br/>Chưa đồng bộ"]
    LO -->|"connection returns"| L
```

## 4. Screens

All screens use large touch targets and short Vietnamese labels. The header has a connection toggle (icon wifi / wifi-off, label "Trực tuyến" / "Ngoại tuyến") that stands in for the phone's real connection; tapping it switches state.

### 4.1. My gardens (`gardens`)

**Purpose:** pick the garden where the work was done.
**Shell:** MobileShell, title "Vườn của tôi", tabs Vườn (home) · Nhật ký (file) · Thông báo (bell) · Tài khoản (user); active Vườn

| Element | Component | Content / sample data | Notes |
| ------- | --------- | --------------------- | ----- |
| Greeting | Text | "Chào anh Phong" · "HTX Sầu riêng Mỹ Phú" (muted) | |
| Offline banner | Alert warning | "Đang ngoại tuyến. Nhật ký sẽ được lưu trên máy và tự đồng bộ khi có mạng." | Only when offline |
| Gardens | List | `Vườn 1` · "Sầu riêng Ri 6 · 0,7 ha · 140 cây"; `Vườn 2` · "Sầu riêng Ri 6 · 0,5 ha · 95 cây"; trailing chevron | |
| Season | Card | "Niên vụ 2027 · Giai đoạn: Nở nhụy (01/12 – 15/12/2026)" | |

**Interactions:**
- Vườn 1 → `garden`. Vườn 2 → toast "Not part of this journey".
- Tab Nhật ký → `logs`. Tabs Thông báo, Tài khoản → toast "Not part of this journey".
- Connection toggle → switches online / offline.

### 4.2. Garden (`garden`)

**Purpose:** see the garden's season and recent work, start a log.
**Shell:** MobileShell, title "Vườn 1", back → `gardens`

| Element | Component | Content / sample data | Notes |
| ------- | --------- | --------------------- | ----- |
| Garden photo | Placeholder (image, 120 high) | "Vườn 1" | |
| Season | KeyValue | Mùa vụ `Niên vụ 2027` · Giai đoạn `Nở nhụy` · Vùng trồng `82-PUC-SR0001-00714` | |
| Main action | Button primary, full width, icon plus | "Ghi nhật ký" | |
| Recent logs | List | "Thụ phấn · 03/12/2026" Badge *Đã duyệt*; "Phun thuốc BVTV · 18/10/2026" subtitle "Bamectin 22.2WG" Badge *Đã duyệt* | |

**Interactions:**
- Ghi nhật ký → `activity-type`. Back → `gardens`. Recent log items → toast "Not part of this journey".

### 4.3. Activity type (`activity-type`)

**Purpose:** say what was done.
**Shell:** MobileShell, title "Bạn đã làm gì?", back → `garden`

| Element | Component | Content / sample data | Notes |
| ------- | --------- | --------------------- | ----- |
| Context | Text muted | "Vườn 1 · Niên vụ 2027 · Nở nhụy" | |
| Activity tiles | Grid 2 of FeatureTile | The 12 activities of the journal: Kiểm tra vườn · Phun thuốc BVTV · Bón phân · Phun phân bón lá · Tưới nước · Thụ phấn · Tỉa quả · Làm cỏ · Bón vôi · Xiết nước · Thu gom vỏ thuốc BVTV · Khác | Large tiles |

**Interactions:**
- Phun thuốc BVTV → `log-input` with the pesticide list (plus "Thuốc khác").
- Bón phân, Phun phân bón lá → `log-input` with the fertilizer list.
- Kiểm tra vườn, Tưới nước, Thụ phấn, Tỉa quả, Làm cỏ, Bón vôi, Xiết nước, Thu gom vỏ thuốc BVTV, Khác → `log-evidence` with that activity (no input step). Kiểm tra vườn records the pests found without an input.
- Back → `garden`.

### 4.4. Input and dose (`log-input`)

**Purpose:** record the pesticide or fertilizer used and the amount, following the journal columns *Biện pháp xử lý*, *Tên hoạt chất*, *Khối lượng sử dụng*, *Thời gian cách ly*.
**Shell:** MobileShell, title = the activity (e.g. "Phun thuốc BVTV"), back → `activity-type`

| Element | Component | Content / sample data | Notes |
| ------- | --------- | --------------------- | ----- |
| Progress | Text muted | "Bước 1/2 · Vật tư" | |
| Date | Input date | `09/12/2026` | Default today |
| Input | Select | Label "Biện pháp xử lý (thuốc BVTV)", placeholder "Chọn thuốc BVTV trong danh mục HTX": the 9 pesticides, then "Thuốc khác (không có trong danh mục)" | Required. For Bón phân and Phun phân bón lá: label "Biện pháp xử lý (phân bón)", the 5 fertilizers only |
| Input facts | KeyValue (after picking) | Hoạt chất `Spirotetramat (min 96%)` · Liều khuyến cáo `16ml/16 lít` · Thời gian cách ly `7 ngày` · Đối tượng `Bọ trĩ, rệp sáp` | Filled from the approved list. Fertilizers show only Liều khuyến cáo (e.g. `2 kg/gốc`); no cách ly |
| Other input name | Input | `Regent 800WG` | Only when "Thuốc khác" is picked |
| Warning | Alert danger | "Thuốc không có trong danh mục được phép. Nhật ký sẽ được đánh dấu để cán bộ kỹ thuật kiểm tra." | Only when "Thuốc khác" is picked |
| Used quantity | Input | Label "Khối lượng sử dụng", `16ml/16 lít` | Required; defaults to the recommended dose of the picked input (`1 gói/16 lít` for "Thuốc khác"); a typed value is kept when the input changes |
| Amount | Input | Label "Lượng dùng", `2 bình (32 lít)` | Fertilizers default to `20 gốc (40 kg)` |
| Next | Button primary, full width | "Tiếp tục" | |

**Interactions:**
- Picking an input re-renders with its facts (or the warning for "Thuốc khác").
- Tiếp tục → `log-evidence`; empty input or Khối lượng sử dụng → inline error "Chọn biện pháp xử lý và nhập khối lượng sử dụng."
- Back → `activity-type`.

### 4.5. Pests and photos (`log-evidence`)

**Purpose:** add the evidence and save.
**Shell:** MobileShell, title = the activity, back → `log-input` (or `activity-type` without input)

| Element | Component | Content / sample data | Notes |
| ------- | --------- | --------------------- | ----- |
| Progress | Text muted | "Bước 2/2 · Bằng chứng" | |
| Pests | ChipGroup (multi via toggling), section label "Sinh vật gây hại phát hiện/xử lý" | Bọ trĩ · Rệp sáp · Rầy xanh · Sâu ăn lá · Sâu đục quả · Nhện đỏ · Thán thư · Xì mủ nứt thân · Thối quả · Không phát hiện | Journal column *Tên SVGH phát hiện/xử lý* |
| Photos | Grid 3: Placeholder (image) per photo + "Chụp ảnh" tile (camera) | After 2 taps: "IMG_0912_01.jpg", "IMG_0912_02.jpg" | At least 1 photo for Phun thuốc BVTV |
| GPS | KeyValue | Vị trí `10.3846, 106.0592 (±6 m)` · Trong ranh giới vườn `Có` | Captured automatically, read only |
| Note | Textarea | `Kiểm tra vườn thấy bọ trĩ trên hoa, phun toàn tán.` | Optional |
| Summary | Card | "Movento 150 OD · 16ml/16 lít · 2 bình" | For input activities |
| Save | Button primary, full width | "Lưu nhật ký" | |

**Interactions:**
- Pest chips toggle.
- Chụp ảnh → adds a photo placeholder.
- Lưu nhật ký without a photo for Phun thuốc BVTV → Alert "Chụp ít nhất 1 ảnh khi phun thuốc."
- Lưu nhật ký online → `logs`, toast "Đã lưu và đồng bộ"; offline → `logs`, toast "Đã lưu trên máy, sẽ đồng bộ khi có mạng".

### 4.6. Logs (`logs`)

**Purpose:** see the log and its review status.
**Shell:** MobileShell, title "Nhật ký", active tab Nhật ký

| Element | Component | Content / sample data | Notes |
| ------- | --------- | --------------------- | ----- |
| Sync bar | Alert info / success | Offline: "1 nhật ký chưa đồng bộ" with Button "Đồng bộ ngay"; online: "Đã đồng bộ lúc 09:42" | |
| Logs | List | New: "Phun thuốc BVTV · Vườn 1 · 09/12/2026" subtitle "Movento 150 OD · Bọ trĩ", trailing Badge *Chờ duyệt* (online) or *Chưa đồng bộ* (offline); flagged logs also show Badge danger "Cần kiểm tra"; older: "Thụ phấn · Vườn 1 · 03/12/2026" *Đã duyệt*, "Phun thuốc BVTV · Vườn 1 · 18/10/2026" subtitle "Bamectin 22.2WG" *Đã duyệt* | |

**Interactions:**
- Going back online (toggle) or Đồng bộ ngay while online → the log turns *Chờ duyệt*, toast "Đã đồng bộ 1 nhật ký". Đồng bộ ngay while offline → toast "Chưa có kết nối".
- Log items → toast "Not part of this journey". Tab Vườn → `gardens`.

## 5. Sample Data

| Entity | Sample |
| ------ | ------ |
| Farmer | Nguyễn Thái Phong, HO-001, `0938 517 264`, HTX Sầu riêng Mỹ Phú |
| Gardens | Vườn 1: Ri 6, 0,7 ha, 140 trees · Vườn 2: Ri 6, 0,5 ha, 95 trees |
| Season | Niên vụ 2027, stage Nở nhụy (01/12–15/12/2026), area `82-PUC-SR0001-00714` |
| Approved pesticides (9) | Movento 150 OD (Spirotetramat, 16ml/16 lít, 7 ngày, Bọ trĩ, rệp sáp) · Spinki 25SC · Bamectin 5.55EC · Bamectin 22.2WG · Atdiphen 20SC · Amistar 250SC · Orande 280SC · Agri-Fos 400SL · Actinovate 1SP; each with active ingredient, recommended dose, cách ly (1 or 7 ngày) and target |
| Approved fertilizers (5) | NPK 12-12-17 + TE (2 kg/gốc) · NPK 13-13-21 · NPK 16-16-8 + 13S · NPK 10-60-10 · NPK 30-10-10 + TE; no active ingredient, no cách ly |
| New log | 09/12/2026, stage Nở nhụy, Phun thuốc BVTV, Vườn 1, Movento 150 OD (Spirotetramat (min 96%)), Khối lượng sử dụng 16ml/16 lít, 2 bình (32 lít), cách ly 7 ngày, pest Bọ trĩ, photos IMG_0912_01.jpg / IMG_0912_02.jpg, GPS 10.3846, 106.0592 ±6 m, note "Kiểm tra vườn thấy bọ trĩ trên hoa, phun toàn tán." |
| Earlier logs | Thụ phấn 03/12/2026; Phun thuốc BVTV 18/10/2026 with Bamectin 22.2WG; both *Đã duyệt* |
| Source | Growing area dossier 82-PUC-SR0001-00714, Sổ nhật ký canh tác 2026 |

## 6. Alternate Paths and Edge Cases

| #   | Situation | Trigger in the prototype | Expected behavior |
| --- | --------- | ------------------------ | ----------------- |
| A1  | Offline save, later sync | Tap the header toggle to *Ngoại tuyến* before *Lưu nhật ký*; then toggle back to *Trực tuyến* on `logs` | Log saved as *Chưa đồng bộ* with the offline banner; going online syncs it to *Chờ duyệt* |
| A2  | Pesticide not in the approved list | Pick "Thuốc khác" on `log-input`, type `Regent 800WG` | Danger alert; the saved log shows "Cần kiểm tra" (flagged for TO-03) |
| A3  | Activity without inputs | Pick *Thụ phấn* (or *Kiểm tra vườn*) on `activity-type` | Skips `log-input`, goes straight to `log-evidence` |
| A4  | Missing evidence | *Lưu nhật ký* with no photo for Phun thuốc BVTV | Alert, not saved |
| A5  | Fertilizer | Pick *Bón phân* on `activity-type` | The select lists fertilizers only (e.g. NPK 12-12-17 + TE, 2 kg/gốc); no cách ly |

## 7. Out of Scope

- Farm app sign-in and accepting the invitation.
- Editing or deleting a saved log; correcting a rejected log (FA-02).
- Harvest records (FA-03); input stock issued by the cooperative (AC-01).

## 8. Open Questions

- Should a farmer be allowed to save a log with a non-approved pesticide at all, or only with the flag (current assumption: allowed, flagged)?
- Is a photo mandatory for every activity type, or only for pesticide and fertilizer?
- Should the GPS check block saving when the phone is outside the garden boundary, or only flag it?
