Journey: TO-01 Register a growing area code
Group: Growing Area Management
Story: `JOURNEYS/Growing Area Management/TO-01 Register a growing area code` → `journeys/to-01-register-a-growing-area-code.story.ts`
Version: Implemented

## 1. Overview

| Item          | Value |
| ------------- | ----- |
| Persona       | Technical officer: Lê Văn Hùng, agronomist of HTX Sầu riêng Mỹ Phú. Responsible for growing area codes and their dossiers. Works in the office on a desktop. |
| App / device  | Admin portal · desktop |
| Goal          | A growing area is recorded in the system: either an **active** area with its State-issued code, households and documents, ready for crop seasons; or an **unregistered** area (draft) whose information and dossier are being prepared for the State's approval. |
| Trigger       | The cooperative receives growing area code `82-PUC-SR0001-00714` (happy path), or starts preparing a new area for registration (A5). |
| Preconditions | CA-02 done for the households in the area (6 households, 5 with a located plot). |
| Done when     | Tab *Đang hoạt động* lists `82-PUC-SR0001-00714`; its detail shows the code, the validity period, 5 households with GPS locations and the certificate attached, status *Đang hoạt động*. |
| Source        | `_docs/journeys/2.growing-area-management.md` (TO-01); epic E3.1 (M3); growing area dossier "Hồ sơ bổ sung thông tin vùng trồng" 82-PUC-SR0001-00714 (2026): cover and area information (VI/EN), household locations, flycam photos, input storage, harvest procedure, farming logs, pest monitoring, training, plantation questionnaire 种植场调查表. |

**Two kinds of growing area.**
- **Đang hoạt động (active):** the area has a State-issued code. Its information is entered and used: crop seasons, farming logs, traceability.
- **Chưa đăng ký (unregistered):** a draft used to collect information and prepare the registration dossier. Its lifecycle: *Nháp* (collecting) → *Chờ duyệt* (dossier submitted, waiting for the State) → once the code is issued, the officer enters it and the area becomes *Đang hoạt động*. An unregistered area cannot have crop seasons.

## 2. Steps

| #   | Step | Screen | User action | System response |
| --- | ---- | ------ | ----------- | --------------- |
| 1   | Open growing areas | `areas` | Opens *Vùng trồng* (tab *Đang hoạt động* is empty, tab *Chưa đăng ký* has 1 area); clicks *Thêm vùng trồng*, chooses *Vùng trồng đã được cấp mã* | Opens the form at step *Thông tin vùng trồng* |
| 2   | Enter area information | `area-info` | Fills in code, Vietnamese and English name and address, crop and export varieties, issue date, validity, issuer, market, owner, linked packing facility and distance, input storage; clicks *Tiếp tục* | Validates the code is unique; moves to *Hộ & định vị* |
| 3   | Select households and locations | `area-plots` | Ticks the 6 located plots of 5 households, checks their GPS points on the map; clicks *Tiếp tục* | Total area 5,1 ha computed; moves to *Tài liệu* |
| 4   | Upload documents | `area-docs` | Uploads the code certificate, 2 flycam photos and the input storage photo; clicks *Lưu vùng trồng* | Creates the active growing area; opens its detail |
| 5   | Check the growing area | `area-detail` | Reviews the summary, households and documents | Status *Đang hoạt động*, valid to 15/03/2029 |

## 3. Flow

```mermaid
flowchart LR
    L["areas"] -->|Thêm vùng trồng| K{"Kind?"}
    K -->|"Đã được cấp mã"| I["area-info"]
    K -->|"Chưa đăng ký"| IU["area-info<br/>no code fields"]
    I -->|Tiếp tục| D1{"Code unique?"}
    D1 -->|no| I
    D1 -->|yes| P["area-plots"]
    IU -->|Tiếp tục| P
    P -->|Tiếp tục| D2{"At least 1 located plot?"}
    D2 -->|no| P
    D2 -->|yes| DOC["area-docs"]
    DOC -->|"Lưu vùng trồng (needs certificate)"| DET["area-detail<br/>Đang hoạt động"]
    DOC -->|"Lưu nháp (unregistered)"| DN["area-detail<br/>Nháp"]
    DN -->|"Đánh dấu đã nộp hồ sơ"| DW["area-detail<br/>Chờ duyệt"]
    DW -->|"Nhập mã được cấp"| DET
    DET -->|Breadcrumb| L
```

