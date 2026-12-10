# Smartagri SaaS – Wireframe

Interactive wireframes of the key user journeys, one Storybook story per journey. Built with the `design-wireframe` skill.

```bash
npm install          # or: pnpm install --ignore-workspace
npm run storybook    # http://localhost:6006
npm run build        # static build in storybook-static/
npm run typecheck
```

## Journeys

<!-- Kept up to date by the design-wireframe skill. -->

| ID | Journey | Group | Persona | Device | Document | Version |
| -- | ------- | ----- | ------- | ------ | -------- | ------- |
| CA-01 | Onboard the cooperative | Cooperative Onboarding | Cooperative administrator | desktop | [ca-01-onboard-the-cooperative.md](journeys/ca-01-onboard-the-cooperative.md) | Implemented |
| CA-02 | Enroll members, households and plots | Cooperative Onboarding | Cooperative administrator | desktop | [ca-02-enroll-members-households-and-plots.md](journeys/ca-02-enroll-members-households-and-plots.md) | Implemented |
| TO-01 | Register a growing area code | Growing Area Management | Technical officer | desktop | [to-01-register-a-growing-area-code.md](journeys/to-01-register-a-growing-area-code.md) | Implemented |
| TO-04 | Monitor pests in a growing area | Growing Area Management | Technical officer | desktop | [to-04-monitor-pests-in-a-growing-area.md](journeys/to-04-monitor-pests-in-a-growing-area.md) | Implemented |
| TO-02 | Plan a crop season | Crop Season and Farming Log | Technical officer | desktop | [to-02-plan-a-crop-season.md](journeys/to-02-plan-a-crop-season.md) | Implemented |
| FA-01 | Log a farming activity in the field | Crop Season and Farming Log | Farmer | mobile | [fa-01-log-a-farming-activity-in-the-field.md](journeys/fa-01-log-a-farming-activity-in-the-field.md) | Implemented |
| TO-03 | Review and supervise farming logs | Crop Season and Farming Log | Technical officer | desktop | [to-03-review-and-supervise-farming-logs.md](journeys/to-03-review-and-supervise-farming-logs.md) | Implemented |
| FA-02 | Correct a rejected log | Crop Season and Farming Log | Farmer | mobile | [fa-02-correct-a-rejected-log.md](journeys/fa-02-correct-a-rejected-log.md) | Implemented |
| FA-03 | Harvest within the pre-harvest interval | Harvest and Traceability | Farmer | mobile | [fa-03-harvest-within-the-pre-harvest-interval.md](journeys/fa-03-harvest-within-the-pre-harvest-interval.md) | Implemented |

## Layout

```
.storybook/              # Storybook config: main.ts, preview.ts (Storybook's own UI keeps its default theme)
src/
├── components/          # Vanilla components (Button, Input, Table, AppShell, MobileShell, ...)
│   ├── site.ts          # Website blocks (SiteShell, Hero, Section, MediaCard, Chip, Accordion, Carousel, ...)
│   ├── catalog.story.ts # COMPONENTS/Catalog: app components
│   └── site.story.ts    # COMPONENTS/Site: website blocks composed into Home and Listing pages
├── runtime/
│   ├── h.ts             # h(tag, props, ...children): DOM helper
│   └── prototype.ts     # createPrototype(journey): journey bar, device frame, notes, hotspots
├── styles/              # tokens.css (two themes), base.css, components.css, site.css, prototype.css; all scoped, see Theme
├── apps/                # (per project) shell helper per app: brand, nav, user
└── data/                # (per project) shared sample data
journeys/
├── <name>.md            # Journey document: steps, flow, screens, sample data
└── <name>.story.ts      # Journey prototype → JOURNEYS/<Group>/<Journey Name>
```

## Theme

Two themes share the same `--wf-*` tokens (`src/styles/tokens.css`):

| Theme                  | Look                                                                                                   |
| ---------------------- | ------------------------------------------------------------------------------------------------------ |
| **Lo-fi** (default)    | Grayscale low-fidelity wireframe: solid grey media blocks, dark square buttons, regular-weight headings, grey bands, dark footer |
| **White / blue**       | Cleaner mid-fidelity look: white surfaces, blue accent, rounded corners, crossed image placeholders    |

Switch with the **Theme** menu in the Storybook toolbar. The project default is `initialGlobals.wfTheme` in `.storybook/preview.ts`.

The theme belongs to the wireframe components only. Storybook's own UI (sidebar, toolbar, panels, docs pages) keeps its default look.

