Journey: TO-04 Monitor pests in a growing area
Group: Growing Area Management
Story: `JOURNEYS/Growing Area Management/TO-04 Monitor pests in a growing area` → `journeys/to-04-monitor-pests-in-a-growing-area.story.ts`
Version: Implemented

## 1. Overview

| Item          | Value |
| ------------- | ----- |
| Persona       | Technical officer: Lê Văn Hùng, agronomist of HTX Sầu riêng Mỹ Phú. Runs the pest monitoring the growing area code requires: traps, survey rounds every two weeks, IPM training. Works on a desktop, enters field sheets after each round. |
| App / device  | Admin portal · desktop |
| Goal          | Pest monitoring for the growing area is recorded as the code requires: traps placed, the survey round done for every trap and survey point, findings treated and households notified, staff and farmers trained. |
| Trigger       | A survey round is due (every 2 weeks; next round 23/12/2026), a trap is added, or a training session took place. |
| Preconditions | TO-01 done (active area `82-PUC-SR0001-00714` with 5 households). |
| Done when     | The round of 23/12/2026 has a result for every trap and every survey point (10/10 and 10/10), the finding is recorded with its treatment and the households notified, and the training session of 22/12/2026 is listed with its photos. |
| Source        | `_docs/journeys/2.growing-area-management.md` (TO-04, no epic yet); growing area dossier 82-PUC-SR0001-00714 (2026): "Danh sách bẫy ruồi đục trái" (TT · Tên bẫy · Vị trí · Tọa độ GPS · Ghi chú), "Sổ ghi chép hồ sơ sinh vật gây hại" (fruit flies: Ngày điều tra · Tên bẫy · Số ruồi · SVGH khác · Người điều tra; mealybugs: Ngày điều tra · Vị trí GPS · Số rệp · Mật độ · Người điều tra), monitoring method (2 weeks), plantation questionnaire (6 traps/ha fruit flies, 5/ha mealybugs), pest control training. |

## 2. Steps

| #   | Step | Screen | User action | System response |
| --- | ---- | ------ | ----------- | --------------- |
| 1   | Open pest monitoring | `monitoring` | Opens *Giám sát sâu bệnh*; the area `82-PUC-SR0001-00714` is selected; reads that the round of 23/12/2026 is due; tab *Bẫy & điểm điều tra* lists 9 traps | Shows traps, rounds and training for the area |
| 2   | Add a trap | `trap-new` | Clicks *Thêm bẫy*; picks household Lê Minh Trí and type *Bẫy dẫn dụ*; the name `Lê Minh Trí - 02 - BDD` is generated; checks GPS and date; clicks *Lưu bẫy* | Trap added (10 traps, 10 survey points); back to the list |
| 3   | Enter the survey round | `round-new` | Clicks *Nhập đợt điều tra*; date 23/12/2026, investigator; for each trap enters fruit flies caught and other pests; for each survey point enters mealybugs and density; clicks *Lưu đợt điều tra* | Saves the round; opens its detail |
| 4   | Record the finding | `round-detail` | Reads the alert *Vượt ngưỡng*: `Trần Văn Lợi - 02 - BD` caught 7 fruit flies (threshold 5); clicks *Ghi nhận xử lý*, enters the treatment, ticks the households to notify; clicks *Lưu và thông báo* | Finding recorded; Zalo notification sent to the households; toast |
| 5   | Check the round | `round-detail` | Checks completeness | Badge "Đủ kết quả 10/10 bẫy · 10/10 điểm"; the round appears in tab *Đợt điều tra* |
| 6   | Record training | `training-new` | From tab *Đào tạo* clicks *Thêm buổi đào tạo*; date 22/12/2026, topics, trainer, attendees, adds 2 photos; clicks *Lưu buổi đào tạo* | Session listed in tab *Đào tạo* with its photos |

## 3. Flow

```mermaid
flowchart LR
    M["monitoring"] -->|Thêm bẫy| T["trap-new"]
    T -->|Lưu bẫy| M
    M -->|Nhập đợt điều tra| R["round-new"]
    R -->|Lưu đợt điều tra| D1{"Every trap and point<br/>has a result?"}
    D1 -->|no| R
    D1 -->|yes| RD["round-detail"]
    RD --> D2{"Over threshold?"}
    D2 -->|"yes: Ghi nhận xử lý"| RD
    D2 -->|no| RD
    RD -->|Breadcrumb| M
    M -->|"Tab Đào tạo → Thêm buổi đào tạo"| TR["training-new"]
    TR -->|Lưu buổi đào tạo| M
    M -->|Xuất sổ ghi chép| M
```

## 4. Screens

### 4.1. Pest monitoring (`monitoring`)

**Purpose:** see the area's monitoring set-up and what is due.
**Shell:** AppShell, active nav "Giám sát sâu bệnh"

