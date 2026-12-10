Journey: FA-02 Correct a rejected log
Group: Crop Season and Farming Log
Story: `JOURNEYS/Crop Season and Farming Log/FA-02 Correct a rejected log` → `journeys/fa-02-correct-a-rejected-log.story.ts`
Version: Implemented

## 1. Overview

| Item          | Value |
| ------------- | ----- |
| Persona       | Farmer: Võ Văn Tâm, head of household HO-002, 1 durian garden. Not tech-savvy, uses a phone, reads Zalo messages. |
| App / device  | Farm app · mobile |
| Goal          | A log sent back by the technical officer is fixed and resubmitted. |
| Trigger       | A Zalo message and an in-app notification: the spraying log of 09/12/2026 was sent back. |
| Preconditions | TO-03 rejected log NK-0912-002 with a reason. |
| Done when     | The log shows *Chờ duyệt* with the mark "Đã sửa" in *Nhật ký*, synced, and is back in the review queue. |
| Source        | `_docs/journeys/3.crop-season-and-farming-log.md` (FA-02); epics E4.4, E4.6 (M4); growing area dossier 82-PUC-SR0001-00714, Sổ nhật ký canh tác 2026. |

## 2. Steps

| #   | Step | Screen | User action | System response |
| --- | ---- | ------ | ----------- | --------------- |
| 1   | Open the notification | `notifications` | Opens the app from the Zalo link; taps the notification "Nhật ký bị trả lại" | Opens the rejected log |
| 2   | Read the reason | `log-rejected` | Reads the technical officer's reason; taps *Sửa nhật ký* | Opens the log in edit mode |
| 3   | Correct the input | `log-edit` | Changes *Biện pháp xử lý (thuốc BVTV)* from *Thuốc khác: Regent 800WG* to *Movento 150 OD* from the approved list; *Khối lượng sử dụng* fills in with 16ml/16 lít | The flag warning disappears |
| 4   | Add the missing photo | `log-edit` | Taps *Chụp ảnh* to add a photo of the bottle label; adds a note | Photo added |
| 5   | Resubmit | `log-edit` | Taps *Gửi lại* | Saves a correction, syncs it; opens *Nhật ký* with the log *Chờ duyệt* · "Đã sửa" |

## 3. Flow

```mermaid
flowchart LR
    N["notifications"] -->|"Nhật ký bị trả lại"| R["log-rejected"]
    R -->|Sửa nhật ký| E["log-edit"]
    E -->|Hủy| C{"Discard changes?"}
    C -->|yes| R
    C -->|no| E
    E -->|Gửi lại| D1{"Anything changed?"}
    D1 -->|no| E
    D1 -->|yes| D2{"Online?"}
    D2 -->|yes| L["logs<br/>Chờ duyệt · Đã sửa"]
    D2 -->|no| LO["logs<br/>Chưa đồng bộ"]
    LO -->|"connection returns"| L
```

## 4. Screens

Same Farm app conventions as FA-01: large touch targets, header connection toggle "Trực tuyến" / "Ngoại tuyến".

### 4.1. Notifications (`notifications`)

**Purpose:** see what the cooperative sent.
**Shell:** MobileShell, title "Thông báo", tabs Vườn · Nhật ký · Thông báo · Tài khoản; active Thông báo (with count)

| Element | Component | Content / sample data | Notes |
| ------- | --------- | --------------------- | ----- |
| Notifications | List | Unread: (alert icon) "Nhật ký bị trả lại" · "Phun thuốc BVTV · Vườn 1 · 09/12/2026 — Lê Văn Hùng", trailing "10:48"; read: "Nhắc lịch: phòng bọ trĩ giai đoạn Nở nhụy" · "01/12/2026"; "Mùa vụ Niên vụ 2027 đã bắt đầu" · "15/05/2026" | |

**Interactions:**
- "Nhật ký bị trả lại" → `log-rejected`.
- Other notifications, tabs Vườn and Tài khoản → toast "Not part of this journey". Tab Nhật ký → `logs`.

