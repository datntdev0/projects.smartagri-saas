## Overview

Smartagri is a multi-tenant SaaS platform for Vietnamese agricultural cooperatives. Its design language is engineered and calm: hairline-bordered surfaces, a single electric-green accent (`{colors.primary}` `#00d992`) reserved for primary actions, live status and the brand leaf glyph, and a typography system that pairs sentence-case Inter with a monospace face for codes, identifiers and numeric counters (growing area codes such as `66-PUC-SR0012-00031`, batch codes, voucher numbers, tax codes).

The system ships **two themes from one token set**: a **light theme** (default) for long office sessions — accountants and administrators working at a desk in daylight — and a **dark theme** for low-light use and for users who prefer it. Both themes share every size, radius, spacing and component rule; only colour tokens change. A third mode, **system**, follows the operating system preference.

The decorative system stays restrained in both themes. No gradient mesh, no atmospheric backdrop, no illustration suite inside the application. Identity comes from small typographic moments — a green code chip, a hairline card against the canvas, a green active indicator in the sidebar — and from precision: every card has a hairline border, every code has a copy button, every metric uses tabular figures.

Type stays calm. Page titles sit at 24 px weight 700 with tight tracking; section and card titles step down to 16–20 px weight 600. Body copy in the application is 14 px Inter at line-height 1.5, because admin screens are dense; long-form copy (empty states, onboarding) uses 16 px at 1.65.

**Key Characteristics:**
- A single electric-green accent `{colors.primary}` carries every primary CTA, active navigation indicator, live/sync status and the brand glyph, in both themes. No second brand accent.
- Two themes, one token set: light (default) and dark, switched by the `data-theme` attribute on `<html>`; `system` follows `prefers-color-scheme`.
- Hairline-bordered surfaces (`{colors.hairline}`) are the primary chrome in both themes. Light adds a very soft shadow only to floating layers (menus, drawers, modals, toasts).
- A semantic palette (success, warning, danger, info) exists for application states; it never replaces the brand green for CTAs.
- Inter + mono carry every typographic role. Mono is reserved for codes, identifiers, command snippets and metric counters.
- Buttons are tight 6 px rounded rectangles; only status tags use the 9999 px full pill.
- Built for three UI languages — Vietnamese (`vi`, default), English (`en`) and Simplified Chinese (`zh`) — with a CJK fallback stack and layouts that tolerate 30–40% text growth.

## Themes

### Mechanism
- Themes are applied with `data-theme="light"` or `data-theme="dark"` on the root element. When the user chooses **system**, the attribute is removed and `prefers-color-scheme` decides.
- All colours are consumed through semantic CSS custom properties (`--sa-canvas`, `--sa-ink`, …). Components never reference raw hex values.
- `color-scheme` is set per theme so native controls (scrollbars, date pickers, selects) match.
- The choice is persisted per user (browser storage in the prototype; user preference in the product) and applied before first paint to avoid a flash.
- Dark is **selected, not inverted**: each dark token is chosen against the dark canvas. Data-viz colours have their own dark steps (see *Data Visualization*).

### Colour tokens

