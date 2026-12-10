Journey: TO-03 Review and supervise farming logs
Group: Crop Season and Farming Log
Story: `JOURNEYS/Crop Season and Farming Log/TO-03 Review and supervise farming logs` → `journeys/to-03-review-and-supervise-farming-logs.story.ts`
Version: Implemented

## 1. Overview

| Item          | Value |
| ------------- | ----- |
| Persona       | Technical officer: Lê Văn Hùng, agronomist of HTX Sầu riêng Mỹ Phú. Reviews the households' farming logs and supervises their practices. Works on a desktop. |
| App / device  | Admin portal · desktop |
| Goal          | Every synced farming log of the growing area is approved or sent back with a reason. |
| Trigger       | 4 new logs are waiting for review in growing area `82-PUC-SR0001-00714`. |
| Preconditions | FA-01 done by at least one household. |
| Done when     | The review queue for the growing area shows the empty state "Không còn nhật ký chờ duyệt", and the supervision view is checked, and Phong's journal is exported for the dossier. |
| Source        | `_docs/journeys/3.crop-season-and-farming-log.md` (TO-03); epics E4.4, E4.6 (M4); growing area dossier 82-PUC-SR0001-00714, Sổ nhật ký canh tác 2026. |

## 2. Steps

| #   | Step | Screen | User action | System response |
| --- | ---- | ------ | ----------- | --------------- |
| 1   | Open the queue | `queue` | Opens *Duyệt nhật ký*, filters by growing area `82-PUC-SR0001-00714` | Lists 4 logs waiting, 1 flagged |
| 2   | Check a log | `log-detail` | Opens Nguyễn Thái Phong's spraying log; checks activity, photos, GPS, input and dose | Shows the log; no flags |
| 3   | Approve | `log-detail` | Clicks *Duyệt* | Log approved; opens the next log in the queue (Võ Văn Tâm's, flagged) |
| 4   | Check a flagged log | `log-detail` | Reads the highlighted flags: pesticide not on the approved list, no pre-harvest interval | Flags shown in red |
| 5   | Reject with a reason | `log-detail` | Clicks *Trả lại*, enters the reason; confirms | Log rejected; the farmer is notified by Zalo and in the app; back to the queue |
| 6   | Approve the rest | `queue` | Ticks the 2 remaining logs; clicks *Duyệt đã chọn* | Both approved; the queue shows its empty state |
| 7   | Supervise households | `supervision` | Opens tab *Giám sát* | Lists households with their last log and flags; Huỳnh Thị Bé is highlighted with no log for 21 days |
| 8   | Open a household's journal | `journal` | Opens tab *Sổ nhật ký*; keeps Nguyễn Thái Phong selected; clicks *Xuất DOCX* | Shows the journal header and Phong's approved entries in the journal columns; toast "Đã xuất Sổ nhật ký canh tác – Nguyễn Thái Phong (DOCX)" |

## 3. Flow

```mermaid
flowchart LR
    Q["queue"] -->|Row| LD["log-detail"]
    LD -->|Duyệt| N{"More logs?"}
    N -->|yes| LD
    N -->|no| Q
    LD -->|"Trả lại → reason"| R{"Reason given?"}
    R -->|no| LD
    R -->|yes| Q
    Q -->|"Duyệt đã chọn"| F{"Any flagged log selected?"}
    F -->|yes| Q
    F -->|no| Q
    Q -->|Tab Giám sát| S["supervision"]
    S -->|Tab Chờ duyệt| Q
    S -->|Tab Sổ nhật ký| J["journal"]
    Q -->|Tab Sổ nhật ký| J
    J -->|Tab Chờ duyệt| Q
    J -->|Tab Giám sát| S
    J -->|Select household| H{"Has approved logs?"}
    H -->|yes| J
    H -->|no| J
    J -->|"Xuất DOCX / Xuất PDF"| J
```

## 4. Screens

### 4.1. Review queue (`queue`)

**Purpose:** see the logs waiting for review and work through them.
**Shell:** AppShell, active nav "Duyệt nhật ký"

| Element | Component | Content / sample data | Notes |
| ------- | --------- | --------------------- | ----- |
| Page header | PageHeader | "Duyệt nhật ký", "Nhật ký canh tác do nông hộ gửi lên" | |
| Tabs | Tabs | Chờ duyệt (n) · Giám sát · Sổ nhật ký | |
| Filters | HStack: Select ×3 + Checkbox | Vùng trồng (Tất cả, 82-PUC-SR0001-00714) · Hộ (Tất cả, 5 households) · Hoạt động (Tất cả, Phun thuốc BVTV, Phun phân bón lá, Thụ phấn) · "Chỉ nhật ký có cảnh báo" | Filters on change |
| Stats | Stat ×3 | Chờ duyệt `4` · Có cảnh báo `1` · Đã duyệt hôm nay `0` | From state |
| Logs | Table with Checkbox column | ☐ · Ngày · Hộ · Vườn · Hoạt động · Vật tư · Cảnh báo (Badge danger) · Đồng bộ lúc | See §5 |
| Bulk action | Button primary | "Duyệt đã chọn (n)" | Disabled with 0 selected |
| Empty state | EmptyState (check) | "Không còn nhật ký chờ duyệt", "Tất cả nhật ký của vùng trồng đã được xử lý." | When the filtered queue is empty |

**Interactions:**
- Row → `log-detail` of that log.
- Checkbox → selects the row (no re-render while ticking; read on bulk approve).
- Duyệt đã chọn → approves the selected logs, toast "Đã duyệt 2 nhật ký"; if a flagged log is selected → toast danger "Nhật ký có cảnh báo phải được xem từng cái" and nothing is approved.
- Chỉ nhật ký có cảnh báo → only Tâm's log is listed.
- Tab Giám sát → `supervision`. Tab Sổ nhật ký → `journal`. Other nav → toast "Not part of this journey".

### 4.2. Log detail (`log-detail`)

**Purpose:** check one log and decide.
**Shell:** AppShell, active nav "Duyệt nhật ký"

| Element | Component | Content / sample data | Notes |
| ------- | --------- | --------------------- | ----- |
| Page header | PageHeader | "Phun thuốc BVTV · Vườn 1", subtitle "Nguyễn Thái Phong · HO-001 · 09/12/2026", breadcrumb Duyệt nhật ký / log id, actions Button "Trả lại", Button primary "Duyệt", text "1 / 4" with prev/next ghost buttons | |
| Flags | Alert danger, one per flag | "Thuốc không có trong danh mục được phép: Regent 800WG" · "Thiếu thời gian cách ly" | Only on flagged logs |
| Layout | Grid '2fr 1fr' | | |
| Activity | Card "Hoạt động" + KeyValue | Mùa vụ `Niên vụ 2027` · Giai đoạn sinh trưởng (from the log, e.g. `Nở nhụy`) · Nội dung thực hiện · Ngày · Tên SVGH phát hiện/xử lý · Ghi chú | |
| Input | Card "Biện pháp xử lý" + Table | Thuốc BVTV/phân bón · Hoạt chất · Khối lượng sử dụng · Lượng dùng · Thời gian cách ly · Trong danh mục | Flagged cells show Badge danger; "Không dùng thuốc BVTV hoặc phân bón." when the log has no input |
| Photos | Card + Grid 3 Placeholder (image) | IMG_0912_01.jpg, IMG_0912_02.jpg | |
| Location | Card + Placeholder (map, 200) + KeyValue | `10.3846, 106.0592 (±6 m)` · Trong ranh giới vườn `Có` | Right column |
| History | Card + List | "Tạo trên Farm app · 09/12/2026 09:31", "Đồng bộ · 09/12/2026 09:42" | Right column |
| Modal "Trả lại nhật ký" | Modal + Form | Quick reasons ChipGroup: "Thiếu ảnh", "Sai vật tư", "Sai liều lượng", "Thuốc ngoài danh mục"; Textarea "Lý do" prefilled empty; text "Nông hộ sẽ nhận thông báo qua Zalo và Farm app." Buttons "Hủy", "Trả lại" | |

**Interactions:**
- Duyệt → log approved, toast "Đã duyệt nhật ký", go to the next waiting log, or `queue` when none is left. Duyệt on a flagged log → Modal "Duyệt nhật ký có cảnh báo?" asking for a note (A3).
- Trả lại → modal; a quick reason chip fills the Textarea; Trả lại with an empty reason → inline error "Nhập lý do để nông hộ biết cần sửa gì."; otherwise log rejected, toast "Đã trả lại, đã gửi thông báo cho Võ Văn Tâm", go to `queue`. Hủy closes.
- Prev / next → previous / next waiting log.
- Photos and map → toast "Not part of this journey".
- Breadcrumb → `queue`.

### 4.3. Supervision (`supervision`)

**Purpose:** spot households that are not logging or keep getting flagged.
**Shell:** AppShell, active nav "Duyệt nhật ký"

| Element | Component | Content / sample data | Notes |
| ------- | --------- | --------------------- | ----- |
| Page header | PageHeader | as `queue` | |
| Tabs | Tabs | Chờ duyệt (0) · Giám sát (active) | |
| Filter | Select | Vùng trồng 82-PUC-SR0001-00714, Khoảng thời gian: 30 ngày | |
| Alert | Alert warning | "1 hộ không ghi nhật ký trong 14 ngày qua." | |
| Households | Table | Hộ · Nhật ký 30 ngày · Nhật ký gần nhất · Bị trả lại · Cảnh báo · Trạng thái (Badge) | See §5 |
| Activity chart | Placeholder (chart, 160) | "Số nhật ký theo tuần, 5 hộ" | |

**Interactions:**
- Row → toast "Not part of this journey" (household log history is outside this journey).
- Button ghost "Nhắc ghi nhật ký" on Huỳnh Thị Bé's row → toast "Đã gửi nhắc nhở qua Zalo tới Huỳnh Thị Bé".
- Tab Chờ duyệt → `queue`.

### 4.4. Household journal (`journal`)

**Purpose:** review a household's approved farming journal in the form of the dossier's *Sổ nhật ký canh tác sầu riêng* and export it.
**Shell:** AppShell, active nav "Duyệt nhật ký"

| Element | Component | Content / sample data | Notes |
| ------- | --------- | --------------------- | ----- |
| Page header | PageHeader | as `queue` | |
| Tabs | Tabs | Chờ duyệt (n) · Giám sát · Sổ nhật ký (active) | |
| Household | Select | Hộ: the 5 households of the growing area, default Nguyễn Thái Phong | Changes the journal shown |
| Journal header | Card + KeyValue | Năm canh tác `2026–2027 (Niên vụ 2027)` · Tên hộ sản xuất `Nguyễn Thái Phong` · Địa chỉ `Ấp Mỹ Phú, xã Ngũ Hiệp, tỉnh Đồng Tháp` · Mã số vùng trồng `82-PUC-SR0001-00714` · Diện tích canh tác `1,2 ha` | Area is the sum of the household's plots |
| Journal | Table | Ngày · Giai đoạn sinh trưởng · Nội dung thực hiện · Tên SVGH phát hiện/xử lý · Biện pháp xử lý (thuốc BVTV/phân bón) · Tên hoạt chất · Khối lượng sử dụng · Thời gian cách ly | See §5; empty cells show "—" |
| Note | Text muted | "Chỉ gồm nhật ký đã duyệt." | |
| Export | Button ×2 | "Xuất DOCX" · "Xuất PDF" (primary) | Disabled when the household has no approved entry |
| Empty state | EmptyState (file) | "Chưa có nhật ký đã duyệt trong niên vụ." | Households other than Phong |

**Interactions:**
- Select household → re-renders the header and the table; Phong shows his 8 entries, every other household shows the empty state with both export buttons disabled (a disabled button is not a dead click, so no toast is needed).
- Xuất DOCX → toast "Đã xuất Sổ nhật ký canh tác – Nguyễn Thái Phong (DOCX)".
- Xuất PDF → toast "Đã xuất Sổ nhật ký canh tác – Nguyễn Thái Phong (PDF)" (A5).
- Tab Chờ duyệt → `queue`; tab Giám sát → `supervision`. Other nav → toast "Not part of this journey".

## 5. Sample Data

| Entity | Sample |
| ------ | ------ |
| User | Lê Văn Hùng, Cán bộ kỹ thuật |
| Log NK-0912-001 | 09/12/2026, Nguyễn Thái Phong (HO-001), Vườn 1, giai đoạn Nở nhụy, Phun thuốc BVTV, Bọ trĩ, Movento 150 OD (Spirotetramat (min 96%)), 16ml/16 lít, 2 bình (32 lít), thời gian cách ly 7 ngày, trong danh mục, 2 photos, note "Kiểm tra vườn thấy bọ trĩ trên hoa, phun toàn tán.", synced 09:42; no flag |
| Log NK-0912-002 | 09/12/2026, Võ Văn Tâm (HO-002), Vườn 1, Nở nhụy, Phun thuốc BVTV, Bọ trĩ, Regent 800WG (Fipronil 800 g/kg), 1 gói/16 lít, 3 bình (48 lít), no cách ly, not in the approved list, 1 photo, synced 10:05; flags: không có trong danh mục, thiếu thời gian cách ly |
| Log NK-0908-003 | 08/12/2026, Trần Văn Lợi (HO-003), Vườn 1, Nở nhụy, Phun phân bón lá, NPK 10-60-10, 20-35g/25 lít, 4 bình (100 lít), 2 photos, synced 08/12 17:20; no flag |
| Log NK-0907-004 | 07/12/2026, Lê Minh Trí (HO-005), Vườn 1, Nở nhụy, Thụ phấn, no input, 1 photo, note "Thụ phấn bổ sung lúc 19–21 giờ.", synced 07/12 21:30; no flag |
| Journal of Nguyễn Thái Phong (8 approved entries) | 31/05/2026 Phục hồi sau thu hoạch, Kiểm tra vườn, Xì mủ nứt thân, Actinovate 1SP (Streptomyces lydicus), 5g/8 lít, 1 ngày · 21/06/2026 Phát triển lá, Bón phân, NPK 16-16-8 + 13S, 2 kg/gốc · 27/07/2026 Phát triển lá, Kiểm tra vườn, Bọ trĩ, Spinki 25SC (Spinosad (min 85%)), 16ml/16 lít, 7 ngày · 18/08/2026 Phát triển lá, Thu gom vỏ thuốc BVTV, Gom về thùng chứa · 25/09/2026 Xử lý ra hoa, Kiểm tra vườn, Thán thư, Amistar 250SC (Azoxystrobin 250 g/L), 100ml/100 lít, 7 ngày · 18/10/2026 Mắt cua, Kiểm tra vườn, Sâu hại, Bamectin 22.2WG (Abamectin), 2-3g/16 lít, 7 ngày · 03/12/2026 Nở nhụy, Thụ phấn · 09/12/2026 Nở nhụy, Phun thuốc BVTV, Bọ trĩ, Movento 150 OD (Spirotetramat (min 96%)), 16ml/16 lít, 7 ngày |
| Journal header | Năm canh tác 2026–2027 (Niên vụ 2027) · Mã số vùng trồng 82-PUC-SR0001-00714 · Diện tích canh tác 1,2 ha (Vườn 1 0,7 ha + Vườn 2 0,5 ha) |
| Supervision | Phong 6 logs, last 09/12, 0 rejected, 0 flags, *Bình thường* · Tâm 4, 09/12, 1, 1, *Cần chú ý* · Lợi 5, 08/12, 0, 0, *Bình thường* · Bé 1, 18/11, 0, 0, *Không ghi nhật ký 21 ngày* (warning) · Trí 3, 07/12, 0, 0, *Bình thường* |

## 6. Alternate Paths and Edge Cases

| #   | Situation | Trigger in the prototype | Expected behavior |
| --- | --------- | ------------------------ | ----------------- |
| A1  | Show only flagged logs | Tick *Chỉ nhật ký có cảnh báo* on `queue` | Only NK-0912-002 is listed |
| A2  | Bulk approve with a flagged log | Tick NK-0912-002 with others, click *Duyệt đã chọn* | Danger toast, nothing approved |
| A3  | Approve a flagged log anyway | *Duyệt* on NK-0912-002 | Modal asks for a note ("Ghi chú duyệt", required); confirming approves it and keeps the flag in history |
| A4  | Reject without a reason | Empty reason in the *Trả lại* modal | Inline error, modal stays open |
| A5  | Export the journal as PDF | Click *Xuất PDF* on `journal` | Toast "Đã xuất Sổ nhật ký canh tác – Nguyễn Thái Phong (PDF)" |

## 7. Out of Scope

- The farmer correcting the log (FA-02).
- Household log history page, photo viewer, map viewer.
- Supervision reports exported for the dossier (TO-05).
- Actually generating the DOCX or PDF file; the prototype only confirms the export with a toast.

## 8. Open Questions

- May a technical officer approve a log with a non-approved pesticide (with a note), or must such a log always be rejected?
- What is the "no recent logs" threshold: a fixed 14 days, or per growth stage?
- Is bulk approval acceptable for auditors, or must each log be opened before approval?
