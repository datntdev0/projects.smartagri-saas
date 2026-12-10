Journey: CA-02 Enroll members, households and plots
Group: Cooperative Onboarding
Story: `JOURNEYS/Cooperative Onboarding/CA-02 Enroll members, households and plots` → `journeys/ca-02-enroll-members-households-and-plots.story.ts`
Version: Implemented

## 1. Overview

| Item          | Value |
| ------------- | ----- |
| Persona       | Cooperative administrator: Trần Thị Mai, director of HTX Sầu riêng Mỹ Phú. Keeps the master data of members, farming households and plots. Works on a desktop. |
| App / device  | Admin portal · desktop |
| Goal          | The cooperative's members and farming households are in the system, each household with its plots located by GPS, ready to be linked to a growing area. |
| Trigger       | Onboarding is done, or a new member or household joins the cooperative. |
| Preconditions | CA-01 done (tenant active). Some people already exist in the citizen registry (e.g. from an earlier import). |
| Done when     | *Xã viên* lists Nguyễn Thái Phong (XV-018), and *Hộ trồng trọt* lists his household HO-001 with at least one plot that has an area and a GPS location, and Farm app status *Đã mời*. |
| Source        | `_docs/journeys/1.cooperative-onboarding.md` (CA-02); epics E2.4, E2.5 (M2); growing area dossier "Hồ sơ bổ sung thông tin vùng trồng" (household list: STT · Họ và tên · Định vị tọa độ). |

**Data model shown by this wireframe.** People are kept once in a shared **citizen registry** (công dân: họ tên, CCCD, ngày sinh, SĐT, địa chỉ: the PII). A **member** (xã viên) and a **farming household** (hộ trồng trọt) are separate records, each pointing to citizens: the member to one citizen, the household to its head and its people. Whenever a form needs a person, the administrator first searches the registry and picks an existing citizen, or adds a new citizen, which is then written to the registry. *Xã viên* and *Hộ trồng trọt* are separate menu items, *Hộ trồng trọt* right below *Xã viên*.

## 2. Steps

| #   | Step | Screen | User action | System response |
| --- | ---- | ------ | ----------- | --------------- |
| 1   | Open members | `members` | Opens *Xã viên*; clicks *Thêm xã viên* in the empty state | Opens the New member form |
| 2   | Add the member | `member-new` | Searches the citizen registry for "Phong": no match; clicks *Thêm công dân mới*, fills in name, CCCD, birth date, phone, address; fills in member code, join date and capital; clicks *Lưu xã viên* | Creates citizen CD-0006 and member XV-018; back to the member list |
| 3   | Open households | `households` | Opens *Hộ trồng trọt*; clicks *Thêm hộ* | Opens the New household form |
| 4   | Add the household | `household-new` | Searches "Phong", picks Nguyễn Thái Phong (Badge *Xã viên XV-018*) as household head; checks the production address; clicks *Lưu hộ* | Creates household HO-001; opens its detail on tab *Thành viên* |
| 5   | Add people | `household-detail` | Clicks *Thêm người*, searches "Thu", picks the existing citizen Lê Thị Thu, relation *Vợ*; clicks *Thêm* | The person is linked to the household; toast |
| 6   | Add a plot | `plot-new` | From tab *Thửa vườn* clicks *Thêm thửa*; enters name, area, crop, variety, trees and GPS coordinates; clicks *Lưu thửa* | Back on the detail, tab *Thửa vườn* lists the plot with area and location |
| 7   | Invite to Farm app | `household-detail` | On tab *Farm app* clicks *Mời vào Farm app*, checks the phone and channel; clicks *Gửi lời mời* | Status becomes *Đã mời* with the farmer role; toast |
| 8   | Check the list | `households` | Clicks breadcrumb *Hộ trồng trọt* | The row shows chủ hộ Nguyễn Thái Phong, Xã viên XV-018, 1 thửa, 0,7 ha, location ✓, Farm app *Đã mời* |

## 3. Flow