| Token | CSS variable | Light | Dark | Use |
|---|---|---|---|---|
| `{colors.canvas}` | `--sa-canvas` | `#f7f7f6` | `#101010` | Page background behind the app shell. |
| `{colors.surface}` | `--sa-surface` | `#ffffff` | `#151515` | Cards, sidebar, top bar, tables, drawers. |
| `{colors.surface-soft}` | `--sa-surface-soft` | `#f2f2f0` | `#1a1a1a` | Table headers, hovered rows, code blocks, inset wells. |
| `{colors.surface-sunken}` | `--sa-surface-sunken` | `#ebebe8` | `#0c0c0c` | Map wells, chart backdrops, progress tracks. |
| `{colors.hairline}` | `--sa-hairline` | `#e4e2df` | `#3d3a39` | 1 px borders: cards, inputs, buttons, dividers. |
| `{colors.hairline-soft}` | `--sa-hairline-soft` | `#efedea` | `#2a2827` | Row dividers inside tables and lists. |
| `{colors.hairline-strong}` | `--sa-hairline-strong` | `#cfccc8` | `#5a5655` | Hovered inputs, emphasised card borders. |
| `{colors.ink-strong}` | `--sa-ink-strong` | `#0a0a0a` | `#ffffff` | Page titles, key figures. |
| `{colors.ink}` | `--sa-ink` | `#161616` | `#f2f2f2` | Default text. |
| `{colors.body}` | `--sa-body` | `#4a4a4a` | `#bdbdbd` | Secondary text, descriptions. |
| `{colors.mute}` | `--sa-mute` | `#646971` | `#8b949e` | Captions, placeholders, table header labels (≥ 4.5:1 on every light surface). |
| `{colors.primary}` | `--sa-primary` | `#00d992` | `#00d992` | Primary button fill, active indicator, live dot, brand glyph. |
| `{colors.primary-hover}` | `--sa-primary-hover` | `#00c483` | `#2fe0a6` | Primary button hover. |
| `{colors.on-primary}` | `--sa-on-primary` | `#06120d` | `#06120d` | Text and icons on primary fill. |
| `{colors.primary-ink}` | `--sa-primary-ink` | `#047a53` | `#2fd6a1` | Links, active nav label, selected tab — green used as text. |
| `{colors.primary-soft}` | `--sa-primary-soft` | `#e3f9f0` | `rgba(0,217,146,0.12)` | Selected row, active nav background, ghost-button hover. |
| `{colors.focus}` | `--sa-focus` | `#00b37a` | `#2fd6a1` | 2 px focus ring (offset 2 px). |
| `{colors.overlay}` | `--sa-overlay` | `rgba(16,16,16,0.32)` | `rgba(0,0,0,0.6)` | Scrim behind drawers and modals. |

Note on light-theme green: `#00d992` is a fill colour. On a light surface it never carries text; text-green uses `{colors.primary-ink}` (`#047a53`, 5.3:1 on white).

### Semantic palette

Every state colour has three roles: **text/icon** (`fg`), **soft background** (`bg`) and **border** (`bd`). A state colour always ships with an icon or a label — never colour alone.

| State | Light fg | Light bg | Light bd | Dark fg | Dark bg | Dark bd | Use |
|---|---|---|---|---|---|---|---|
| success | `#067a52` | `#e6f6ee` | `#b6e5cd` | `#3ddc97` | `rgba(61,220,151,0.12)` | `rgba(61,220,151,0.32)` | Approved, posted, synced, met, paid. |
| warning | `#9a5b00` | `#fff4e0` | `#f6d9a4` | `#f5b544` | `rgba(245,181,68,0.12)` | `rgba(245,181,68,0.32)` | Expiring, waiting, partial, near threshold. |
| danger | `#c42b2b` | `#fdecec` | `#f5c2c2` | `#ff6b6b` | `rgba(255,107,107,0.12)` | `rgba(255,107,107,0.32)` | Rejected, failed, unmet, overdue, non-approved pesticide, inside PHI. |
| info | `#1d64c8` | `#e8f1fd` | `#bcd5f6` | `#6aa8ff` | `rgba(106,168,255,0.12)` | `rgba(106,168,255,0.32)` | Draft, informational, in progress. |
| neutral | `#4a4a4a` | `#f2f2f0` | `#e4e2df` | `#bdbdbd` | `#1f1f1f` | `#3d3a39` | Inactive, cancelled, archived. |

### Data Visualization

Charts use a categorical palette validated for colour-vision deficiency in both themes (adjacent CVD ΔE ≥ 21, normal-vision ΔE ≥ 22). Slots are assigned in fixed order and follow the entity, never its rank.

| Slot | Hue | Light | Dark |
|---|---|---|---|
| 1 | green (brand family) | `#0b9e6c` | `#12b07a` |
| 2 | blue | `#257de0` | `#338ced` |
| 3 | orange | `#f47230` | `#e76624` |
| 4 | violet | `#6a4ce2` | `#9887ef` |

- Light slot 3 sits at 2.9:1 on white: charts using it always carry a legend, tooltip and table view.
- Gridlines use `{colors.hairline-soft}`, axes `{colors.hairline}`, tick labels `{colors.mute}`. Text never wears a series colour.
- Reference lines (thresholds, targets) are 1.5 px dashed in `{colors.mute}` with their name and value at the end.
- Status colours in charts reuse the semantic palette and always pair with an icon and label.

## Colors