## 4. Screens

### 4.1. Growing areas (`areas`)

**Purpose:** see the cooperative's growing areas, active and unregistered, and add a new one.
**Shell:** AppShell, active nav "Vùng trồng"

| Element | Component | Content / sample data | Notes |
| ------- | --------- | --------------------- | ----- |
| Page header | PageHeader | "Vùng trồng", "Vùng trồng đã được cấp mã và vùng trồng đang chuẩn bị hồ sơ đăng ký", action Button primary "Thêm vùng trồng" | |
| Tabs | Tabs | Đang hoạt động (n) · Chưa đăng ký (n) | |
| Active areas | Table | Mã số vùng trồng · Tên vùng trồng · Cây trồng · Diện tích (ha) · Số hộ · Hiệu lực đến · Trạng thái (Badge success) | Empty before step 4: EmptyState "Chưa có vùng trồng đang hoạt động" |
| Unregistered areas | Table | Tên vùng trồng · Cây trồng · Diện tích (ha) · Số hộ · Hồ sơ (x/8) · Ngày nộp · Trạng thái (Badge *Nháp* neutral / *Chờ duyệt* warning) | Row `VÙNG TRỒNG SẦU RIÊNG MỸ PHÚ 02`, Sầu riêng, 2,4, 3, 8/8, 28/10/2026, *Chờ duyệt* |
| Modal "Thêm vùng trồng" | Modal + List | "Vùng trồng đã được cấp mã" · "Nhập mã số và giấy chứng nhận do Nhà nước cấp."; "Vùng trồng chưa đăng ký" · "Thu thập thông tin và chuẩn bị hồ sơ để đăng ký mã số." | Each item clickable |

**Interactions:**
- Thêm vùng trồng → modal; first item → `area-info` (registered); second → `area-info` (unregistered).
- Tabs switch the table. Rows → `area-detail`.
- Other nav → toast "Not part of this journey".

### 4.2. Area information (`area-info`)

**Purpose:** record the area as it appears on the dossier cover and the code certificate.
**Shell:** AppShell, active nav "Vùng trồng"

| Element | Component | Content / sample data | Notes |
| ------- | --------- | --------------------- | ----- |
| Page header | PageHeader | "Thêm vùng trồng đã được cấp mã" or "Thêm vùng trồng chưa đăng ký", breadcrumb Vùng trồng / Thêm | |
| Steps | Stepper | Thông tin vùng trồng · Hộ & định vị · Tài liệu | Step 1 current |
| Info (unregistered) | Alert info | "Mã số vùng trồng sẽ được nhập khi Nhà nước cấp mã." | Unregistered only |
| Card "Mã số vùng trồng" | Card: Input + Grid 3 | Mã số vùng trồng `82-PUC-SR0001-00714` · Ngày cấp `15/03/2026` · Hiệu lực đến `15/03/2029` · Cơ quan cấp (Select) `Chi cục Trồng trọt và BVTV tỉnh Đồng Tháp` | Registered only; code required and unique. Hint: type `82-PUC-SR0001-00001` to see the duplicate error |
| Card "Thông tin vùng trồng" | Grid 2 of Input | Tên vùng trồng `VÙNG TRỒNG SẦU RIÊNG MỸ PHÚ 01` · Name of orchard `MY PHU 01 DURIAN'S ORCHARD` · Địa chỉ `Ấp Mỹ Phú, xã Ngũ Hiệp, tỉnh Đồng Tháp` · Orchard address `My Phu Hamlet, Ngu Hiep Commune, Dong Thap Province` · Cây trồng `Sầu riêng` · Giống xuất khẩu `RI 6, DONA` · Thị trường (Select) `Xuất khẩu Trung Quốc` · Chủ vùng trồng / đại diện (Select of household heads) `Nguyễn Thái Phong` | Names required (dossiers are bilingual) |
| Card "Cơ sở liên kết" | Grid 3 | Cơ sở đóng gói (Select) `Cơ sở đóng gói Hưng Thịnh – VN-DTPH-0215` · Khoảng cách tới cơ sở đóng gói (km) `12` · Kho chứa vật tư `Kho vật tư HTX, ấp Mỹ Phú` | From the plantation questionnaire |
| Actions | Button ×2 | "Hủy", "Tiếp tục" (primary) | |

