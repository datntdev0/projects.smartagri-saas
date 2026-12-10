import { h, cx, type Child } from './h';
import { Icon, type IconName } from '../components/icon';

export type Device = 'desktop' | 'tablet' | 'mobile';

/** One step of the journey, shown as a pill in the journey bar. */
export interface JourneyStep<S> {
  /** Screen id (key of `screens`) this step happens on. */
  screen: string;
  /** Short label, e.g. "Fill in profile". Match the Steps table of the journey document. */
  label: string;
  /** Reviewer note shown in the Notes panel: what the user does, what the system answers. */
  note?: string;
  /** State merged in when the reviewer jumps straight to this step from the journey bar. */
  state?: Partial<S>;
}

export interface Journey<S extends object> {
  /** Journey id from the document, e.g. "CA-01". */
  id: string;
  name: string;
  persona: string;
  goal?: string;
  device?: Device;
  initialState: S;
  steps: JourneyStep<S>[];
  screens: Record<string, Screen<S>>;
}

export type Screen<S> = (ctx: ScreenContext<S>) => Child;

export interface ScreenContext<S> {
  /** Current prototype state. Read only: change it with set() or go(). */
  readonly state: Readonly<S>;
  /** Current screen id. */
  readonly screen: string;
  /** Navigate to a screen, optionally changing state at the same time. */
  go(screen: string, patch?: Partial<S>): void;
  /** Change state and re-render the current screen. */
  set(patch: Partial<S> | ((s: Readonly<S>) => Partial<S>)): void;
  /** Go to the screen of the next journey step. */
  next(patch?: Partial<S>): void;
  /** Go back to the previous screen. */
  back(): void;
  /** Start the journey over from step 1. */
  restart(): void;
  /** Show a toast for 2.5 s. */
  toast(message: string, tone?: 'neutral' | 'success' | 'danger'): void;
  /** Open a modal inside the device frame. `render` receives a close function. */
  openModal(render: (close: () => void) => Child): void;
  closeModal(): void;
}

export interface PrototypeOptions {
  /** 1-based step to start at (Storybook arg `step`). */
  step?: number;
  device?: Device;
  notes?: boolean;
  hotspots?: boolean;
}