### Brand & Accent
- **Electric Green** (`{colors.primary}` — `#00d992`): the single brand accent in both themes. Every primary CTA, active indicator, live/sync status and the brand glyph. Reserved.
- **Primary Ink** (`{colors.primary-ink}` — light `#047a53`, dark `#2fd6a1`): green as text — links, the active navigation label, the selected tab.
- **Primary Soft** (`{colors.primary-soft}`): a tinted background for selected and active states.

### Surface
- Light: a warm off-white canvas (`#f7f7f6`) with pure white surfaces; borders are warm greys that echo the dark hairline.
- Dark: the near-black canvas (`#101010`) with surfaces one step lighter (`#151515`) and the warm `#3d3a39` hairline.

### Text
- Four text levels in both themes: ink-strong, ink, body, mute. Body and mute both meet 4.5:1 on their surface.

## Typography

### Font Family
1. **Inter** for every display, body, button and label role. Weights 400 / 500 / 600 / 700. OpenType features `"calt"`, `"rlig"` and `"tnum"` (tabular figures in tables and metrics) are enabled.
2. **JetBrains Mono** (SF Mono, Menlo, Consolas fallbacks) for codes, identifiers, inline snippets and counters. Weights 400 / 500 / 600.
3. **CJK fallback** for Chinese UI text: `"PingFang SC", "Microsoft YaHei", "Noto Sans SC", sans-serif`, appended to the Inter stack so Latin glyphs keep Inter.

Font stack: `Inter, "PingFang SC", "Microsoft YaHei", "Noto Sans SC", system-ui, -apple-system, "Segoe UI", Roboto, sans-serif`.

### Hierarchy

| Token | Size | Weight | Line Height | Letter Spacing | Use |
|---|---|---|---|---|---|
| `{typography.display-xl}` | 48px | 400 | 52px | -0.65px | Sign-in and onboarding hero. |
| `{typography.display-lg}` | 32px | 400 | 38px | -0.9px | Empty-state and wizard headlines. |
| `{typography.display-md}` | 24px | 700 | 32px | -0.6px | Page titles. |
| `{typography.display-sm}` | 18px | 600 | 26px | -0.2px | Card titles, drawer titles. |
| `{typography.metric}` | 28px | 600 | 34px | -0.6px | KPI values (tabular figures). |
| `{typography.eyebrow}` | 12px | 600 | 16px | 0.6px | Uppercase group labels in the sidebar (Latin only; CJK renders without uppercase and tracking). |
| `{typography.body-lg}` | 16px | 400 | 26px | 0 | Long-form copy, onboarding. |
| `{typography.body-md}` | 14px | 400 | 21px | 0 | Default application body. |
| `{typography.body-md-strong}` | 14px | 600 | 21px | 0 | Emphasised inline body, table primary column. |
| `{typography.body-sm}` | 13px | 400 | 19px | 0 | Table cells in dense mode, secondary lines. |
| `{typography.caption}` | 12px | 500 | 16px | 0 | Table headers, badges, hints. |
| `{typography.code}` | 13px | 400 | 18px | 0 | Codes, identifiers, snippets. |
| `{typography.code-strong}` | 13px | 600 | 18px | 0 | Emphasised codes (growing area code on a detail page). |
| `{typography.button-md}` | 14px | 600 | 20px | 0 | Button labels. |

### Principles
- Calm display: page titles are bold but small; hero text is regular weight. The interface reads like well-set documentation.
- Two faces carry the technical voice: Inter for narrative, mono for anything that is an identifier.
- Numbers align: tables and KPI tiles use tabular figures; money right-aligned; units in mute.
- Language growth: labels never truncate silently — they wrap or show a tooltip; buttons size to content.

## Layout

### Spacing System
- **Base unit**: 4 px.
- **Tokens**: `{spacing.xxs}` 2 · `{spacing.xs}` 4 · `{spacing.sm}` 8 · `{spacing.md}` 12 · `{spacing.lg}` 16 · `{spacing.xl}` 20 · `{spacing.2xl}` 24 · `{spacing.3xl}` 32 · `{spacing.4xl}` 40 · `{spacing.5xl}` 48 · `{spacing.6xl}` 64 px.
- **Page padding**: `{spacing.2xl}` 24 px desktop, `{spacing.lg}` 16 px mobile.
- **Card interior padding**: `{spacing.xl}` 20 px; dense cards 16 px.

