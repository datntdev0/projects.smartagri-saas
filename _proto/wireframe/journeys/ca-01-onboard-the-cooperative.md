Journey: CA-01 Onboard the cooperative
Group: Cooperative Onboarding
Story: `JOURNEYS/Cooperative Onboarding/CA-01 Onboard the cooperative` → `journeys/ca-01-onboard-the-cooperative.story.ts`
Version: Implemented

## 1. Overview

| Item          | Value |
| ------------- | ----- |
| Persona       | Cooperative administrator: the cooperative's director, Trần Thị Mai. Sets up the cooperative and its staff. Works on a desktop in the office. |
| App / device  | Admin portal (registration and sign-in pages included) · desktop |
| Goal          | The cooperative has a working tenant with its profile filled in and its staff invited. |
| Trigger       | The cooperative decides to use Smartagri. |
| Preconditions | None. |
| Done when     | The tenant is active, onboarding is marked complete on the dashboard, and every invited staff member is listed on Người dùng as *Đã tham gia* or *Đang chờ*. |
| Source        | `_docs/journeys/1.cooperative-onboarding.md` (CA-01); `_docs/features/2.tenancy-management.md`, `_docs/features/3.permission-management.md`; epics E2.1, E2.2, E2.3 (M2). |

## 2. Steps

| #   | Step             | Screen            | User action | System response |
| --- | ---------------- | ----------------- | ----------- | --------------- |
| 1   | Register         | `register`        | Fills in the cooperative name, tax code, contact and the first administrator's details; clicks *Đăng ký* | Creates the tenant and the administrator account; opens sign-in with a success message |
| 2   | Sign in          | `sign-in`         | Enters email and password; clicks *Đăng nhập* | Opens the onboarding wizard at step 1 |
| 3   | Fill in profile  | `wizard-profile`  | Checks the prefilled name, adds short name, address, phone, email, crops; clicks *Tiếp tục* | Saves the profile; moves to *Pháp lý* |
| 4   | Legal information | `wizard-legal`   | Enters business registration number and date, legal representative, accounting regime; clicks *Tiếp tục* | Saves; moves to *Logo & khu vực* |
| 5   | Logo and regional settings | `wizard-regional` | Uploads the logo, checks language, time zone, currency, date format; clicks *Tiếp tục* | Saves; moves to *Mời nhân sự* |
| 6   | Invite staff     | `wizard-invite`   | Adds 2 staff rows (technical officer, accountant) with email or phone and role; clicks *Gửi lời mời & hoàn tất* | Sends invitations; marks onboarding complete; opens the dashboard |
| 7   | See dashboard    | `dashboard`       | Reads the "Thiết lập hoàn tất" card; clicks *Xem người dùng* | Opens Người dùng |
| 8   | Check invitations | `users`          | Checks the staff list | Shows the administrator *Đã tham gia* and 2 invitations *Đang chờ* |

## 3. Flow

```mermaid
flowchart LR
    R["register"] -->|Đăng ký| D1{"Tax code already registered?"}
    D1 -->|yes| R
    D1 -->|no| SI["sign-in"]
    SI -->|Đăng nhập| D2{"Password correct?"}
    D2 -->|no| SI
    D2 -->|yes| WP["wizard-profile"]
    WP -->|Tiếp tục| WL["wizard-legal"]
    WL -->|Tiếp tục| WR["wizard-regional"]
    WR -->|"Tiếp tục / Bỏ qua"| WI["wizard-invite"]
    WI -->|"Gửi lời mời & hoàn tất"| DB["dashboard"]
    WI -->|"Bỏ qua, làm sau"| DB
    DB -->|"Tiếp tục thiết lập"| WR
    DB -->|Xem người dùng| U["users"]
```

## 4. Screens

### 4.1. Register the cooperative (`register`)

**Purpose:** the cooperative creates its tenant and the first administrator account.
**Shell:** CenterLayout, wide, with a two-column form: left column *Thông tin hợp tác xã*, right column *Quản trị viên đầu tiên*; terms and the submit button span both columns below.

