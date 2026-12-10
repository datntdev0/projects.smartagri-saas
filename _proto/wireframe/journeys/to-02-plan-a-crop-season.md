Journey: TO-02 Plan a crop season
Group: Crop Season and Farming Log
Story: `JOURNEYS/Crop Season and Farming Log/TO-02 Plan a crop season` → `journeys/to-02-plan-a-crop-season.story.ts`
Version: Implemented

## 1. Overview

| Item          | Value |
| ------------- | ----- |
| Persona       | Technical officer: Lê Văn Hùng, agronomist of HTX Sầu riêng Mỹ Phú. Plans the seasons and the farming procedure. Works in the office on a desktop. |
| App / device  | Admin portal · desktop |
| Goal          | A crop season with growth stages exists for the growing area, so farmers can log activities against it. |
| Trigger       | The new season starts after the 2026 harvest: niên vụ 2027 begins 15/05/2026. |
| Preconditions | TO-01 done (growing area `82-PUC-SR0001-00714` active with 5 households). |
| Done when     | The season detail shows status *Đang diễn ra*, 7 growth stages with dates, the current stage highlighted, and "Hiển thị trên Farm app cho 5 hộ". |
| Source        | `_docs/journeys/3.crop-season-and-farming-log.md` (TO-02); epic E3.3 (M3); growing area dossier 82-PUC-SR0001-00714, Sổ nhật ký canh tác 2026 (7 growth stages). |

## 2. Steps

| #   | Step | Screen | User action | System response |
| --- | ---- | ------ | ----------- | --------------- |
| 1   | Open crop seasons | `seasons` | Opens *Mùa vụ*; clicks *Lập mùa vụ* | Opens the New season form |
| 2   | Create the season | `season-new` | Picks the growing area, crop, crop year, start and expected harvest dates, and the farming procedure; clicks *Tiếp tục* | Proposes the growth stages from the procedure |
| 3   | Define growth stages | `season-stages` | Extends the end date of *Xử lý ra hoa* to 30/09/2026 and moves the start of *Mắt cua* to 01/10/2026; clicks *Lưu nháp* | Saves the season as *Nháp*; opens its detail |
| 4   | Start the season | `season-detail` | Clicks *Bắt đầu mùa vụ*, confirms | Status *Đang diễn ra*; the season is published to the 5 households' Farm app |

## 3. Flow

```mermaid
flowchart LR
    L["seasons"] -->|Lập mùa vụ| N["season-new"]
    N -->|Hủy| L
    N -->|Tiếp tục| D1{"Active season already<br/>in this area?"}
    D1 -->|yes| N
    D1 -->|no| S["season-stages"]
    S -->|Lưu nháp| D2{"Stage dates valid?"}
    D2 -->|no| S
    D2 -->|yes| DET["season-detail"]
    DET -->|"Bắt đầu mùa vụ → Xác nhận"| DET
    DET -->|Sửa giai đoạn| S
    DET -->|Breadcrumb| L
```

## 4. Screens

### 4.1. Crop seasons (`seasons`)

**Purpose:** see the seasons of all growing areas and start planning a new one.
**Shell:** AppShell, active nav "Mùa vụ"

| Element | Component | Content / sample data | Notes |
| ------- | --------- | --------------------- | ----- |
| Page header | PageHeader | "Mùa vụ", "Mùa vụ và giai đoạn sinh trưởng theo vùng trồng", action Button primary "Lập mùa vụ" | |
| Filter | Select | Vùng trồng: Tất cả, 82-PUC-SR0001-00714 | |
| Seasons | Table | Mùa vụ · Vùng trồng · Cây trồng · Bắt đầu · Dự kiến thu hoạch · Giai đoạn hiện tại · Trạng thái (Badge) | Row `Niên vụ 2026`, 82-PUC-SR0001-00714, Sầu riêng, 15/05/2025, 23/04/2026, Thu hoạch, *Đã kết thúc*; after step 4 a second row `Niên vụ 2027`, *Đang diễn ra* |

**Interactions:**
- Lập mùa vụ → `season-new`. Row of the new season → `season-detail`.
- Row Niên vụ 2026, filter, other nav → toast "Not part of this journey".