```mermaid
flowchart LR
    M["members"] -->|Thêm xã viên| MN["member-new"]
    MN --> C1{"Citizen found?"}
    C1 -->|"yes: Chọn"| MN
    C1 -->|"no: Thêm công dân mới"| D1{"CCCD already in registry?"}
    D1 -->|"yes: Dùng dữ liệu có sẵn"| MN
    D1 -->|no| MN
    MN -->|Lưu xã viên| M
    M -->|"Menu Hộ trồng trọt"| H["households"]
    H -->|Thêm hộ| HN["household-new"]
    HN -->|"Chọn chủ hộ, Lưu hộ"| HD["household-detail"]
    HD -->|"Thêm người (chọn công dân)"| HD
    HD -->|Thêm thửa| P["plot-new"]
    P -->|Lưu thửa| HD
    HD -->|Mời vào Farm app| HD
    HD -->|Breadcrumb| H
    H -->|Nhập từ Excel| I["import"]
    I -->|"Nhập các dòng hợp lệ"| H
```

## 4. Screens

### Shared element: citizen picker

Used in `member-new`, `household-new` and the *Thêm người* modal. One picker per form.

| Element | Component | Content / sample data | Notes |
| ------- | --------- | --------------------- | ----- |
| Search | Form: SearchInput + Button "Tìm" | placeholder "Tìm công dân theo họ tên, CCCD hoặc SĐT" | Searches on submit, not on each keystroke |
| Results | List | Each: name · "CCCD 082182006731 · 04/09/1982 · 0907 334 120", trailing Badge *Xã viên XV-…* if already a member, and Button "Chọn" | "Không tìm thấy công dân phù hợp." when empty |
| Add new | Button ghost (plus) | "Thêm công dân mới" | Shows the new citizen fields |
| New citizen fields | Grid 2 of Input | Họ tên* · CCCD* · Ngày sinh · SĐT* · Địa chỉ* | Written to the registry when the form is saved |
| Duplicate warning | Alert warning + Button "Dùng dữ liệu có sẵn" | "Đã có công dân Lê Thị Thu với CCCD 082182006731 trong hệ thống." | When the typed CCCD already exists |
| Selected citizen | Card + KeyValue + Link "Đổi" | Họ tên, CCCD, Ngày sinh, SĐT, Địa chỉ; Badge "Công dân có sẵn" or "Công dân mới" | Replaces search once chosen |

### 4.1. Members (`members`)

**Purpose:** see the cooperative's members and add new ones.
**Shell:** AppShell, active nav "Xã viên"

| Element | Component | Content / sample data | Notes |
| ------- | --------- | --------------------- | ----- |
| Page header | PageHeader | "Xã viên", "Xã viên hợp tác xã và vốn góp", action Button primary "Thêm xã viên" (plus) | |
| Stats | Stat ×3 | Xã viên · Tổng vốn góp (đ) · Có hộ trồng trọt | From state |
| Members | Table | Mã xã viên · Họ tên · CCCD · SĐT · Ngày gia nhập · Vốn góp (đ) · Hộ trồng trọt | After step 2: XV-018, Nguyễn Thái Phong, 082079004512, 0938 517 264, 20/06/2020, 20.000.000, "—" (HO-001 after step 4) |
| Empty state | EmptyState (users) | "Chưa có xã viên", "Thêm xã viên để quản lý vốn góp và liên kết hộ trồng trọt.", action "Thêm xã viên" | |

**Interactions:**
- Thêm xã viên → `member-new`. Row → toast "Not part of this journey".
- Nav "Hộ trồng trọt" → `households`. Other nav → toast "Not part of this journey".

### 4.2. New member (`member-new`)

**Purpose:** register a person as a cooperative member.
**Shell:** AppShell, active nav "Xã viên"

| Element | Component | Content / sample data | Notes |
| ------- | --------- | --------------------- | ----- |
| Page header | PageHeader | "Thêm xã viên", breadcrumb Xã viên / Thêm xã viên | |
| Card "Công dân" | Citizen picker | Search "Phong" → no result → *Thêm công dân mới*: `Nguyễn Thái Phong`, `082079004512`, `12/03/1979`, `0938 517 264`, `Ấp Mỹ Phú, xã Ngũ Hiệp, tỉnh Đồng Tháp` | |
| Card "Thông tin xã viên" | Grid 3 of Input | Mã xã viên `XV-018` · Ngày gia nhập `20/06/2020` · Vốn góp (đ) `20.000.000` | Mã xã viên required |
| Actions | Button ×2 | "Hủy", "Lưu xã viên" (primary) | |