### 4.2. Rejected log (`log-rejected`)

**Purpose:** understand what must be fixed.
**Shell:** MobileShell, title "Nhật ký bị trả lại", back → `notifications`

| Element | Component | Content / sample data | Notes |
| ------- | --------- | --------------------- | ----- |
| Reason | Alert danger | Title "Lý do từ cán bộ kỹ thuật (Lê Văn Hùng)", text "Thuốc Regent 800WG (Fipronil) không có trong danh mục được phép. Kiểm tra lại tên thuốc đã dùng và chụp ảnh nhãn chai thuốc." | |
| Log | KeyValue | Ngày `09/12/2026` · Giai đoạn sinh trưởng `Nở nhụy` · Nội dung thực hiện `Phun thuốc BVTV` · Vườn `Vườn 1` · Tên SVGH `Bọ trĩ` · Biện pháp xử lý `Regent 800WG (ngoài danh mục)` · Hoạt chất `Fipronil 800 g/kg` · Khối lượng sử dụng `1 gói/16 lít` · Lượng dùng `3 bình (48 lít)` · Thời gian cách ly `Chưa có` | Flagged values (Biện pháp xử lý, Thời gian cách ly) with Badge danger; follows the journal columns |
| Photos | Grid 3 Placeholder | "IMG_0912_05.jpg" | |
| Action | Button primary, full width (edit) | "Sửa nhật ký" | |
| Call | Button, full width | "Gọi cán bộ kỹ thuật" | |

**Interactions:**
- Sửa nhật ký → `log-edit`.
- Gọi cán bộ kỹ thuật → toast "Not part of this journey".
- Back → `notifications`.

### 4.3. Edit log (`log-edit`)

**Purpose:** correct the details and resubmit.
**Shell:** MobileShell, title "Sửa nhật ký", back → Hủy behavior

| Element | Component | Content / sample data | Notes |
| ------- | --------- | --------------------- | ----- |
| Reason reminder | Alert warning (compact) | "Cần sửa: thuốc ngoài danh mục, thiếu ảnh nhãn thuốc." | |
| Date | Input date | Ngày `09/12/2026` | |
| Stage and activity | KeyValue | Giai đoạn sinh trưởng `Nở nhụy` · Nội dung thực hiện `Phun thuốc BVTV` | Read only |
| Treatment | Select | Biện pháp xử lý (thuốc BVTV): approved pesticides from the dossier (Movento 150 OD, Spinki 25SC, …) plus "Thuốc khác (không có trong danh mục)"; starts on "Thuốc khác" with name `Regent 800WG` | |
| Input facts | KeyValue | After picking Movento 150 OD: Hoạt chất `Spirotetramat (min 96%)`, Liều khuyến cáo `16ml/16 lít`, Thời gian cách ly `7 ngày`, Trong danh mục `Có` | |
| Flag warning | Alert danger | "Thuốc không có trong danh mục được phép." | Shown while "Thuốc khác" is picked |
| Dose | Input | Khối lượng sử dụng: `1 gói/16 lít`, becomes `16ml/16 lít` after the change | |
| Amount | Input | Lượng dùng `3 bình (48 lít)` | |
| Pests | ChipGroup | Tên SVGH phát hiện/xử lý: Bọ trĩ (selected) · Rệp sáp · Rầy xanh · Sâu ăn lá · Sâu đục quả · Nhện đỏ · Thán thư · Xì mủ nứt thân · Thối quả · Không phát hiện | |
| Photos | Grid 3 Placeholder + "Chụp ảnh" tile | Existing IMG_0912_05.jpg; added "IMG_0912_07.jpg (nhãn thuốc)" | |
| Note | Textarea | `Tôi chọn nhầm tên thuốc. Thuốc đã phun là Movento 150 OD, có ảnh nhãn chai.` | |
| Actions | Button ×2 | "Hủy", "Gửi lại" (primary) | |