| Element | Component | Content / sample data | Notes |
| ------- | --------- | --------------------- | ----- |
| Page header | PageHeader | "Giám sát sâu bệnh", "Bẫy, đợt điều tra và đào tạo theo yêu cầu mã số vùng trồng", actions Select Vùng trồng `82-PUC-SR0001-00714 – VÙNG TRỒNG SẦU RIÊNG MỸ PHÚ 01`, Button "Xuất sổ ghi chép" (download), Button primary "Nhập đợt điều tra" | |
| Due alert | Alert warning | "Đến hạn đợt điều tra ngày 23/12/2026 (2 tuần/lần). Đợt gần nhất: 09/12/2026." | Hidden once the round is saved |
| Stats | Stat ×4 | Bẫy ruồi đục quả `9` · Điểm điều tra rệp sáp `9` · Đợt điều tra năm 2026 `2` · Buổi đào tạo `1` | From state |
| Monitored pests | Card + KeyValue ×2 | Ruồi đục quả (*Bactrocera correcta*): bẫy dẫn dụ và bẫy dính màu vàng, đếm ruồi, thay mồi sau mỗi lần ghi; yêu cầu 6 bẫy/ha. Rệp sáp (5 loài): điều tra 5 điểm ngẫu nhiên, ghi số rệp trung bình; yêu cầu 5 bẫy/ha | From the dossier |
| Tabs | Tabs | Bẫy & điểm điều tra (n) · Đợt điều tra (n) · Đào tạo (n) | |
| Tab Bẫy | Table + Button "Thêm bẫy" | TT · Tên bẫy · Hộ · Loại bẫy · Vị trí · Tọa độ GPS · Ngày đặt | 9 traps of §5 |
| Tab Đợt điều tra | Table | Ngày điều tra · Người điều tra · Ruồi đục quả (tổng) · Rệp sáp (tổng) · Kết quả (Badge "Đủ 9/9") · Phát hiện | 25/11/2026 and 09/12/2026; 23/12/2026 after step 3 |
| Tab Đào tạo | Table + Button "Thêm buổi đào tạo" | Ngày · Chủ đề · Giảng viên · Số người tham dự · Ảnh | 15/08/2026 "Nhận diện sâu bệnh chính; IPM", Lê Văn Hùng, 12, 2 ảnh |

**Interactions:**
- Thêm bẫy → `trap-new`. Nhập đợt điều tra → `round-new`. Thêm buổi đào tạo → `training-new`.
- Round row → `round-detail` of that round. Trap and training rows → toast "Not part of this journey".
- Xuất sổ ghi chép → toast "Đã xuất Sổ ghi chép sinh vật gây hại 2026 (DOCX)".
- Area select, other nav → toast "Not part of this journey".

### 4.2. New trap (`trap-new`)

**Purpose:** place a trap, named the way the dossier names traps.
**Shell:** AppShell, active nav "Giám sát sâu bệnh"

| Element | Component | Content / sample data | Notes |
| ------- | --------- | --------------------- | ----- |
| Page header | PageHeader | "Thêm bẫy", breadcrumb Giám sát sâu bệnh / Thêm bẫy | |
| Household | Select | 5 households of the area; default `Lê Minh Trí` | Re-renders the name preview |
| Type | Select | Bẫy dính (BD) · Bẫy dẫn dụ (BDD); default `Bẫy dẫn dụ` | Re-renders the name preview |
| Name preview | KeyValue | Tên bẫy `Lê Minh Trí - 02 - BDD` | "<chủ hộ> - <số thứ tự> - <BD/BDD>", number = household's next |
| Location | Input | `Ấp Mỹ Phú, xã Ngũ Hiệp, tỉnh Đồng Tháp` | |
| GPS | Input | `10.38712, 106.05891` | Required |
| Placed on | Input | `23/12/2026` | |
| Map | Placeholder (map, 220) | "Vị trí bẫy" | |
| Actions | Button ×2 | "Hủy", "Lưu bẫy" (primary) | |

**Interactions:**
- Changing household or type → name preview updates (typed values kept).
- Lưu bẫy → trap added with a matching survey point, go to `monitoring` tab Bẫy, toast "Đã thêm bẫy Lê Minh Trí - 02 - BDD"; empty GPS → inline error "Nhập tọa độ GPS của bẫy."
- Hủy → `monitoring`.

### 4.3. New survey round (`round-new`)

**Purpose:** enter the field sheets of one round, for every trap and survey point.
**Shell:** AppShell, active nav "Giám sát sâu bệnh"