**Interactions:**
- Tìm → results or "Không tìm thấy". Chọn → selected card. Thêm công dân mới → new citizen fields. Đổi → back to search.
- Lưu xã viên with no citizen chosen or added → Alert danger "Chọn hoặc thêm công dân."; new citizen without phone → inline error "Nhập số điện thoại 10 số."; new citizen whose CCCD exists → duplicate warning (A2).
- Lưu xã viên → member created (and citizen if new), go to `members`, toast "Đã thêm xã viên Nguyễn Thái Phong".
- Hủy → `members`.

### 4.3. Farming households (`households`)

**Purpose:** see every farming household and add new ones.
**Shell:** AppShell, active nav "Hộ trồng trọt"

| Element | Component | Content / sample data | Notes |
| ------- | --------- | --------------------- | ----- |
| Page header | PageHeader | "Hộ trồng trọt", "Hộ sản xuất, thành viên và thửa vườn", actions Button "Nhập từ Excel" (upload), Button primary "Thêm hộ" (plus) | |
| Stats | Stat ×4 | Hộ trồng trọt · Thửa vườn · Diện tích (ha) · Đã mời Farm app | |
| Search | SearchInput | "Tìm theo tên chủ hộ, mã hộ, SĐT" | Filters on submit |
| Households | Table | Mã hộ · Chủ hộ · Xã viên (XV-… / —) · SĐT · Thửa · Diện tích (ha) · Định vị (✓ / Badge warning "Chưa định vị") · Farm app (Badge) | Row click → `household-detail` |
| Empty state | EmptyState | "Chưa có hộ trồng trọt", "Thêm từng hộ hoặc nhập danh sách từ Excel.", actions "Thêm hộ", "Nhập từ Excel" | |

**Interactions:**
- Thêm hộ → `household-new`. Nhập từ Excel → `import`. Row → `household-detail`.
- Nav "Xã viên" → `members`. Other nav → toast "Not part of this journey".

### 4.4. New household (`household-new`)

**Purpose:** create the household around its head.
**Shell:** AppShell, active nav "Hộ trồng trọt"

| Element | Component | Content / sample data | Notes |
| ------- | --------- | --------------------- | ----- |
| Page header | PageHeader | "Thêm hộ trồng trọt", breadcrumb Hộ trồng trọt / Thêm hộ | |
| Card "Chủ hộ" | Citizen picker | Search "Phong" → Nguyễn Thái Phong · Badge *Xã viên XV-018* → Chọn | Head is required |
| Member link | Text muted | "Chủ hộ là xã viên XV-018." or "Chủ hộ không phải xã viên." | From the chosen citizen |
| Card "Hộ trồng trọt" | Grid 2 of Input | Mã hộ `HO-001` (disabled, auto) · Địa chỉ sản xuất `Ấp Mỹ Phú, xã Ngũ Hiệp, tỉnh Đồng Tháp` (prefilled from the head) | |
| Actions | Button ×2 | "Hủy", "Lưu hộ" (primary) | |

**Interactions:**
- Picker as in the shared element.
- Lưu hộ without a head → Alert danger "Chọn hoặc thêm chủ hộ."; otherwise household created, go to `household-detail` tab Thành viên, toast "Đã thêm hộ Nguyễn Thái Phong".
- Hủy → `households`.

### 4.5. Household detail (`household-detail`)

**Purpose:** complete the household: its people, plots and Farm app access.
**Shell:** AppShell, active nav "Hộ trồng trọt"

| Element | Component | Content / sample data | Notes |
| ------- | --------- | --------------------- | ----- |
| Page header | PageHeader | "Hộ Nguyễn Thái Phong", breadcrumb Hộ trồng trọt / HO-001, Badge "Xã viên XV-018" (or "Không phải xã viên"), Button "Sửa" | |
| Summary | KeyValue | Chủ hộ, CCCD, SĐT, Địa chỉ sản xuất | From the citizen |
| Tabs | Tabs | Thành viên (n) · Thửa vườn (n) · Farm app | |
| Tab Thành viên | Table + Button "Thêm người" | Họ tên · Quan hệ · Năm sinh · SĐT: `Nguyễn Thái Phong`, Chủ hộ, 1979, 0938 517 264; after step 5: `Lê Thị Thu`, Vợ, 1982, 0907 334 120 | |
| Modal "Thêm người vào hộ" | Modal: citizen picker + Select Quan hệ (Vợ/Chồng, Con, Cha/Mẹ, Khác) | Search "Thu" → Lê Thị Thu → Chọn; Quan hệ Vợ | Buttons "Hủy", "Thêm" |
| Tab Thửa vườn | Table + Button "Thêm thửa" + Placeholder map | Tên · Diện tích (ha) · Cây trồng · Giống · Số cây · Định vị tọa độ: `Vườn 1`, 0,7, Sầu riêng, Ri 6, 140, `10.3846, 106.0592` | Map "Định vị thửa vườn" |
| Tab Farm app | KeyValue + Button | SĐT, Vai trò "Nông dân", Trạng thái Badge | "Mời vào Farm app" while *Chưa mời*; "Gửi lại" when *Đã mời* |
| Modal "Mời vào Farm app" | Modal + Form | Người dùng: Select (household people with a phone) · Kênh: Select (Zalo, SMS) · text "Vai trò: Nông dân" | |

