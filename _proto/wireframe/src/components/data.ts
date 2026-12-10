import { h, cx, type Child } from '../runtime/h';
import { Icon, type IconName } from './icon';
import type { Tone } from './basic';

/* ---------- Card ---------- */

export interface CardOptions {
  title?: Child;
  actions?: Child;
  padding?: number;
  onClick?: () => void;
}

export function Card(opts: CardOptions, ...children: Child[]) {
  return h(
    'section',
    {
      class: cx('wf-card', opts.onClick && 'wf-card--clickable'),
      dataset: opts.onClick ? { hotspot: '' } : undefined,
      onClick: opts.onClick,
    },
    (opts.title || opts.actions) &&
      h('header', { class: 'wf-card__header' }, h('div', { class: 'wf-card__title' }, opts.title), opts.actions),
    children.length > 0 && h('div', { class: 'wf-card__body', style: { padding: opts.padding ?? '' } }, ...children),
  );
}

/** A metric tile: label, big value, optional trend text. */
export function Stat(label: string, value: Child, hint?: Child) {
  return Card(
    {},
    h('div', { class: 'wf-text--sm wf-text--muted' }, label),
    h('div', { class: 'wf-heading wf-heading--1' }, value),
    hint && h('div', { class: 'wf-text--xs wf-text--muted' }, hint),
  );
}

/* ---------- Table ---------- */

export interface Column<Row> {
  key: string;
  label: string;
  width?: string;
  align?: 'left' | 'right' | 'center';
  render?: (row: Row) => Child;
}

export interface TableOptions<Row> {
  columns: Column<Row>[];
  rows: Row[];
  onRowClick?: (row: Row) => void;
  empty?: Child;
}

export function Table<Row extends Record<string, unknown>>(opts: TableOptions<Row>) {
  const head = h('tr', null, opts.columns.map((c) => h('th', { style: { width: c.width ?? '', textAlign: c.align ?? '' } }, c.label)));
  const body =
    opts.rows.length === 0
      ? [h('tr', null, h('td', { colSpan: opts.columns.length }, opts.empty ?? EmptyState({ title: 'No data' })))]
      : opts.rows.map((row) =>
          h(
            'tr',
            {
              dataset: opts.onRowClick ? { hotspot: '' } : undefined,
              onClick: opts.onRowClick && (() => opts.onRowClick!(row)),
            },
            opts.columns.map((c) => h('td', { style: { textAlign: c.align ?? '' } }, c.render ? c.render(row) : (row[c.key] as Child))),
          ),
        );
  return h(
    'div',
    { class: 'wf-table-wrap' },
    h('table', { class: cx('wf-table', opts.onRowClick && 'wf-table--clickable') }, h('thead', null, head), h('tbody', null, body)),
  );
}

/* ---------- List ---------- */

export interface ListItem {
  title: Child;
  subtitle?: Child;
  leading?: Child;
  trailing?: Child;
  onClick?: () => void;
}

export function List(items: ListItem[]) {
  return h(
    'div',
    { class: 'wf-list' },
    items.map((it) =>
      h(
        'div',
        {
          class: cx('wf-list__item', it.onClick && 'wf-list__item--clickable'),
          dataset: it.onClick ? { hotspot: '' } : undefined,
          onClick: it.onClick,
        },
        it.leading,
        h('div', { class: 'wf-list__main' }, h('span', null, it.title), it.subtitle && h('span', { class: 'wf-list__sub' }, it.subtitle)),
        it.trailing,
      ),
    ),
  );
}

/** Description list of label → value pairs. */
export function KeyValue(items: [label: string, value: Child][]) {
  return h('dl', { class: 'wf-kv' }, items.map(([k, v]) => [h('dt', null, k), h('dd', null, v)]));
}

/* ---------- Tabs / Stepper ---------- */

export interface TabsOptions {
  tabs: { id: string; label: Child }[];
  active: string;
  onChange: (id: string) => void;
}

export function Tabs(opts: TabsOptions) {
  return h(
    'div',
    { class: 'wf-tabs', role: 'tablist' },
    opts.tabs.map((t) =>
      h(
        'button',
        {
          type: 'button',
          role: 'tab',
          class: cx('wf-tab', t.id === opts.active && 'is-active'),
          dataset: { hotspot: '' },
          onClick: () => opts.onChange(t.id),
        },
        t.label,
      ),
    ),
  );
}

/** Wizard progress. `current` is the 0-based index of the active step. */
export function Stepper(steps: string[], current: number) {
  const out: Child[] = [];
  steps.forEach((label, i) => {
    if (i > 0) out.push(h('span', { class: 'wf-stepper__line' }));
    out.push(
      h(
        'div',
        { class: cx('wf-stepper__item', i < current && 'is-done', i === current && 'is-current') },
        h('span', { class: 'wf-stepper__dot' }, i < current ? Icon('check', { size: 12 }) : String(i + 1)),
        label,
      ),
    );
  });
  return h('div', { class: 'wf-stepper' }, out);
}

/* ---------- Feedback ---------- */

export function Alert(text: Child, opts: { tone?: Exclude<Tone, 'neutral'> | 'info'; title?: Child; action?: Child } = {}) {
  const tone = opts.tone === 'primary' || !opts.tone ? 'info' : opts.tone;
  const icon: IconName = tone === 'success' ? 'check' : tone === 'info' ? 'info' : 'alert';
  return h(
    'div',
    { class: `wf-alert wf-alert--${tone}`, role: 'status' },
    Icon(icon),
    h('div', { style: { flex: 1 } }, opts.title && h('div', { class: 'wf-alert__title' }, opts.title), h('div', null, text)),
    opts.action,
  );
}

export function EmptyState(opts: { title: Child; text?: Child; icon?: IconName; action?: Child }) {
  return h(
    'div',
    { class: 'wf-empty' },
    h('div', { class: 'wf-empty__icon' }, Icon(opts.icon ?? 'inbox')),
    h('div', { class: 'wf-empty__title' }, opts.title),
    opts.text && h('div', null, opts.text),
    opts.action,
  );
}

/** Grey lines standing in for loading content. */
export function Skeleton(lines = 3) {
  return h(
    'div',
    { class: 'wf-stack', style: { gap: 8 } },
    Array.from({ length: lines }, (_, i) => h('div', { class: 'wf-skeleton', style: { width: `${i === lines - 1 ? 60 : 100}%` } })),
  );
}

/** Crossed box standing in for media the wireframe does not draw: image, map, chart, video, signature… */
export interface PlaceholderOptions {
  height?: number | string;
  width?: number | string;
  icon?: IconName;
  /** Darker block, e.g. a hero image. */
  strong?: boolean;
  outlined?: boolean;
}

/** Grey block standing in for media the wireframe does not draw. Pass '' as label for a bare block. */
export function Placeholder(label: string, opts: PlaceholderOptions = {}) {
  return h(
    'div',
    {
      class: cx('wf-placeholder', opts.strong && 'wf-placeholder--strong', opts.outlined && 'wf-placeholder--outlined'),
      style: { height: opts.height ?? 160, width: opts.width ?? '100%' },
      role: 'img',
      'aria-label': label || 'image',
    },
    (label || opts.icon) &&
      h('span', { class: 'wf-placeholder__label wf-stack wf-stack--row', style: { gap: 6, alignItems: 'center' } }, opts.icon && Icon(opts.icon), label),
  );
}