| Element | Component | Content / sample data | Notes |
| ------- | --------- | --------------------- | ----- |
| Page header | PageHeader | "Đợt điều tra 23/12/2026", breadcrumb Giám sát sâu bệnh / Nhập đợt điều tra | |
| Round info | Grid 2 | Ngày điều tra `23/12/2026` · Người điều tra (Select) `Lê Văn Hùng` | |
| Card "Ruồi đục quả – bẫy" | Table with inputs | Tên bẫy · Số ruồi đục quả thu được (number input) · Sinh vật gây hại khác (input, default "Không") · Ghi chú | One row per trap (10); defaults 0 except `Trần Văn Lợi - 02 - BD` = 7 and `Võ Văn Tâm - 01 - BD` = 1 |
| Card "Rệp sáp – điểm điều tra" | Table with inputs | Điểm · Vị trí điều tra (GPS) · Số rệp bắt được (number input) · Mật độ (Select: Không có, Nhẹ, Trung bình, Nặng) | One row per survey point (10); defaults 0 / Không có |
| Hint | Text muted | "Thay mồi trong bẫy sau mỗi lần ghi kết quả." | From the dossier method |
| Actions | Button ×2 | "Hủy", "Lưu đợt điều tra" (primary) | |

**Interactions:**
- Lưu đợt điều tra reads every input on submit. An empty count → Alert danger "Còn 1 bẫy chưa nhập kết quả." and the row's input shows an error; stays (A1).
- Otherwise → `round-detail`, toast "Đã lưu đợt điều tra 23/12/2026".
- Hủy → `monitoring`.

### 4.4. Survey round detail (`round-detail`)

**Purpose:** check the round's results and act on findings.
**Shell:** AppShell, active nav "Giám sát sâu bệnh"

| Element | Component | Content / sample data | Notes |
| ------- | --------- | --------------------- | ----- |
| Page header | PageHeader | "Đợt điều tra 23/12/2026", subtitle "Người điều tra: Lê Văn Hùng", breadcrumb Giám sát sâu bệnh / 23/12/2026, Badge success "Đủ kết quả 10/10 bẫy · 10/10 điểm" | |
| Threshold alert | Alert danger + Button "Ghi nhận xử lý" | "Vượt ngưỡng: Trần Văn Lợi - 02 - BD bắt được 7 ruồi đục quả (ngưỡng 5 con/bẫy/đợt)." | Only when a trap ≥ threshold or a point has density Trung bình/Nặng, and no finding recorded yet |
| Finding | Card "Phát hiện và xử lý" + KeyValue | Đối tượng `Ruồi đục quả`, Vị trí `Trần Văn Lợi - 02 - BD`, Biện pháp `…`, Đã thông báo `Trần Văn Lợi, Lê Minh Trí (Zalo)` | After step 4 |
| Stats | Stat ×3 | Tổng ruồi đục quả `8` · Tổng rệp sáp `0` · Bẫy vượt ngưỡng `1` | |
| Fruit fly results | Table | Tên bẫy · Số ruồi · SVGH khác · Badge danger "Vượt ngưỡng" on the row | |
| Mealybug results | Table | Điểm · Vị trí GPS · Số rệp · Mật độ | |
| Modal "Ghi nhận xử lý" | Modal + Form | Đối tượng (read only) · Biện pháp xử lý (Textarea) `Thay mồi và tăng thêm 1 bẫy dẫn dụ quanh vườn; thu gom trái rụng, tiêu hủy; kiểm tra lại sau 7 ngày.` · Thông báo cho hộ (Checkbox per household, default Trần Văn Lợi and Lê Minh Trí ticked) · Kênh (Select Zalo, SMS) | Buttons "Hủy", "Lưu và thông báo" |

**Interactions:**
- Ghi nhận xử lý → modal; Lưu và thông báo with an empty treatment → inline error "Nhập biện pháp xử lý."; otherwise the finding card replaces the alert, toast "Đã thông báo 2 hộ qua Zalo".
- Breadcrumb → `monitoring` (tab Đợt điều tra).

### 4.5. New training session (`training-new`)

**Purpose:** record an IPM training, with the photos the dossier needs.
**Shell:** AppShell, active nav "Giám sát sâu bệnh"

| Element | Component | Content / sample data | Notes |
| ------- | --------- | --------------------- | ----- |
| Page header | PageHeader | "Thêm buổi đào tạo", breadcrumb Giám sát sâu bệnh / Đào tạo | |
| Info | Grid 2 | Ngày `22/12/2026` · Giảng viên `Lê Văn Hùng` | |
| Topics | Checkbox ×4 | Nhận diện sâu bệnh chính · Quản lý dịch hại tổng hợp (IPM) · Ghi chép nhật ký canh tác · Kỹ thuật kiểm tra vườn; first 3 ticked | From the dossier "Đào tạo kiểm soát sâu bệnh" |
| Attendees | Checkbox per household head | 5 heads, 4 ticked (all but Huỳnh Thị Bé) + Input "Người tham dự khác" `Cán bộ kỹ thuật HTX: 2` | |
| Photos | Grid of Placeholder + Button "Thêm ảnh" | After 2 taps: "dao-tao-01.jpg", "dao-tao-02.jpg" | Required for the dossier |
| Actions | Button ×2 | "Hủy", "Lưu buổi đào tạo" (primary) | |