**Interactions:**
- Tiếp tục → `area-plots`; duplicate code → inline error "Mã vùng trồng đã tồn tại trong HTX."; Hiệu lực đến before Ngày cấp → inline error.
- Hủy → `areas`.

### 4.3. Households and locations (`area-plots`)

**Purpose:** link the participating households and their plots, located by GPS as in the dossier's household list.
**Shell:** AppShell, active nav "Vùng trồng"

| Element | Component | Content / sample data | Notes |
| ------- | --------- | --------------------- | ----- |
| Steps | Stepper | Step 2 current | |
| Layout | Grid '3fr 2fr' | Left table, right map | |
| Filter | SearchInput | "Tìm hộ hoặc thửa" | Filters on submit |
| Plots | Table with checkbox column | ☐ · STT · Họ và tên · Thửa · Giống · Diện tích (ha) · Định vị tọa độ | See §5; Đặng Văn Út shows Badge warning "Chưa định vị" + "Cần định vị ở Hộ trồng trọt", checkbox disabled |
| Select all | Checkbox | "Chọn tất cả thửa đã định vị" | |
| Map | Placeholder (map, 360) | "Định vị vùng trồng: 6 thửa đã chọn" | Count updates |
| Totals | Stat ×2 | Tổng diện tích `5,1 ha` · Số hộ `5` | |
| Actions | Button ×3 | "Quay lại", "Hủy", "Tiếp tục" (primary) | |

**Interactions:**
- Row or checkbox → ticks the plot; totals update. Unlocated row → toast "Thửa chưa có vị trí, không thể đưa vào vùng trồng".
- Tiếp tục with no plot → Alert danger "Chọn ít nhất một thửa đã định vị."; otherwise → `area-docs`.
- Quay lại → `area-info`. Hủy → `areas`.

### 4.4. Documents (`area-docs`)

**Purpose:** attach the documents the area needs.
**Shell:** AppShell, active nav "Vùng trồng"

| Element | Component | Content / sample data | Notes |
| ------- | --------- | --------------------- | ----- |
| Steps | Stepper | Step 3 current | |
| Certificate | Card "Giấy chứng nhận mã số vùng trồng" + Button "Tải lên" | After upload: "GCN-82-PUC-SR0001-00714.pdf · 1,2 MB" | Registered only, required |
| Application | Card "Đơn đề nghị cấp mã số vùng trồng" + Button "Tải lên" | After upload: "Don-de-nghi-cap-ma-so.pdf" | Unregistered only, optional |
| Flycam photos | Card "Ảnh flycam vùng trồng" + Button "Thêm ảnh" | "flycam-01.jpg", "flycam-02.jpg" | Optional |
| Storage | Card "Kho chứa vật tư" + Button "Thêm ảnh" | "kho-vat-tu.jpg" | Optional |
| Actions | Button ×2 | Registered: "Quay lại", "Lưu vùng trồng" (primary); unregistered: "Quay lại", "Lưu nháp" (primary) | |

**Interactions:**
- Tải lên / Thêm ảnh → file listed, toast "Đã tải lên".
- Lưu vùng trồng without the certificate → Alert danger "Cần giấy chứng nhận để kích hoạt mã."; with it → `area-detail`, *Đang hoạt động*, toast "Đã thêm vùng trồng 82-PUC-SR0001-00714".
- Lưu nháp (unregistered) → `area-detail`, *Nháp*, toast "Đã lưu vùng trồng chưa đăng ký".
- Quay lại → `area-plots`.

### 4.5. Growing area detail (`area-detail`)

**Purpose:** check an area; for an unregistered one, follow its dossier until the code is issued.
**Shell:** AppShell, active nav "Vùng trồng"