### App Shell
- **Sidebar** 248 px (collapsible to 64 px icon rail), surface background, hairline right border. Holds the workspace switcher (platform or cooperative), grouped navigation and the plan/usage footer.
- **Top bar** 56 px, surface background, hairline bottom border. Holds breadcrumbs, the command palette trigger (`Ctrl/⌘ K`), language switcher, theme switcher, notifications and the user menu.
- **Content** max width 1440 px, fluid below; grids use 12 columns with 16–24 px gutters.

### Responsive Strategy

| Name | Width | Key Changes |
|---|---|---|
| Mobile | < 768px | Sidebar becomes an off-canvas drawer; KPI tiles 2-up; tables scroll horizontally; split views stack. |
| Tablet | 768–1199px | Sidebar collapses to icon rail; cards 2-up. |
| Desktop | ≥ 1200px | Full sidebar, 3–4-up grids, split views side by side. |

#### Touch Targets
Default controls are 36 px tall on desktop (dense admin UI) and 44 px on touch layouts (`pointer: coarse`), meeting WCAG 2.5.8.

## Elevation & Depth

| Level | Light | Dark | Use |
|---|---|---|---|
| Level 0 — Flat | none | none | Canvas, full-bleed bands. |
| Level 1 — Hairline | 1 px `{colors.hairline}` | 1 px `{colors.hairline}` | Cards, inputs, buttons, tables. |
| Level 2 — Raised | hairline + `0 1px 2px rgba(16,16,16,.04), 0 4px 16px rgba(16,16,16,.06)` | hairline + `0 0 15px rgba(92,88,85,.2)` | Menus, popovers, hovered interactive cards. |
| Level 3 — Overlay | `0 24px 64px rgba(16,16,16,.18), 0 0 0 1px rgba(16,16,16,.06)` | `0 20px 60px rgba(0,0,0,.7), 0 0 0 1px rgba(148,163,184,.1) inset` | Drawers, modals, command palette, toasts. |

### Decorative Depth
- A 2 px `{colors.primary}` left indicator marks the active sidebar item; a 2 px bottom indicator marks the selected tab.
- A 1 px dashed `{colors.hairline}` divider separates optional sections (wizard skip areas, dossier appendices).

## Shapes

| Token | Value | Use |
|---|---|---|
| `{rounded.none}` | 0px | Full-bleed bands, table cells. |
| `{rounded.xs}` | 4px | Code chips, checkboxes, small tags. |
| `{rounded.sm}` | 6px | Buttons, inputs, menu items. |
| `{rounded.md}` | 8px | Cards, tables, drawers' inner panels. |
| `{rounded.lg}` | 12px | Modals, command palette. |
| `{rounded.pill}` | 9999px | Status badges, filter chips. |
| `{rounded.full}` | 9999px | Avatars, icon containers. |

## Components

### Buttons
- **`button-primary`** — background `{colors.primary}`, text `{colors.on-primary}`, `{typography.button-md}`, padding 8 × 14 px, `{rounded.sm}`. Hover `{colors.primary-hover}`. One per view region.
- **`button-secondary`** — background `{colors.surface}`, text `{colors.ink}`, 1 px `{colors.hairline}`; hover border `{colors.hairline-strong}`, background `{colors.surface-soft}`.
- **`button-ghost`** — transparent, text `{colors.body}`; hover `{colors.surface-soft}`. For toolbar and row actions.
- **`button-danger`** — background `{colors.danger-fg}`, white text. Only for destructive confirmations inside a modal.
- **`button-icon`** — 36 × 36 px ghost button with a 18 px icon and an accessible label/tooltip.

### Status & Tags
- **`badge`** — pill, `{typography.caption}`, padding 2 × 8 px, semantic `bg` + `fg` + 1 px `bd`, leading 6 px dot. Every badge has a text label.
- **`code-chip`** — `{colors.surface-soft}` background, mono `{typography.code}`, `{rounded.xs}`, optional copy button.
- **`filter-chip`** — pill, hairline border; selected state uses `{colors.primary-soft}` background and `{colors.primary-ink}` text, with a count.

