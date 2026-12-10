import { h, cx, type Child } from '../runtime/h';
import { Icon, type IconName } from './icon';
import { Avatar, Button, Spacer } from './basic';

/* ---------- Desktop app shell ---------- */

export interface NavItem {
  id: string;
  label: string;
  icon?: IconName;
  /** Optional section heading shown above this item. */
  group?: string;
}

export interface AppShellOptions {
  brand: string;
  nav: NavItem[];
  active?: string;
  onNavigate?: (id: string) => void;
  user?: string;
  /** Extra content on the right of the top bar, before the user avatar. */
  topbar?: Child;
}

/** Sidebar + top bar layout for desktop web apps. */
export function AppShell(opts: AppShellOptions, ...content: Child[]) {
  let lastGroup: string | undefined;
  const items: Child[] = [];
  for (const item of opts.nav) {
    if (item.group && item.group !== lastGroup) {
      items.push(h('div', { class: 'wf-app__nav-group' }, item.group));
      lastGroup = item.group;
    }
    items.push(
      h(
        'button',
        {
          type: 'button',
          class: cx('wf-nav-item', item.id === opts.active && 'is-active'),
          dataset: opts.onNavigate ? { hotspot: '' } : undefined,
          onClick: opts.onNavigate && (() => opts.onNavigate!(item.id)),
        },
        item.icon && Icon(item.icon),
        item.label,
      ),
    );
  }
  return h(
    'div',
    { class: 'wf-app' },
    h('div', { class: 'wf-app__brand' }, h('span', { class: 'wf-app__logo' }), opts.brand),
    h('div', { class: 'wf-app__topbar' }, Spacer(), opts.topbar, Button('', { variant: 'ghost', icon: 'bell' }), opts.user && Avatar(opts.user)),
    h('nav', { class: 'wf-app__nav' }, items),
    h('main', { class: 'wf-app__main' }, ...content),
  );
}

export interface PageHeaderOptions {
  title: Child;
  subtitle?: Child;
  breadcrumb?: { label: string; onClick?: () => void }[];
  actions?: Child;
}

export function PageHeader(opts: PageHeaderOptions) {
  return h(
    'div',
    { class: 'wf-page-header' },
    h(
      'div',
      { class: 'wf-page-header__main' },
      opts.breadcrumb &&
        h(
          'div',
          { class: 'wf-breadcrumb' },
          opts.breadcrumb.map((b, i) => [
            i > 0 && Icon('chevron-right', { size: 12 }),
            b.onClick ? h('button', { type: 'button', class: 'wf-link', dataset: { hotspot: '' }, onClick: b.onClick }, b.label) : h('span', null, b.label),
          ]),
        ),
      h('h1', { class: 'wf-heading wf-heading--1' }, opts.title),
      opts.subtitle && h('p', { class: 'wf-text--muted' }, opts.subtitle),
    ),
    opts.actions && h('div', { class: 'wf-page-header__actions' }, opts.actions),
  );
}

/* ---------- Mobile shell ---------- */

export interface MobileShellOptions {
  title: Child;
  onBack?: () => void;
  actions?: Child;
  tabs?: NavItem[];
  activeTab?: string;
  onTab?: (id: string) => void;
}

/** Header + scrollable content + optional bottom tab bar, for phone screens. */
export function MobileShell(opts: MobileShellOptions, ...content: Child[]) {
  return h(
    'div',
    { class: 'wf-mobile' },
    h(
      'header',
      { class: 'wf-mobile__header' },
      opts.onBack && Button('', { variant: 'ghost', icon: 'arrow-left', onClick: opts.onBack }),
      h('div', { class: 'wf-mobile__title' }, opts.title),
      opts.actions,
    ),
    h('div', { class: 'wf-mobile__content' }, ...content),
    opts.tabs &&
      h(
        'nav',
        { class: 'wf-mobile__tabs' },
        opts.tabs.map((t) =>
          h(
            'button',
            {
              type: 'button',
              class: cx('wf-mobile__tab', t.id === opts.activeTab && 'is-active'),
              dataset: opts.onTab ? { hotspot: '' } : undefined,
              onClick: opts.onTab && (() => opts.onTab!(t.id)),
            },
            t.icon && Icon(t.icon),
            t.label,
          ),
        ),
      ),
  );
}

/** Centered column on a light background: sign-in, sign-up, confirmation pages. */
export function CenterLayout(...content: Child[]) {
  return h('div', { class: 'wf-center' }, h('div', { class: 'wf-stack', style: { gap: 16 } }, ...content));
}

/* ---------- Modal ---------- */

export interface ModalOptions {
  title: Child;
  body: Child;
  footer?: Child;
  onClose?: () => void;
}

/** Modal panel. Open it with ctx.openModal(close => Modal({...})) so it renders inside the device frame. */
export function Modal(opts: ModalOptions) {
  return h(
    'div',
    { class: 'wf-modal', role: 'dialog' },
    h(
      'div',
      { class: 'wf-modal__header' },
      h('div', { class: 'wf-modal__title' }, opts.title),
      opts.onClose && Button('', { variant: 'ghost', icon: 'x', size: 'sm', onClick: opts.onClose }),
    ),
    h('div', { class: 'wf-modal__body' }, opts.body),
    opts.footer && h('div', { class: 'wf-modal__footer' }, opts.footer),
  );
}