| Element | Component | Content / sample data | Notes |
| ------- | --------- | --------------------- | ----- |
| Title | Heading, Text | "Đăng ký hợp tác xã", "Dùng thử Smartagri miễn phí 30 ngày." | |
| Left column label | Text | "Thông tin hợp tác xã" | muted |
| Cooperative name | Input | `HTX Sầu riêng Mỹ Phú` | Required |
| Tax code | Input | `1201634587` | Required, 10 or 13 digits. Hint: type `1200000001` to see the duplicate error |
| Cooperative phone | Input | `0273 3851 246` | Required |
| Right column label | Text | "Quản trị viên đầu tiên" | muted |
| Full name | Input | `Trần Thị Mai` | Required |
| Email | Input | `mai.tran@htxmyphu.vn` | Required, used to sign in |
| Mobile | Input | `0909 412 785` | Required |
| Password | Input (password) | `••••••••` | Required, at least 8 characters |
| Terms | Checkbox | "Tôi đồng ý với Điều khoản sử dụng" | Required, checked by default in the prototype |
| Submit | Button primary, right-aligned | "Đăng ký" | |
| Sign-in link | Link | "Đã có tài khoản? Đăng nhập" | |

**Interactions:**
- Đăng ký → go to `sign-in` with a success alert; with tax code `1200000001` → inline error under Tax code.
- Đăng nhập link → `sign-in`.
- Điều khoản sử dụng → toast "Not part of this journey".

**States:**
- Duplicate tax code: inline error "Mã số thuế này đã được đăng ký. Liên hệ hỗ trợ nếu đây là HTX của bạn."

### 4.2. Sign in (`sign-in`)

**Purpose:** the administrator signs in for the first time.
**Shell:** CenterLayout (identity provider page)

| Element | Component | Content / sample data | Notes |
| ------- | --------- | --------------------- | ----- |
| Success alert | Alert success | "Đã tạo HTX Sầu riêng Mỹ Phú. Đăng nhập để bắt đầu thiết lập." | Only after registering |
| Title | Heading | "Đăng nhập Smartagri" | |
| Email | Input | `mai.tran@htxmyphu.vn` | Prefilled after registering |
| Password | Input (password) | `••••••••` | Hint: type `sai` to see the error |
| Submit | Button primary, full width | "Đăng nhập" | |
| Forgot password | Link | "Quên mật khẩu?" | |

**Interactions:**
- Đăng nhập → `wizard-profile`; with password `sai` → inline error.
- Quên mật khẩu → toast "Not part of this journey".

**States:**
- Wrong password: inline error "Email hoặc mật khẩu không đúng."

### 4.3. Wizard: cooperative profile (`wizard-profile`)

**Purpose:** fill in the cooperative's general profile.
**Shell:** CenterLayout, wide (no sidebar until onboarding is finished)

| Element | Component | Content / sample data | Notes |
| ------- | --------- | --------------------- | ----- |
| Header | Heading, Text | "Thiết lập hợp tác xã", "Bạn có thể bỏ qua và quay lại bất cứ lúc nào." | |
| Progress | Stepper | Hồ sơ HTX · Pháp lý · Logo & khu vực · Mời nhân sự | Step 1 current |
| Full name | Input | `HTX Sầu riêng Mỹ Phú` | Prefilled from registration, required |
| Short name | Input | `HTX Mỹ Phú` | |
| Address | Input | `Ấp Mỹ Phú, xã Ngũ Hiệp, tỉnh Đồng Tháp` | Required |
| Phone, Email | Input ×2 | `0273 3851 246`, `lienhe@htxmyphu.vn` | |
| Main crops | Input | `Sầu riêng (Ri 6, Dona)` | |
| Members (approx.) | Input number | `42` | |
| Actions | Button ×2 | "Bỏ qua" (ghost), "Tiếp tục" (primary) | |

**Interactions:**
- Tiếp tục → `wizard-legal`.
- Bỏ qua → `wizard-legal`, step marked skipped.

### 4.4. Wizard: legal information (`wizard-legal`)

**Purpose:** record the legal information required by the cooperative accounting regime.
**Shell:** CenterLayout, wide