**Interactions:**
- Thêm người → modal; Thêm without a chosen citizen → error "Chọn hoặc thêm công dân."; otherwise row added, toast "Đã thêm Lê Thị Thu vào hộ".
- Thêm thửa → `plot-new`.
- Mời vào Farm app → modal; Gửi lời mời → *Đã mời*, toast "Đã gửi lời mời qua Zalo tới 0938 517 264". With no plot yet, Alert warning "Hộ chưa có thửa vườn được định vị" above the button, sending still allowed.
- Gửi lại → toast "Đã gửi lại lời mời". Sửa → toast "Not part of this journey".
- Breadcrumb Hộ trồng trọt → `households`.

### 4.6. New plot (`plot-new`)

**Purpose:** add a plot (garden) with its area, crop and GPS location.
**Shell:** AppShell, active nav "Hộ trồng trọt"

| Element | Component | Content / sample data | Notes |
| ------- | --------- | --------------------- | ----- |
| Page header | PageHeader | "Thêm thửa vườn", breadcrumb Hộ trồng trọt / HO-001 / Thêm thửa | |
| Grid 2 columns | Grid | Left: form, right: map | |
| Form | Form | Tên thửa `Vườn 1` · Số thửa / tờ bản đồ `Thửa 215, tờ 12` · Diện tích (ha) `0,7` · Cây trồng (Sầu riêng, Bưởi, Mít, Khác) · Giống (Ri 6, Dona, Musang King) · Số cây `140` · Năm trồng `2016` · Định vị tọa độ (vĩ độ, kinh độ) `10.3846, 106.0592` | Tên, Diện tích, Cây trồng and Định vị tọa độ required |
| Map | Placeholder (map, 320) + Button ghost "Vẽ ranh giới (không bắt buộc)" | After drawing: "Ranh giới: 6 điểm · 0,69 ha" | The dossier only needs one GPS point per household |
| Actions | Button ×2 | "Hủy", "Lưu thửa" (primary) | |

**Interactions:**
- Vẽ ranh giới → label changes, toast "Đã vẽ ranh giới".
- Lưu thửa → plot added, back to `household-detail` tab Thửa vườn, toast "Đã thêm Vườn 1"; empty coordinates → inline error "Nhập định vị tọa độ của thửa."
- Hủy → `household-detail`.

### 4.7. Import households from Excel (`import`)

**Purpose:** add many households at once from the cooperative's existing list.
**Shell:** AppShell, active nav "Hộ trồng trọt"

| Element | Component | Content / sample data | Notes |
| ------- | --------- | --------------------- | ----- |
| Page header | PageHeader | "Nhập hộ trồng trọt từ Excel", breadcrumb Hộ trồng trọt / Nhập từ Excel | |
| Steps | Stepper | Tải tệp · Kiểm tra · Nhập | |
| Template | Text + Link | "Dùng mẫu của Smartagri: Họ và tên, CCCD, SĐT, Thửa, Diện tích, Định vị tọa độ." Link "Tải tệp mẫu (.xlsx)" | |
| Upload | Placeholder (upload, outlined) + Button "Chọn tệp" | After choosing: "danh-sach-ho-2026.xlsx · 5 dòng" | |
| Preview | Table | Dòng · Chủ hộ · CCCD · SĐT · Thửa · Diện tích (ha) · Công dân (Badge "Đã có" / "Mới") · Kết quả (Badge) | Võ Văn Tâm, Trần Văn Lợi, Huỳnh Thị Bé, Lê Minh Trí: CCCD matches the registry → "Đã có", Hợp lệ; Đặng Văn Út: "Mới", Lỗi "Thiếu SĐT" |
| Summary | Alert warning | "4 dòng hợp lệ (4 khớp công dân có sẵn), 1 dòng lỗi. Dòng lỗi sẽ không được nhập." | |
| Actions | Button ×2 | "Hủy", "Nhập 4 dòng hợp lệ" (primary) | Disabled before a file is chosen |