### 4.2. New crop season (`season-new`)

**Purpose:** create the season for a growing area.
**Shell:** AppShell, active nav "Mùa vụ"

| Element | Component | Content / sample data | Notes |
| ------- | --------- | --------------------- | ----- |
| Page header | PageHeader | "Lập mùa vụ", breadcrumb Mùa vụ / Lập mùa vụ | |
| Steps | Stepper | Thông tin mùa vụ · Giai đoạn sinh trưởng | Step 1 current |
| Growing area | Select | `82-PUC-SR0001-00714 – VÙNG TRỒNG SẦU RIÊNG MỸ PHÚ 01 (5 hộ, 5,1 ha)` | Required |
| Crop | Input (read only) | `Sầu riêng (Ri 6, Dona)` | From the growing area |
| Name | Input | `Niên vụ 2027` | Prefilled from the crop year |
| Crop year | Select | 2026, 2027, 2028 | Default 2027 |
| Dates | Grid 2: Input date ×2 | Bắt đầu `15/05/2026` · Dự kiến thu hoạch `21/04/2027` | Required |
| Procedure | Select | `Quy trình canh tác sầu riêng – VietGAP (7 giai đoạn)`, `Quy trình sầu riêng Dona – VietGAP (7 giai đoạn)`, `Không dùng quy trình mẫu` | Default first |
| Expected yield | Input | `18` tấn/ha | Optional |
| Actions | Button ×2 | "Hủy", "Tiếp tục" (primary) | |

**Interactions:**
- Tiếp tục → `season-stages` with the 7 proposed stages. If the alternate "overlap" flag is on (A1: pick crop year 2026) → inline error under Crop year "Vùng trồng đã có mùa vụ Niên vụ 2026 trong khoảng thời gian này."
- Hủy → `seasons`.

### 4.3. Growth stages (`season-stages`)

**Purpose:** set the growth stages and their dates.
**Shell:** AppShell, active nav "Mùa vụ"

| Element | Component | Content / sample data | Notes |
| ------- | --------- | --------------------- | ----- |
| Steps | Stepper | Step 2 current | |
| Info | Alert info | "Đề xuất từ Quy trình canh tác sầu riêng – VietGAP. Điều chỉnh ngày cho phù hợp với vùng trồng." | |
| Stages | Table with editable date inputs | # · Giai đoạn · Bắt đầu · Kết thúc · Công việc chính · remove | 7 rows, see §5 |
| Add stage | Button ghost "Thêm giai đoạn" | | |
| Timeline | Placeholder (chart, 80 high) | "Dòng thời gian 15/05/2026 → 15/05/2027" | |
| Actions | Button ×2 | "Quay lại", "Lưu nháp" (primary) | |

**Interactions:**
- The stage dates are inputs; *Lưu nháp* reads them. An end date before its start date, or a stage starting before the previous one ends → Alert danger "Giai đoạn 4 kết thúc trước khi bắt đầu." (A2), stays.
- Lưu nháp → `season-detail` in *Nháp*, toast "Đã lưu mùa vụ Niên vụ 2027".
- Thêm giai đoạn, remove → toast "Not part of this journey".
- Quay lại → `season-new`.

### 4.4. Crop season detail (`season-detail`)

**Purpose:** review the season and start it.
**Shell:** AppShell, active nav "Mùa vụ"