| Element | Component | Content / sample data | Notes |
| ------- | --------- | --------------------- | ----- |
| Progress | Stepper | Step 2 current | |
| Registration number | Input | `53.07.G.000318` | Giấy chứng nhận đăng ký HTX |
| Registration date | Input date | `14/05/2019` | dd/MM/yyyy |
| Legal representative | Input | `Trần Thị Mai` | |
| Position | Input | `Giám đốc` | |
| Accounting regime | Select | "Thông tư 71/2019/TT-BTC (chế độ kế toán HTX)", "Thông tư 133/2016/TT-BTC" | Default TT 71 |
| Fiscal year start | Select | "01/01", "01/04", "01/07" | Default 01/01 |
| Actions | Button ×3 | "Quay lại", "Bỏ qua", "Tiếp tục" | |

**Interactions:**
- Tiếp tục → `wizard-regional`. Quay lại → `wizard-profile`. Bỏ qua → `wizard-regional`, step marked skipped.

### 4.5. Wizard: logo and regional settings (`wizard-regional`)

**Purpose:** set the logo and regional settings.
**Shell:** CenterLayout, wide

| Element | Component | Content / sample data | Notes |
| ------- | --------- | --------------------- | ----- |
| Progress | Stepper | Step 3 current | |
| Logo | Placeholder (image, 96×96) + Button "Tải logo lên" | After upload: label "logo-htx-my-phu.png" | |
| Language | Select | Tiếng Việt, English | Default Tiếng Việt |
| Time zone | Select | (UTC+07:00) Hà Nội, TP. Hồ Chí Minh | |
| Currency | Select | VND – Việt Nam đồng | |
| Date format | Select | dd/MM/yyyy, yyyy-MM-dd | |
| Actions | Button ×3 | "Quay lại", "Bỏ qua", "Tiếp tục" | |

**Interactions:**
- Tải logo lên → the placeholder shows "logo-htx-my-phu.png", toast "Đã tải logo lên".
- Tiếp tục → `wizard-invite`. Quay lại → `wizard-legal`. Bỏ qua → `wizard-invite`, step marked skipped.

### 4.6. Wizard: invite staff (`wizard-invite`)

**Purpose:** invite the cooperative's staff, each with a default role.
**Shell:** CenterLayout, wide

| Element | Component | Content / sample data | Notes |
| ------- | --------- | --------------------- | ----- |
| Progress | Stepper | Step 4 current | |
| Help | Text | "Nhân sự nhận lời mời qua email hoặc Zalo/SMS. Xã viên và hộ trồng trọt được mời ở mục Xã viên và Hộ trồng trọt." | muted |
| Invite rows | Table | Họ tên · Email hoặc SĐT · Vai trò (Select) · remove (x) | Rows 1–2 prefilled: `Lê Văn Hùng`, `0918 226 431`, Cán bộ kỹ thuật; `Phạm Ngọc Hân`, `han.pham@htxmyphu.vn`, Kế toán |
| Add row | Form: Input ×2 + Select + Button "Thêm" | Roles: Quản trị viên, Cán bộ kỹ thuật, Kế toán | Hint: an entry without "@" and not 10 digits shows the format error |
| Actions | Button ×3 | "Quay lại", "Bỏ qua, làm sau", "Gửi lời mời & hoàn tất" (primary) | |

**Interactions:**
- Thêm → adds a row; invalid contact → inline error "Nhập email hoặc số điện thoại 10 số."
- x on a row → removes the row.
- Gửi lời mời & hoàn tất → `dashboard`, toast "Đã gửi 2 lời mời". Onboarding is complete if no step was skipped.
- Bỏ qua, làm sau → `dashboard` with onboarding incomplete.
- Quay lại → `wizard-regional`.

### 4.7. Dashboard (`dashboard`)

**Purpose:** the administrator lands in the portal and sees that setup is done (or what is left).
**Shell:** AppShell, active nav "Tổng quan"

| Element | Component | Content / sample data | Notes |
| ------- | --------- | --------------------- | ----- |
| Page header | PageHeader | "Xin chào, Trần Thị Mai", "HTX Sầu riêng Mỹ Phú" | |
| Setup card (complete) | Alert success | Title "Thiết lập hoàn tất", text "Hợp tác xã đã sẵn sàng. Bước tiếp theo: thêm xã viên, nông hộ và thửa vườn.", action Button "Xem người dùng" | When no step was skipped |
| Setup card (incomplete) | Alert warning | Title "Hoàn tất thiết lập (3/4)", text lists skipped steps (e.g. "Logo & khu vực"), action Button "Tiếp tục thiết lập" | When a step was skipped |
| Stats | Stat ×4 | Xã viên 0 · Nông hộ 0 · Vùng trồng 0 · Nhân sự 3 (2 đang chờ) | |
| Next steps | List | "Thêm xã viên và nông hộ" (users), "Đăng ký mã vùng trồng" (map), "Lập mùa vụ" (calendar) | |