**Interactions:**
- Chọn tệp → preview and summary (Stepper at Kiểm tra).
- Nhập 4 dòng hợp lệ → `households` with 4 more rows (Xã viên "—", Badge "Chưa định vị", Farm app *Chưa mời*), toast "Đã nhập 4 hộ".
- Tải tệp mẫu → toast "Đã tải tệp mẫu". Hủy → `households`.

## 5. Sample Data

| Entity | Sample |
| ------ | ------ |
| User | Trần Thị Mai, Quản trị viên, HTX Sầu riêng Mỹ Phú |
| Citizen registry (before) | CD-0001 Lê Thị Thu, CCCD 082182006731, 04/09/1982, 0907 334 120 · CD-0002 Võ Văn Tâm, 082075003318 · CD-0003 Trần Văn Lợi, 082068001942 · CD-0004 Huỳnh Thị Bé, 082185007205 · CD-0005 Lê Minh Trí, 082090002864; all at Ấp Mỹ Phú, xã Ngũ Hiệp, tỉnh Đồng Tháp |
| New citizen | CD-0006 Nguyễn Thái Phong, CCCD 082079004512, 12/03/1979, 0938 517 264 |
| Member | XV-018 → CD-0006, joined 20/06/2020, capital 20.000.000 đ |
| Household | HO-001, head CD-0006 (member XV-018), production address Ấp Mỹ Phú, xã Ngũ Hiệp, tỉnh Đồng Tháp; people: Lê Thị Thu (CD-0001), Vợ |
| Plot | Vườn 1, thửa 215 tờ 12, 0,7 ha, Sầu riêng Ri 6, 140 trees, planted 2016, GPS 10.3846, 106.0592 |
| Farm app invitation | to 0938 517 264 by Zalo, role Nông dân, *Đã mời* |
| Excel import | `danh-sach-ho-2026.xlsx`: Võ Văn Tâm 0,8 ha, Trần Văn Lợi 1,5 ha, Huỳnh Thị Bé 0,6 ha, Lê Minh Trí 1,0 ha (matched); Đặng Văn Út 0,9 ha, missing phone |

## 6. Alternate Paths and Edge Cases

| #   | Situation | Trigger in the prototype | Expected behavior |
| --- | --------- | ------------------------ | ----------------- |
| A1  | Import households from Excel | *Nhập từ Excel* on `households` → *Chọn tệp* → *Nhập 4 dòng hợp lệ* | Preview matches 4 rows to existing citizens and flags Đặng Văn Út; 4 households added without location |
| A2  | New citizen whose CCCD already exists | On `member-new`, *Thêm công dân mới*, type CCCD `082182006731`, *Lưu xã viên* | Warning "Đã có công dân Lê Thị Thu…"; *Dùng dữ liệu có sẵn* selects Lê Thị Thu instead of creating a duplicate |
| A3  | New citizen without phone | Clear SĐT in the new citizen fields, *Lưu xã viên* | Inline error, nothing saved |
| A4  | Household head who is not a member | On `household-new` search "Tâm", choose Võ Văn Tâm | Text "Chủ hộ không phải xã viên."; the saved household shows Xã viên "—" |
| A5  | Plot without location | Clear Định vị tọa độ on `plot-new`, *Lưu thửa* | Inline error, plot not saved |
| A6  | Invite before any plot exists | Open tab *Farm app* before step 6 | Warning, invitation still possible |
| A7  | Cancel | *Hủy* on `member-new`, `household-new`, `plot-new` or `import` | Back to the previous screen, nothing saved |

## 7. Out of Scope

- A screen for the citizen registry itself (it is only reached through the picker), editing or merging citizens.
- Editing and deleting members, households and plots; capital contribution vouchers (accounting).
- Real map display and boundary drawing; the farmer accepting the invitation.
- Linking plots to a growing area (TO-01).

## 8. Open Questions

- Should the citizen registry be shared across tenants (one person, several cooperatives) or kept per cooperative? It holds PII (CCCD), so access and consent rules differ.
- Does the citizen registry need its own menu (search, merge duplicates), or is the picker enough?
- Is CCCD required for every citizen, including household people such as children?
