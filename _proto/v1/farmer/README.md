# Smartagri field app: prototype

Clickable HTML/CSS/JS prototype of the app used in the gardens by member households **and by the cooperative's field officers**, in Vietnamese, English and Simplified Chinese, with light and dark themes and three text sizes. All data is sample data and every action is simulated in memory (a reload resets it). Language, theme, text size and the offline switch are kept in the browser.

## Run

The app reuses the shared core and the sample data of the admin prototype (`../admin/assets/js`), so serve the parent folder:

```bash
cd _proto/v1
python -m http.server 8770
# http://localhost:8770/farmer/#home
```

Opening `farmer/index.html` directly also works while `admin` sits next to it.

- Start page: `#welcome`. Signed-in start page: `#home`.
- Roles: the account decides the role. In the prototype, switch it on `#sign-in` or under **Tài khoản** (`#me`); opening a link that belongs to the other role also switches it.
- Field officer: **Lê Hoàng Nam** (`U02`), in charge of areas `GA1` Ea Kênh and `GA2` Phước Hoà.
- Farmer: **Y Bhin Niê** (`HH09`, member code `HV-009`), the same household, logs, harvests and purchase receipts as in the admin prototype.
- Simulate losing the connection: **Tài khoản → Đồng bộ → Mất mạng** (`#sync`). New logs then wait on the phone and are sent when the switch is turned off.

## Journey coverage

| Journey | Screens (hash) |
| ------- | -------------- |
| FA-01 Log a farming activity | `#log-new`, `#log-new--TD-017`: garden and stage preselected, work, approved input with dose check and interval, pests, photos and GPS, review, `#saved--<id>` |
| FA-02 Correct a rejected log | `#inbox` → `#log-fix--NK-2612-363` (new photo), `#log-fix--NK-2612-342` (dose) |
| FA-03 Harvest within the pre-harvest interval | `#garden--TD-017`, `#harvest-new--TD-016` (safe), `#harvest-new--TD-017` (inside the interval, flagged with a reason) |
| Offline logging and conflicts (E4.1) | `#sync` |
| Sign-in, invitation, cooperative selection (CA-02 step 4, E4.1) | `#welcome`, `#sign-in`, `#sign-in--invalid`, `#invite`, `#tenant`, `#permits` |
| AC-01, AC-02, TO-08 from the farmer's side | `#coop`, `#supplies`, `#request-new`, `#requests`, `#debt`, `#sales`, `#sale--PM-2612-013`, `#explain--DC-2612-03` |
| TO-04 from the farmer's side | `#pests`, `#pest-alert--CB-07`, `#pest-new`, `#pest--BC-2612-02`, `#pest-guide--canker`, `#trainings` |
| Work plan and weather | `#plan`, `#weather` |
| Support and settings | `#chat`, `#inbox`, `#me` |

### Field officer

| Journey | Screens (hash) |
| ------- | -------------- |
| Today's stops, with map, distance and directions | `#home` |
| TO-04 step 1, place traps | `#trap-new--TD-016`: type, GPS, height, automatic name, photo |
| TO-04 step 2, survey round | `#traps` (list and map, nearest first), `#trap-check--TR-007` (counts, trap condition, renewal, area total against the limit), `#trap--TR-004` |
| Periodic garden inspection (*not in the journeys yet*) | `#sites`, `#site--TD-005`, `#inspect-new--TD-005` (10 items; a failed item needs a photo, a severity and a deadline) |
| Follow-up of failed items (*not in the journeys yet*) | `#results`, `#inspection--KT-2612-024` |

The two roles share the data. An inspection or a new trap in Y Bhin Niê's gardens shows up in the farmer's notifications, `#home` and `#garden--TD-018`. The farmer reports a fix with a photo on `#inspection--KT-2612-022`, and the officer confirms it or sets a new deadline. Officer records also wait on the phone when offline.

## Added for the prototype

These are not in the journeys yet and need a decision before they become scope: weather and spraying hours, work plan built from the farming procedure, input and service requests from the farmer, chat with the technical officer, pest reports, training registration with an attendance code, voice notes, and choosing between two versions of a log after an offline conflict. For the officer: the daily route, the inspection checklist and its 30-day cycle, deadlines and re-checks, and scanning a tag on the trap (simulated).

Sample data that only exists here: garden `TD-061` in area `GA1` (to show a second growth stage), the extra logs, the debt ledger, requests, tasks and weather, the officer's stops, inspections and per-trap counts. The `GA1` trap round of 13 December is still open here, while the admin prototype shows it as completed.

## Design

The app has its own look for use in the garden and keeps the brand green `#00d992` for primary actions. `../DESIGN.md` still covers the semantic colours and chart palette.

- **Icons:** Font Awesome Free 7 Solid for general icons, UIX Icons Solid for farming, traps and insects. Both come from the package shared with the admin portal, `../shared/icons`, and are embedded as SVG paths, so they work offline. Call `icon(name)`, `tileIcon(name)` or `workIcon(type)`; do not draw new ones by hand.
- **Horizontal rows:** add `hscroll` to a row to make it scroll by touch or mouse drag, stay inside the page padding and fade at the edge that has more.
- **Type:** Be Vietnam Pro, 16 px base, sized in `rem` so the text size setting (16, 18, 20 px) scales every screen.
- **Colour:** deep canopy green, leaf-tinted canvas, durian yellow for waiting and money.
- **Interval ring:** a durian rind whose thorns and inner ring fill as days pass. Every day owns the same number of thorns (at least 12 in all); the ring turns green with a check mark once harvest is safe.
- **Touch:** controls are at least 44 px, main actions 52 px or more.

| Layout | When | Changes |
| ------ | ---- | ------- |
| Phone portrait | below 700 px | Bottom tab bar; detail pages replace it with their action bar; bottom sheets |
| Phone landscape | height up to 500 px | Left rail, actions in a right column, centred dialogs |
| Tablet portrait | from 700 px | Left rail, two-column cards |
| Tablet landscape | from 1024 px | Labelled sidebar, two columns, logbook list with detail pane |

Dropdowns, date pickers, menus, dialogs, steppers and the camera are drawn by the app. There are no native `<select>` or date inputs.

## Structure

```
index.html
assets/css/       tokens · base · layout (breakpoints) · components · screens · field (officer, icons, scrolling rows)
assets/js/core/   scroller · art (photo names, icon tiles, interval ring) · kit (mobile components, sheets) · shell (navigation, rendering)
assets/js/data/   farm-data, field-data (sample data) · farm-model (interval, dose, stock, sync rules) · field-model (stops, rounds, inspections)
assets/js/pages/  auth · home · logs · log-new · log-fix · gardens · harvest · plan · pests · support · coop · account
                  field-home · traps · sites · inspections (officer)
assets/img/       photos, see CREDITS.md
```

Shared by both apps: `../shared/icons`. Shared from `../admin/assets/js`: `core/i18n`, `core/ui`, `core/pickers`, `core/map`, `core/store`, `data/seed`, `data/tenant-data`.

Satellite imagery comes from Esri World Imagery and the fonts from Google Fonts; both need internet.