| Element | Component | Content / sample data | Notes |
| ------- | --------- | --------------------- | ----- |
| Page header | PageHeader | "Niên vụ 2027", subtitle "82-PUC-SR0001-00714 · VÙNG TRỒNG SẦU RIÊNG MỸ PHÚ 01", breadcrumb Mùa vụ / Niên vụ 2027, Badge *Nháp* / *Đang diễn ra*, Buttons "Sửa giai đoạn", "Bắt đầu mùa vụ" (primary, only in *Nháp*) | |
| Published alert | Alert success | "Hiển thị trên Farm app cho 5 hộ" | Only when *Đang diễn ra* |
| Stats | Stat ×4 | Số hộ `5` · Diện tích `5,1 ha` · Giai đoạn hiện tại `Phục hồi sau thu hoạch` · Dự kiến sản lượng `91,8 tấn` | |
| Stages | Stepper (horizontal) + Table | Stepper with 7 stage names, current = Phục hồi sau thu hoạch when *Đang diễn ra*; Table as in §5 | |
| Households | Table | Hộ · Thửa · Diện tích · Nhật ký gần nhất | Phong (2 thửa, 1,2 ha), Tâm, Lợi, Bé, Trí; Nhật ký gần nhất "—" |
| Modal "Bắt đầu mùa vụ?" | Modal | "Nông hộ trong vùng sẽ thấy mùa vụ này trên Farm app và ghi nhật ký theo giai đoạn. Không thể đổi vùng trồng sau khi bắt đầu.", buttons "Hủy", "Bắt đầu" | |

**Interactions:**
- Bắt đầu mùa vụ → modal; Bắt đầu → status *Đang diễn ra*, published alert, toast "Mùa vụ đã bắt đầu"; Hủy closes.
- Sửa giai đoạn → `season-stages`.
- Breadcrumb Mùa vụ → `seasons`.

## 5. Sample Data

| Entity | Sample |
| ------ | ------ |
| User | Lê Văn Hùng, Cán bộ kỹ thuật |
| Growing area | `82-PUC-SR0001-00714` VÙNG TRỒNG SẦU RIÊNG MỸ PHÚ 01, 5 households, 6 plots, 5,1 ha |
| Previous season | Niên vụ 2026, 15/05/2025 → 23/04/2026, *Đã kết thúc* |
| New season | Niên vụ 2027, crop year 2027, start 15/05/2026, expected harvest 21/04/2027, procedure Quy trình canh tác sầu riêng – VietGAP (7 giai đoạn), 18 tấn/ha (≈ 91,8 tấn) |
| Growth stages | 1 Phục hồi sau thu hoạch 15/05/2026–14/06/2026 (tỉa cành, vệ sinh vườn, bón vôi, phòng xì mủ nứt thân) · 2 Phát triển lá 15/06/2026–14/09/2026 (bón phân tạo cơi đọt, phòng rầy, bọ trĩ, thán thư) · 3 Xử lý ra hoa 15/09/2026–28/09/2026 (adjusted to 30/09/2026; bón lân tạo mầm hoa, xiết nước, phủ bạt, phun Paclobutrazol) · 4 Mắt cua 29/09/2026–30/11/2026 (shown 01/10/2026 after the adjustment; dở bạt, bón phân nuôi bông, tỉa bông, phòng thán thư) · 5 Nở nhụy 01/12/2026–15/12/2026 (thụ phấn bổ sung, phun Canxi – Bo, phòng bọ trĩ) · 6 Phát triển trái 16/12/2026–20/04/2027 (tỉa quả, bón phân nuôi trái, phòng sâu đục quả, rệp sáp, thối quả) · 7 Thu hoạch 21/04/2027–15/05/2027 (kiểm tra thời gian cách ly, cắt trái, không để trái chạm đất) |

## 6. Alternate Paths and Edge Cases

| #   | Situation | Trigger in the prototype | Expected behavior |
| --- | --------- | ------------------------ | ----------------- |
| A1  | Overlapping season | Pick crop year `2026` on `season-new`, click *Tiếp tục* | Inline error, stays on `season-new` |
| A2  | Invalid stage dates | On `season-stages` set Mắt cua end to `01/09/2026`, click *Lưu nháp* | Alert, stays on `season-stages` |
| A3  | Cancel starting | *Hủy* in the start modal | Season stays *Nháp*, not visible in the Farm app |

## 7. Out of Scope

- Editing the standard farming procedure library; input needs per stage (TO-07).
- Yield estimates per household and harvest batches (TO-06).
- Closing a season.

## 8. Open Questions

- Does one season always cover the whole growing area, or can households in the same area follow different seasons (e.g. Ri 6 and Dona on different calendars)?
- Who maintains the standard farming procedures: the platform (shared templates) or each cooperative?
- Can stages be edited after the season starts, and if so, do existing logs keep their original stage?