### Cards & Containers
- **`card`** — `{colors.surface}`, 1 px `{colors.hairline}`, `{rounded.md}`, padding `{spacing.xl}`. Header row: `{typography.display-sm}` title, optional actions right.
- **`kpi-tile`** — card with label (`{typography.caption}`, mute), value (`{typography.metric}`), delta (signed, semantic colour + arrow icon, vs a named period) and optional sparkline.
- **`alert-banner`** — semantic soft background, 1 px semantic border, icon, title, one line of detail and an action.

### Data Display
- **`data-table`** — surface background inside a card; header `{colors.surface-soft}` with `{typography.caption}` mute labels; rows 44 px (36 px dense), `{colors.hairline-soft}` dividers; hover `{colors.surface-soft}`; selected `{colors.primary-soft}`. Numbers right-aligned with tabular figures. Toolbar above: search, filter chips, view actions.
- **`description-list`** — two-column label/value pairs; label mute caption, value body-md.
- **`timeline`** — vertical rail in `{colors.hairline}`, 10 px nodes in semantic colour.
- **`stage-gantt`** — horizontal bars per growth stage with a `{colors.primary}` today marker.
- **`map-well`** — `{colors.surface-sunken}` background, plot polygons tinted per growing area, hairline outline, selected plot outlined in `{colors.primary}`.

### Inputs & Forms
- **`text-input`** — `{colors.surface}` background (`{colors.surface-soft}` in dark), 1 px `{colors.hairline}`, `{typography.body-md}`, padding 8 × 12 px, `{rounded.sm}`, height 36 px. Focus: 2 px `{colors.focus}` ring. Error: danger border + message.
- **`select`**, **`textarea`**, **`checkbox`**, **`radio`**, **`switch`** share the same chrome; checked states use `{colors.primary}` fill with `{colors.on-primary}` glyph.
- **`segmented`** — pill group on `{colors.surface-soft}`; selected segment `{colors.surface}` with Level 2 shadow (light) or hairline (dark).

### Navigation
- **`sidebar-item`** — 36 px row, 18 px icon, `{typography.body-md}`, text `{colors.body}`; hover `{colors.surface-soft}`; active `{colors.primary-soft}` background, `{colors.primary-ink}` text, 2 px `{colors.primary}` left indicator.
- **`workspace-switcher`** — top of sidebar: logo/avatar, workspace name, scope label (Platform / Cooperative); opens a menu listing workspaces.
- **`tabs`** — text tabs with 2 px bottom indicator in `{colors.primary}`; counts in a neutral badge.
- **`breadcrumbs`** — mute caption separated by chevrons; last item ink.
- **`command-palette`** — Level 3 overlay, `{rounded.lg}`, search input and grouped results; opened by `Ctrl/⌘ K`.

### Overlays & Feedback
- **`drawer`** — right side, 480–720 px, Level 3, header with title and close, sticky footer with actions.
- **`modal`** — centred, 440–640 px, `{rounded.lg}`, Level 3.
- **`toast`** — bottom-right, surface, Level 3, semantic icon, 4 s auto-dismiss, optional action.
- **`empty-state`** — centred icon in a `{colors.surface-soft}` circle, `{typography.display-sm}` title, one line of body and one primary action.
- **`stepper`** — numbered steps; done steps show a check on `{colors.primary}`, current step `{colors.primary-ink}` label.

## Do's and Don'ts

### Do
- Reserve `{colors.primary}` for primary CTAs, active indicators, live/sync status and the brand glyph — in both themes.
- Consume colours only through semantic tokens so both themes stay in step.
- Build surfaces with 1 px `{colors.hairline}` borders. In light, add the soft Level 2/3 shadow only to floating layers.
- Pair Inter (sentence case) with mono for codes and identifiers; use tabular figures for numbers.
- Pair every semantic colour with an icon or a label.
- Test every screen in light, dark, and in all three languages (vi, en, zh).

### Don't
- Don't use `#00d992` as text on a light surface; use `{colors.primary-ink}`.
- Don't use the primary green as a body-text fill or for decorative fills.
- Don't put soft drop-shadows on in-flow cards; elevation in flow is the hairline.
- Don't invert colours automatically for dark — every dark token is chosen.
- Don't render page titles in heavy display sizes; keep display calm.
- Don't hard-code widths for labels; Vietnamese and English text can be 40% longer than Chinese.
- Don't replace Inter or the mono family.