- Every token and base rule is scoped to the `.wf-theme` class; no rule targets `:root`, `body` or bare tags. The reset uses `:where()` so it never overrides a component class.
- The theme switch only sets `data-wf-theme` on the preview `<html>`; the blue tokens apply to `[data-wf-theme="blue"] .wf-theme`.
- `createPrototype` puts `.wf-theme` on the device frame, so only the screens are themed. The prototype chrome around it (journey bar, Notes, Hotspots) is review tooling with its own neutral `--proto-*` colors.
- A story that renders components outside a prototype wraps them in `.wf-theme`, as the decorators in `catalog.story.ts` and `site.story.ts` do.

## Components

| Kind      | Components                                                                                      |
| --------- | ----------------------------------------------------------------------------------------------- |
| Layout    | `VStack`, `HStack`, `Grid` (`bordered` for listing grids), `Spacer`, `Divider`                   |
| Text      | `Heading`, `Text`, `Link`, `Icon`                                                               |
| Actions   | `Button`, `Chip`, `ChipGroup`                                                                   |
| Forms     | `Form`, `Field`, `Input`, `SearchInput`, `Select`, `Textarea`, `Checkbox`                        |
| Data      | `Card`, `Stat`, `Table`, `List`, `KeyValue`, `Tabs`, `Stepper`, `Badge`, `Avatar`, `MediaCard`  |
| Feedback  | `Alert`, `EmptyState`, `Skeleton`, `Placeholder`, `Modal` (via `ctx.openModal`)                 |
| App shells | `AppShell` (desktop sidebar + top bar), `MobileShell`, `CenterLayout`, `PageHeader`            |
| Website   | `SiteShell`, `AnnouncementBar`, `SiteHeader`, `SiteFooter`, `Logo`, `Hero`, `Section` (`tone: 'band'`), `FeatureTile`, `Accordion`, `Carousel` |

## Writing a journey story

A journey is a set of **screens** (functions that return DOM) plus the **steps** of the happy path. `createPrototype` mounts them inside a device frame with a journey bar (one pill per step), Prev / Next / Restart, a Notes panel and a Hotspots toggle that outlines everything clickable.

```ts
import type { Meta, StoryObj } from '@storybook/html-vite';
import { createPrototype, type Journey, CenterLayout, Heading, Button } from '../src';

interface State { name?: string }

const journey: Journey<State> = {
  id: 'XX-01',
  name: 'Do something',
  persona: 'Persona',
  goal: 'What the persona achieves.',
  device: 'desktop',                       // 'desktop' | 'tablet' | 'mobile'
  initialState: {},
  steps: [
    { screen: 'start', label: 'Start', note: 'User action → system response.' },
    { screen: 'done', label: 'Finish', state: { name: 'Seeded when jumping here' } },
  ],
  screens: {
    start: (ctx) => CenterLayout(Heading('Start', 1), Button('Continue', { variant: 'primary', onClick: () => ctx.next() })),
    done: (ctx) => CenterLayout(Heading(`Done, ${ctx.state.name}`, 1)),
  },
};

const meta: Meta<{ step: number }> = {
  title: 'JOURNEYS/<Group>/Do something',   // string literal: Storybook reads it statically
  args: { step: 1 },
  argTypes: { step: { control: { type: 'range', min: 1, max: journey.steps.length, step: 1 } } },
};
export default meta;

export const Prototype: StoryObj<{ step: number }> = {
  name: 'Do something',                     // same as the last title segment → shown as a single leaf
  render: (args) => createPrototype(journey, { step: args.step }),
};
```

### Screen context (`ctx`)

| Member                       | Does                                                                 |
| ---------------------------- | -------------------------------------------------------------------- |
| `ctx.state`                  | Current state (read only)                                            |
| `ctx.go(screen, patch?)`     | Navigate to a screen, optionally changing state                     |
| `ctx.set(patch \| fn)`       | Change state and re-render the current screen                       |
| `ctx.next(patch?)`           | Go to the screen of the next step                                   |
| `ctx.back()` / `ctx.restart()` | Previous screen / step 1 with the initial state                   |
| `ctx.toast(text, tone?)`     | Toast inside the device frame (`neutral`, `success`, `danger`)      |
| `ctx.openModal(close => …)` / `ctx.closeModal()` | Modal inside the device frame                  |

### Rules

- Build screens from `src` components; use `h()` for anything else. No frameworks, no network, no external images: use `Placeholder('Map', { icon: 'map' })`.
- Colors only from the `--wf-*` tokens in `src/styles/tokens.css`. Do not add global CSS (`:root`, `body`, bare tags): scope new rules to `.wf-theme` or a `wf-` class.
- No dead clicks: anything outside the journey answers with `ctx.toast('Not part of this journey')`.
- Do not call `ctx.set()` on every keystroke (re-render drops focus); read values in `Form(onSubmit, ...)`.
- New generic component → `src/components/`, export it from `src/components/index.ts`, show it in `catalog.story.ts`.