**Interactions:**
- Picking an input re-renders its facts; the warning hides when an approved input is picked.
- Chụp ảnh → adds the label photo.
- Gửi lại with no change → Alert "Bạn chưa sửa gì. Sửa thông tin hoặc thêm ảnh trước khi gửi lại."
- Gửi lại online → `logs`, toast "Đã gửi lại cho cán bộ kỹ thuật"; offline → `logs` with *Chưa đồng bộ*, toast "Đã lưu trên máy, sẽ gửi khi có mạng".
- Hủy → Modal "Bỏ các thay đổi?" with "Tiếp tục sửa", "Bỏ thay đổi" (→ `log-rejected`).

### 4.4. Logs (`logs`)

**Purpose:** see the corrected log back in review.
**Shell:** MobileShell, title "Nhật ký", active tab Nhật ký

| Element | Component | Content / sample data | Notes |
| ------- | --------- | --------------------- | ----- |
| Sync bar | Alert | As in FA-01 | |
| Logs | List | "Phun thuốc BVTV · Vườn 1 · 09/12/2026", subtitle "Movento 150 OD · Bọ trĩ", trailing Badge *Chờ duyệt* + Badge "Đã sửa" (or *Chưa đồng bộ* offline); older "Bón phân · Vườn 1 · 02/12/2026" *Đã duyệt* | |

**Interactions:**
- Going back online syncs: Badge *Chờ duyệt*, toast "Đã đồng bộ 1 nhật ký".
- Items → toast "Not part of this journey". Tab Thông báo → `notifications`.

## 5. Sample Data

| Entity | Sample |
| ------ | ------ |
| Farmer | Võ Văn Tâm, HO-002, `0919 274 530`, Vườn 1 (Ri 6, 0,8 ha) |
| Rejected log | NK-0912-002, 09/12/2026, giai đoạn Nở nhụy, Phun thuốc BVTV, SVGH Bọ trĩ, Regent 800WG (ngoài danh mục), 1 gói/16 lít, 3 bình (48 lít), photo IMG_0912_05.jpg; rejected 09/12/2026 10:48 by Lê Văn Hùng |
| Reason | "Thuốc Regent 800WG (Fipronil) không có trong danh mục được phép. Kiểm tra lại tên thuốc đã dùng và chụp ảnh nhãn chai thuốc." |
| Correction | Movento 150 OD (Spirotetramat (min 96%), cách ly 7 ngày, liều khuyến cáo 16ml/16 lít), Khối lượng sử dụng 16ml/16 lít, Lượng dùng 3 bình (48 lít), photo IMG_0912_07.jpg (nhãn thuốc), note "Tôi chọn nhầm tên thuốc. Thuốc đã phun là Movento 150 OD, có ảnh nhãn chai." |

## 6. Alternate Paths and Edge Cases

| #   | Situation | Trigger in the prototype | Expected behavior |
| --- | --------- | ------------------------ | ----------------- |
| A1  | Resubmit offline | Toggle *Ngoại tuyến* before *Gửi lại*, then back online on `logs` | *Chưa đồng bộ*, then *Chờ duyệt* · "Đã sửa" |
| A2  | Nothing changed | *Gửi lại* on `log-edit` without edits | Alert, stays on `log-edit` |
| A3  | Discard changes | *Hủy* on `log-edit` → *Bỏ thay đổi* | Back to `log-rejected`, log unchanged |
| A4  | Keep a non-approved input | Leave "Thuốc khác", add a photo, *Gửi lại* | Resubmitted but still flagged "Cần kiểm tra" |

## 7. Out of Scope

- Zalo message content and delivery (Notification context).
- Calling or chatting with the technical officer.
- The technical officer's second review (TO-03).

## 8. Open Questions

- Should the farmer be able to reply to the reason with a message only (no data change), e.g. "the photo is correct"?
- Is a corrected log a new version shown side by side to the technical officer, or does it replace the old values?