/** Mount an interactive, clickable prototype of one journey. Return it from a story's render(). */
export function createPrototype<S extends object>(journey: Journey<S>, opts: PrototypeOptions = {}): HTMLElement {
  const steps = journey.steps;
  if (steps.length === 0) throw new Error(`Journey ${journey.id} has no steps`);
  for (const s of steps) {
    if (!journey.screens[s.screen]) throw new Error(`Journey ${journey.id}: step "${s.label}" uses unknown screen "${s.screen}"`);
  }

  let stepIndex = 0;
  let screen = steps[0]!.screen;
  let state: S = structuredClone(journey.initialState);
  let history: string[] = [];
  let showNotes = opts.notes ?? true;
  let showHotspots = opts.hotspots ?? false;
  const device = opts.device ?? journey.device ?? 'desktop';

  const stepsEl = h('div', { class: 'proto-steps' });
  const screenEl = h('div', { class: 'proto-screen' });
  const overlayHost = h('div');
  const toastHost = h('div', { class: 'proto-toasts' });
  const notesEl = h('aside', { class: 'proto-notes' });
  // Only the device frame carries the wireframe theme; the chrome around it stays neutral.
  const deviceEl = h('div', { class: `wf-theme proto-device proto-device--${device}` }, screenEl, overlayHost, toastHost);
  const hotspotBtn = tool('Hotspots', 'search', 'Outline clickable elements', () => { showHotspots = !showHotspots; renderChrome(); });
  const notesBtn = tool('Notes', 'info', 'Show step notes', () => { showNotes = !showNotes; renderChrome(); });

  const root = h(
    'div',
    { class: 'proto', dataset: { journey: journey.id } },
    h(
      'header',
      { class: 'proto-bar' },
      h(
        'div',
        { class: 'proto-bar__title' },
        h('span', { class: 'proto-bar__name' }, `${journey.id} · ${journey.name}`),
        h('span', { class: 'proto-bar__meta' }, `${journey.persona} · ${device}`),
      ),
      stepsEl,
      h(
        'div',
        { class: 'proto-bar__tools' },
        tool('', 'chevron-left', 'Previous step', () => jump(stepIndex - 1)),
        tool('', 'chevron-right', 'Next step', () => jump(stepIndex + 1)),
        tool('', 'arrow-left', 'Restart journey', () => jump(0)),
        hotspotBtn,
        notesBtn,
      ),
    ),
    h('div', { class: 'proto-body' }, h('div', { class: 'proto-stage' }, deviceEl), notesEl),
  );

  const ctx: ScreenContext<S> = {
    get state() { return state; },
    get screen() { return screen; },
    go(target, patch) {
      if (!journey.screens[target]) {
        ctx.toast(`Screen "${target}" is not part of this prototype`, 'danger');
        return;
      }
      history.push(screen);
      screen = target;
      if (patch) state = { ...state, ...patch };
      syncStep();
      closeOverlay();
      render();
      screenEl.scrollTop = 0;
    },
    set(patch) {
      state = { ...state, ...(typeof patch === 'function' ? patch(state) : patch) };
      render();
    },
    next(patch) {
      const nextStep = steps[Math.min(stepIndex + 1, steps.length - 1)]!;
      ctx.go(nextStep.screen, patch);
    },
    back() {
      const prev = history.pop();
      if (prev !== undefined) {
        screen = prev;
        syncStep();
      } else if (stepIndex > 0) {
        // Opened by jumping to a step: fall back to the previous step's screen.
        stepIndex -= 1;
        screen = steps[stepIndex]!.screen;
      } else return;
      closeOverlay();
      render();
    },
    restart: () => jump(0),
    toast(message, tone = 'neutral') {
      const el = h('div', { class: cx('wf-toast', tone !== 'neutral' && `wf-toast--${tone}`) }, tone === 'success' && Icon('check'), message);
      toastHost.appendChild(el);
      setTimeout(() => el.remove(), 2500);
    },
    openModal(renderModal) {
      closeOverlay();
      const overlay = h('div', { class: 'proto-overlay', onClick: (e: Event) => e.target === overlay && closeOverlay() });
      overlay.append(...toNodes(renderModal(closeOverlay)));
      overlayHost.appendChild(overlay);
    },
    closeModal: () => closeOverlay(),
  };

  /** Keep the highlighted step in line with the screen: prefer the next steps, then any step. */
  function syncStep() {
    if (steps[stepIndex]?.screen === screen) return;
    const ahead = steps.findIndex((s, i) => i > stepIndex && s.screen === screen);
    const any = steps.findIndex((s) => s.screen === screen);
    const found = ahead >= 0 ? ahead : any;
    if (found >= 0) stepIndex = found;
  }

  /** Jump to a step from the journey bar: state = initial state + every step's `state` up to it. */
  function jump(index: number) {
    if (index < 0 || index >= steps.length) return;
    stepIndex = index;
    screen = steps[index]!.screen;
    history = [];
    state = steps.slice(0, index + 1).reduce<S>((acc, s) => ({ ...acc, ...s.state }), structuredClone(journey.initialState));
    closeOverlay();
    render();
    screenEl.scrollTop = 0;
  }

  function closeOverlay() {
    overlayHost.replaceChildren();
  }

  function render() {
    screenEl.replaceChildren(...toNodes(journey.screens[screen]!(ctx)));
    renderChrome();
  }

  function renderChrome() {
    stepsEl.replaceChildren(
      ...steps.map((s, i) =>
        h(
          'button',
          {
            type: 'button',
            class: cx('proto-step', i < stepIndex && 'is-done', i === stepIndex && 'is-current'),
            title: s.note ?? s.label,
            onClick: () => jump(i),
          },
          h('span', { class: 'proto-step__num' }, String(i + 1)),
          s.label,
        ),
      ),
    );
    stepsEl.children[stepIndex]?.scrollIntoView({ block: 'nearest', inline: 'nearest' });

    const step = steps[stepIndex]!;
    notesEl.hidden = !showNotes;
    notesEl.replaceChildren(...toNodes([
      h('div', { class: 'proto-notes__label' }, `Step ${stepIndex + 1} of ${steps.length}`),
      h('div', { class: 'proto-notes__title' }, step.label),
      step.note && h('div', { class: 'proto-notes__text' }, step.note),
      h('div', { class: 'proto-notes__label' }, 'Screen'),
      h('div', null, h('code', null, screen)),
      h('div', { class: 'proto-notes__label' }, 'Persona'),
      h('div', null, journey.persona),
      journey.goal && [h('div', { class: 'proto-notes__label' }, 'Goal'), h('div', { class: 'proto-notes__text' }, journey.goal)],
    ]));
    root.classList.toggle('proto--hotspots', showHotspots);
    hotspotBtn.classList.toggle('is-active', showHotspots);
    notesBtn.classList.toggle('is-active', showNotes);
  }

  jump(Math.min(Math.max((opts.step ?? 1) - 1, 0), steps.length - 1));
  return root;
}

/** Toolbar button of the prototype chrome (neutral, not themed). */
function tool(label: string, icon: IconName, title: string, onClick: () => void) {
  return h('button', { type: 'button', class: cx('proto-tool', !label && 'proto-tool--icon'), title, onClick }, Icon(icon), label);
}

function toNodes(child: Child): Node[] {
  const frag = document.createDocumentFragment();
  const wrap = h('div', null, child);
  frag.append(...wrap.childNodes);
  return [...frag.childNodes];
}