| Element | Component | Content / sample data | Notes |
| ------- | --------- | --------------------- | ----- |
| Page header | PageHeader | Tên vùng trồng, subtitle the code (or "Chưa có mã số"), breadcrumb Vùng trồng / name, Badge status, Button "Sửa" | Status *Đang hoạt động* success, *Nháp* neutral, *Chờ duyệt* warning |
| Unregistered info | Alert info | "Vùng trồng chưa đăng ký: dùng để thu thập thông tin và chuẩn bị hồ sơ. Chưa thể lập mùa vụ." | Nháp / Chờ duyệt only |
| Dossier | Card "Hồ sơ đăng ký (x/8)" + List | The 8 dossier sections (§5) with ✓ or "Còn thiếu"; action Button "Đánh dấu đã nộp hồ sơ" (Nháp) or "Nhập mã được cấp" (Chờ duyệt) + text "Đã nộp 28/10/2026 tại Chi cục Trồng trọt và BVTV tỉnh Đồng Tháp" | Nháp / Chờ duyệt only |
| Stats | Stat ×4 | Diện tích · Số hộ · Số thửa · Hiệu lực đến (or "Chưa cấp mã") | |
| Tabs | Tabs | Tổng quan · Hộ & định vị · Tài liệu · Mùa vụ | |
| Tab Tổng quan | Grid 2: KeyValue + Placeholder map | Name of orchard, Địa chỉ VI/EN, Cây trồng, Giống xuất khẩu, Thị trường, Chủ vùng trồng, Cơ sở đóng gói, Khoảng cách, Kho chứa vật tư; Ngày cấp, Hiệu lực đến, Cơ quan cấp when active | |
| Tab Hộ & định vị | Table | STT · Họ và tên · Thửa · Diện tích · Định vị tọa độ | |
| Tab Tài liệu | List | Uploaded files | |
| Tab Mùa vụ | EmptyState | Active: "Chưa có mùa vụ", action "Lập mùa vụ"; unregistered: "Chỉ vùng trồng đang hoạt động mới lập được mùa vụ." | |
| Modal "Đánh dấu đã nộp hồ sơ" | Modal + Form | Ngày nộp `09/12/2026` · Nơi nộp (Select issuers) | Buttons "Hủy", "Xác nhận" |
| Modal "Nhập mã được cấp" | Modal + Form | Mã số vùng trồng `82-PUC-SR0001-00802` · Ngày cấp `05/12/2026` · Hiệu lực đến `05/12/2029` · Cơ quan cấp (Select) · Checkbox "Đính kèm giấy chứng nhận GCN-82-PUC-SR0001-00802.pdf" (checked) | Buttons "Hủy", "Kích hoạt vùng trồng"; certificate required |

**Interactions:**
- Đánh dấu đã nộp hồ sơ → modal; Xác nhận → *Chờ duyệt*, toast "Đã ghi nhận nộp hồ sơ".
- Nhập mã được cấp → modal; Kích hoạt vùng trồng → *Đang hoạt động*, the area moves to tab *Đang hoạt động*, toast "Vùng trồng đã được kích hoạt"; unticked certificate → toast danger "Cần giấy chứng nhận để kích hoạt mã."
- Tabs switch content. Lập mùa vụ, Sửa, document items → toast "Not part of this journey".
- Breadcrumb Vùng trồng → `areas`.

## 5. Sample Data