**Interactions:**
- Thêm ảnh → adds a photo (typed values kept).
- Lưu buổi đào tạo without photos → Alert danger "Thêm ít nhất 1 ảnh buổi đào tạo cho hồ sơ vùng trồng." (A3); without a topic → Alert "Chọn ít nhất 1 chủ đề."
- Otherwise → `monitoring` tab Đào tạo, toast "Đã lưu buổi đào tạo 22/12/2026".
- Hủy → `monitoring`.

## 5. Sample Data

| Entity | Sample |
| ------ | ------ |
| User | Lê Văn Hùng, Cán bộ kỹ thuật |
| Area | `82-PUC-SR0001-00714` VÙNG TRỒNG SẦU RIÊNG MỸ PHÚ 01, 5 households, 5,1 ha |
| Traps | Nguyễn Thái Phong - 01 - BD, - 02 - BD, - 03 - BDD · Võ Văn Tâm - 01 - BD, - 02 - BDD · Trần Văn Lợi - 01 - BD, - 02 - BD · Huỳnh Thị Bé - 01 - BD · Lê Minh Trí - 01 - BD; all at Ấp Mỹ Phú, xã Ngũ Hiệp, tỉnh Đồng Tháp, placed 20–21/03/2026, GPS near 10.384, 106.059 |
| New trap | Lê Minh Trí - 02 - BDD, Bẫy dẫn dụ, 10.38712, 106.05891, 23/12/2026 |
| Survey points | DT-01 … DT-10, one per trap at the same GPS (as in the dossier) |
| Past rounds | 25/11/2026: 0 ruồi, 0 rệp, đủ 9/9 · 09/12/2026: 2 ruồi, 0 rệp, đủ 9/9 |
| New round | 23/12/2026, Lê Văn Hùng; Trần Văn Lợi - 02 - BD = 7, Võ Văn Tâm - 01 - BD = 1, others 0; all points 0, Không có |
| Threshold | 5 fruit flies per trap per round; mealybug density Trung bình or Nặng (assumption, see §8) |
| Finding | Ruồi đục quả at Trần Văn Lợi - 02 - BD; treatment "Thay mồi và tăng thêm 1 bẫy dẫn dụ quanh vườn; thu gom trái rụng, tiêu hủy; kiểm tra lại sau 7 ngày."; notified Trần Văn Lợi, Lê Minh Trí by Zalo |
| Past training | 15/08/2026, Nhận diện sâu bệnh chính; IPM, Lê Văn Hùng, 12 người, 2 ảnh |
| New training | 22/12/2026, topics 1–3, Lê Văn Hùng, 4 household heads + 2 staff, photos dao-tao-01.jpg, dao-tao-02.jpg |

## 6. Alternate Paths and Edge Cases

| #   | Situation | Trigger in the prototype | Expected behavior |
| --- | --------- | ------------------------ | ----------------- |
| A1  | Missing result | Clear one count on `round-new`, *Lưu đợt điều tra* | Alert "Còn 1 bẫy chưa nhập kết quả.", row error, not saved |
| A2  | No exceedance | Set `Trần Văn Lợi - 02 - BD` to 3, save | No threshold alert; detail shows "Không phát hiện vượt ngưỡng" |
| A3  | Training without photos | *Lưu buổi đào tạo* before *Thêm ảnh* | Alert, not saved |
| A4  | Trap without GPS | Clear GPS on `trap-new`, *Lưu bẫy* | Inline error, not saved |
| A5  | Export the pest record book | *Xuất sổ ghi chép* on `monitoring` | Toast "Đã xuất Sổ ghi chép sinh vật gây hại 2026 (DOCX)" |

## 7. Out of Scope

- Farmers entering trap counts in the Farm app (see §8).
- Producing the full yearly dossier (TO-05); the export here is only the pest record book.
- Pesticide applications themselves (they are farming logs, FA-01).

## 8. Open Questions

- In the real dossier the orchard owner is the investigator. Should farmers record trap counts and mealybug surveys in the Farm app, with the technical officer only reviewing?
- What are the action thresholds (fruit flies per trap per round, mealybug density)? The wireframe assumes ≥ 5 flies/trap and density Trung bình.
- The questionnaire states 6 traps/ha for fruit flies and 5/ha for mealybugs. Should the system check trap density per area and warn when it is below?
- Are survey points fixed (same GPS as traps, as in the dossier) or 5 random points chosen per round?
