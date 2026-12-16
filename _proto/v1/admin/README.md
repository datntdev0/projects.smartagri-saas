# Smartagri admin portal — prototype v1

Clickable HTML/CSS/JS prototype of the Admin portal, built on [`../DESIGN.md`](../DESIGN.md) (light + dark themes) in Vietnamese, English and Simplified Chinese. All data is sample data and every action is simulated in memory (a reload resets it).

## Run

Open `index.html` in a browser, or serve the parent folder, because icons come from `../shared` (needed for some browsers' `file://` restrictions):

```bash
cd _proto/v1
python -m http.server 8765
# http://localhost:8765/admin/#t-dashboard
```

- Start page: `#sign-in` (add `?demo` to the URL to show sample accounts for each role and the screen-state switcher) or `#t-dashboard`.
- Top bar: language (VI / EN / 中), light/dark toggle, notifications, user menu → **View as role** (administrator, technical officer, accountant).
- Sidebar header: workspace switcher → cooperative workspace, an onboarding cooperative, or **Smartagri Platform** (host admin).
- `Ctrl/⌘ K`: command palette. Log review: `A` approve, `R` send back, `J/K` next/previous.

## Journey coverage

| Journey | Screen (hash) |
| ------- | ------------- |
| CA-01 Onboard the cooperative | `#register`, `#onboarding`, `#t-org`, `#t-users` |
| CA-02 Enroll members, households and plots | `#t-households` (import Excel, invite Farm app), `#t-household--HH01`, `#t-plots` |
| TO-01 Register a growing area code | `#t-growing-areas` (register wizard), `#t-growing-area--GA1` |
| TO-04 Monitor pests | `#t-pests` (fruit fly count per trap, mealybug count at 5 points, traps with GPS, findings, record book, IPM training) |
| TO-05 Keep code valid, dossier | `#t-growing-area--GA2` → Conditions, Yearly dossier, Journal, Input store, Renew (see *Growing area dossier*) |
| TO-02 Plan a crop season | `#t-seasons`, `#t-season--S2` |
| TO-03 Review and supervise logs | `#t-logs` (queue + supervision heatmap) |
| TO-06 Harvest and traceable batches | `#t-harvest`, `#t-batches` (QR, labels, public page preview, national sync) |
| TO-07 Plan input needs | `#t-season--S1` → Input plan, `#t-input-plans` |
| AC-05 Purchase inputs | `#t-purchase-orders` (suggestions, receive with lots/expiry) |
| AC-01 Inputs and services on credit | `#t-issues` (FEFO lots, services, member debt), `#t-stock` |
| TO-08 Reconcile inputs with logs | `#t-reconcile` |
| AC-02 Purchase produce, offset debt | `#t-purchases` |
| AC-03 Sell under offtake contract | `#t-contracts`, `#t-shipments`, `#t-einvoices`, `#t-debts` |
| AC-04 Close period and report | `#t-vouchers`, `#t-ledgers`, `#t-periods`, `#t-reports`, `#t-tax` |
| Platform (E8.4 and operations) | `#h-dashboard`, `#h-tenants`, `#h-tenant--1024`, `#h-plans`, `#h-billing`, `#h-catalogs`, `#h-templates`, `#h-health`, `#h-flags`, `#h-admins`, `#h-audit` |

## Growing area dossier

The **Yearly dossier** tab follows an approved State dossier ("Hồ sơ bổ sung thông tin vùng trồng"). The list on the left has the 12 parts in the official order; each part is checked against the data and previewed exactly as it is exported (Vietnamese/English, plus Chinese for the questionnaire, whatever the UI language).

| Part | Data comes from |
| ---- | --------------- |
| 1 Cover · 2 Area information and household locations | Growing area, plots (one coordinate per household) |
| 3 Flycam photos | Documents tab |
| 4 Input store photos · 5 Store entry and exit list | Input store tab; every input-use day in the journal needs an entry |
| 6 Harvesting process | Bilingual step editor, one photo per step |
| 7 Cultivation journal (8 columns) | Journal tab, built from logs of the **representative household** |
| 8 Monitoring equipment · 9 Pest record book (5 sections) | `#t-pests`: traps named `farmer - no. - BD/BDD`, survey rounds every 14 days |
| 10 Pest control training | `#t-pests` → IPM training (4 skills, photos) |
| 11 Cultivation & IPM appendix | Optional, cooperative guide |
| 12 种植场调查表 (7 sections) | Pre-filled; manual answers in the questionnaire drawer |

Sample states: `GA1` complete, `GA2` a missed survey round and a non-approved pesticide, `GA3` five gaps that can all be fixed on screen except one unlocated plot, `GA4` not started. Exporting with gaps lists them and saves a draft version.

## Identity provider (IDP-01..IDP-22)

IdP pages (server-rendered on `id.smartagri.vn` in the real system). Each one has a **Prototype · screen states** box at the bottom to switch states.

| Feature | Screen (hash) |
| ------- | ------------- |
| Sign-in, wrong credentials / lockout (same message), rate limit, after single sign-out | `#sign-in`, `#sign-in--invalid`, `#sign-in--limited`, `#sign-in--signedout` |
| Forgot / reset password (IDP-20), sample email, expired link | `#idp-forgot`, `#idp-forgot--sent`, `#idp-reset`, `#idp-reset--expired`, `#idp-reset--done` |
| Invitation acceptance: new account, existing account, expired (PER-17, IDP-22) | `#idp-invite`, `#idp-invite--existing`, `#idp-invite--expired`, `#idp-invite--done` |
| Sign-out confirmation, OIDC error page with correlation id | `#idp-logout`, `#idp-error`, `#idp-error--server` |
| Account self-service (IDP-21): profile, email/phone change, password, devices & apps, security activity | `#account`, `#account--security`, `#account--sessions`, `#account--activity` (user menu → *Smartagri Account*) |

Platform portal → **Identity & access**:

| Feature | Screen (hash) |
| ------- | ------------- |
| Global user accounts: lockout, disable/enable, reset link, sessions, refresh tokens, account events | `#h-users`, `#h-user--0190f3a2-6b1c-7d4e-8a21-3c5d7e9f0a13` |
| Sign-in activity: hourly chart, failing IPs, security events | `#h-signins` |
| OIDC clients & scopes per environment (read-only, seeded by the Migrator) | `#h-clients` |
| Signing key rotation, password/lockout/token policy, endpoints | `#h-idp` |

## Maps

Maps use real satellite imagery of durian orchards in Krông Pắc, Đắk Lắk, with plot boundaries, traps and GPS pins drawn on top (boundaries are sample data). By default the imagery comes from Esri World Imagery (no key needed, internet required). To use Google satellite imagery instead (Maps Static API), set your key in the browser console and reload:

```js
localStorage.setItem("sa.proto.gmapsKey", "<your Google Maps API key>")
```

## Pickers

Dropdowns and date fields are custom popovers in the same layer as the action menus (no native `<select>` or browser date picker): arrow keys move, `Enter` picks, `Esc` closes, long lists get a filter box. Asset URLs carry `?v=` so a plain reload picks up new files.

## Structure

```
index.html
assets/css/   tokens.css (light/dark tokens) · base.css · layout.css · components.css
assets/js/core/   i18n (vi/en/zh + locale formatting) · ui helpers · pickers · charts · map · store · shell
assets/js/data/   seed helpers · tenant-data (cooperative) · dossier-data (growing area dossier) · host-data (platform) · identity-data (IdP)
assets/js/pages/  auth · idp · tenant-* · host-*
```

Icons come from `../shared/icons`, the package shared with the field app; see its README to add one.

Each page file registers its own translations (`i18nAdd`), routes (`route`) and actions (`regActs`); no build step, no external libraries.