| Entity | Sample |
| ------ | ------ |
| User | Lê Văn Hùng, Cán bộ kỹ thuật |
| Active area | `82-PUC-SR0001-00714`; `VÙNG TRỒNG SẦU RIÊNG MỸ PHÚ 01` / `MY PHU 01 DURIAN'S ORCHARD`; Ấp Mỹ Phú, xã Ngũ Hiệp, tỉnh Đồng Tháp / My Phu Hamlet, Ngu Hiep Commune, Dong Thap Province; Sầu riêng, export varieties RI 6, DONA; issued 15/03/2026, valid to 15/03/2029, Chi cục Trồng trọt và BVTV tỉnh Đồng Tháp; market Xuất khẩu Trung Quốc; owner Nguyễn Thái Phong; packing facility Cơ sở đóng gói Hưng Thịnh – VN-DTPH-0215, 12 km; storage Kho vật tư HTX, ấp Mỹ Phú |
| Plots | HO-001 Nguyễn Thái Phong: Vườn 1 Ri 6 0,7 ha (10.3846, 106.0592), Vườn 2 Ri 6 0,5 ha (10.3851, 106.0601) · HO-002 Võ Văn Tâm: Ri 6 0,8 ha (10.3838, 106.0577) · HO-003 Trần Văn Lợi: Dona 1,5 ha (10.3862, 106.0615) · HO-004 Huỳnh Thị Bé: Ri 6 0,6 ha (10.3829, 106.0569) · HO-005 Lê Minh Trí: Dona 1,0 ha (10.3870, 106.0588) · HO-006 Đặng Văn Út: Ri 6 0,9 ha, not located |
| Documents | `GCN-82-PUC-SR0001-00714.pdf` (1,2 MB), `flycam-01.jpg`, `flycam-02.jpg`, `kho-vat-tu.jpg` |
| Unregistered area (existing) | `VÙNG TRỒNG SẦU RIÊNG MỸ PHÚ 02` / `MY PHU 02 DURIAN'S ORCHARD`, 3 households (Phan Văn Hiếu, Ngô Thị Lan, Trương Văn Bảy), 2,4 ha, dossier 8/8, submitted 28/10/2026, *Chờ duyệt*; code issued later: `82-PUC-SR0001-00802`, 05/12/2026 → 05/12/2029 |
| Unregistered area (new, A5) | `VÙNG TRỒNG SẦU RIÊNG MỸ PHÚ 03` / `MY PHU 03 DURIAN'S ORCHARD`, same address, plots ticked as in step 3 |
| Dossier sections | 1 Thông tin vùng trồng và định vị các hộ · 2 Ảnh flycam vùng trồng · 3 Kho chứa vật tư và danh sách ra vào kho · 4 Quy trình thu hoạch · 5 Sổ nhật ký canh tác của từng hộ · 6 Bẫy giám sát và sổ ghi chép sinh vật gây hại · 7 Đào tạo kiểm soát sâu bệnh · 8 Phiếu điều tra vùng trồng (种植场调查表) |

## 6. Alternate Paths and Edge Cases

| #   | Situation | Trigger in the prototype | Expected behavior |
| --- | --------- | ------------------------ | ----------------- |
| A1  | Duplicate code | Type `82-PUC-SR0001-00001` on `area-info` | Inline error, stays on `area-info` |
| A2  | Plot without location | Click Đặng Văn Út's row on `area-plots` | Not ticked; toast explains why |
| A3  | No plot selected | Untick all, click *Tiếp tục* | Alert, stays on `area-plots` |
| A4  | No certificate | *Lưu vùng trồng* without uploading the certificate | Alert, stays on `area-docs` |
| A5  | Prepare an unregistered area | *Thêm vùng trồng* → *Vùng trồng chưa đăng ký* → *Tiếp tục* ×2 → *Lưu nháp* → *Đánh dấu đã nộp hồ sơ* → *Xác nhận* | Area saved as *Nháp* in tab *Chưa đăng ký* with its dossier checklist; then *Chờ duyệt* |
| A6  | Code issued for a pending area | Tab *Chưa đăng ký* → row *MỸ PHÚ 02* → *Nhập mã được cấp* → *Kích hoạt vùng trồng* | Status *Đang hoạt động*; the area is listed in tab *Đang hoạt động* with code `82-PUC-SR0001-00802` |

## 7. Out of Scope

- Producing the dossier document itself and the sections' content (farming logs, pest monitoring, training): TO-03, TO-04, TO-05.
- Editing or retiring a growing area; moving a plot between areas; renewal.
- Real map display.

## 8. Open Questions

- Can one plot belong to more than one growing area (e.g. an active area and an unregistered extension)?
- Does a growing area code have a fixed validity period, or does it stay valid until revoked after audits?
- Is the packing facility a master data list kept by the cooperative, or free text with its code?
- Should the system track the State's review of an unregistered area (inspection visit, requested changes) or only *Chờ duyệt* → code issued?