**Interactions:**
- Xem người dùng → `users`.
- Tiếp tục thiết lập → the first skipped wizard step.
- Next-step items and other nav items → toast "Not part of this journey". Nav "Người dùng" → `users`.

**States:**
- Complete / incomplete setup card, as above.

### 4.8. Users (`users`)

**Purpose:** check that the staff are invited.
**Shell:** AppShell, active nav "Người dùng"

| Element | Component | Content / sample data | Notes |
| ------- | --------- | --------------------- | ----- |
| Page header | PageHeader | "Người dùng", "Nhân sự của HTX và vai trò", action Button "Mời người dùng" | |
| Users | Table | Họ tên · Email / SĐT · Vai trò · Trạng thái (Badge) · Ngày mời | Trần Thị Mai, mai.tran@htxmyphu.vn, Quản trị viên, *Đã tham gia* (success); Lê Văn Hùng, 0918 226 431, Cán bộ kỹ thuật, *Đang chờ*, 09/12/2026; Phạm Ngọc Hân, han.pham@htxmyphu.vn, Kế toán, *Đang chờ*, 09/12/2026 |
| Row action | Button ghost "Gửi lại" | On *Đang chờ* rows | |

**Interactions:**
- Gửi lại → toast "Đã gửi lại lời mời cho <name>".
- Mời người dùng, row click → toast "Not part of this journey".

## 5. Sample Data

| Entity | Sample |
| ------ | ------ |
| Cooperative | name `HTX Sầu riêng Mỹ Phú`, short name `HTX Mỹ Phú`, tax code `1201634587`, phone `0273 3851 246`, email `lienhe@htxmyphu.vn`, address `Ấp Mỹ Phú, xã Ngũ Hiệp, tỉnh Đồng Tháp`, crops `Sầu riêng (Ri 6, Dona)`, ~42 members |
| Legal | registration `53.07.G.000318` dated `14/05/2019`, legal representative Trần Thị Mai (Giám đốc), regime Thông tư 71/2019/TT-BTC, fiscal year from 01/01 |
| Regional | Tiếng Việt, UTC+07:00, VND, dd/MM/yyyy, logo `logo-htx-my-phu.png` |
| Administrator | Trần Thị Mai, `mai.tran@htxmyphu.vn`, `0909 412 785`, role Quản trị viên |
| Invitations | Lê Văn Hùng, `0918 226 431`, Cán bộ kỹ thuật; Phạm Ngọc Hân, `han.pham@htxmyphu.vn`, Kế toán; sent 09/12/2026 |

## 6. Alternate Paths and Edge Cases

| #   | Situation | Trigger in the prototype | Expected behavior |
| --- | --------- | ------------------------ | ----------------- |
| A1  | Skip a step and resume later | Click *Bỏ qua* on `wizard-regional`, finish the wizard | Dashboard shows "Hoàn tất thiết lập (3/4)" with *Tiếp tục thiết lập*; clicking it opens `wizard-regional`; finishing it again turns the card into "Thiết lập hoàn tất" |
| A2  | Skip inviting staff | Click *Bỏ qua, làm sau* on `wizard-invite` | Dashboard card is incomplete; Users lists only the administrator |
| A3  | Tax code already registered | Type `1200000001` as tax code on `register` | Inline error, stays on `register` |
| A4  | Wrong password | Type `sai` as password on `sign-in` | Inline error, stays on `sign-in` |
| A5  | Invalid contact for an invitation | Add a row with contact `hung@` | Inline error, row not added |

## 7. Out of Scope

- Email verification of the administrator, password reset, external login.
- Subscription plan choice and billing.
- Inviting members and farmers (CA-02), editing roles and permissions, accepting an invitation (staff side).

## 8. Open Questions

- Does registration need an email or phone verification step before the first sign-in, or is the tenant active right away?
- Should the platform check the tax code against the national business register, or only for duplicates?
- Is the plan choice (trial / paid) part of registration?
