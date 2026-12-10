import { h, cx, type Child } from '../runtime/h';
import { Icon, type IconName } from './icon';

export type Tone = 'neutral' | 'primary' | 'success' | 'warning' | 'danger';
type Gap = number;

/* ---------- Layout ---------- */

export interface StackOptions {
  gap?: Gap;
  align?: 'start' | 'center' | 'end' | 'stretch' | 'baseline';
  justify?: 'start' | 'center' | 'end' | 'between';
  wrap?: boolean;
  padding?: number;
  class?: string;
}

const flexAlign = (v?: string) => (v === 'start' ? 'flex-start' : v === 'end' ? 'flex-end' : v);
const flexJustify = (v?: string) => (v === 'between' ? 'space-between' : flexAlign(v));

function stack(row: boolean, opts: StackOptions, children: Child[]) {
  return h(
    'div',
    {
      class: cx('wf-stack', row && 'wf-stack--row', opts.class),
      style: {
        gap: opts.gap ?? (row ? 8 : 12),
        alignItems: flexAlign(opts.align ?? (row ? 'center' : undefined)) ?? '',
        justifyContent: flexJustify(opts.justify) ?? '',
        flexWrap: opts.wrap ? 'wrap' : '',
        padding: opts.padding ?? '',
      },
    },
    ...children,
  );
}

/** Vertical flex column. */
export const VStack = (opts: StackOptions, ...children: Child[]) => stack(false, opts, children);
/** Horizontal flex row (items centered by default). */
export const HStack = (opts: StackOptions, ...children: Child[]) => stack(true, opts, children);

function shrinkableTracks(cols: string) {
  return cols.replace(/(^|\s)(\d*\.?\d+fr)(?=\s|$)/g, '$1minmax(0, $2)');
}

/** CSS grid with `cols` equal columns (or a grid-template-columns string). `bordered` draws 1px cell lines. */
export function Grid(cols: number | string, opts: { gap?: Gap; bordered?: boolean } = {}, ...children: Child[]) {
  return h(
    'div',
    {
      class: cx('wf-grid', opts.bordered && 'wf-grid--bordered'),
      style: {
        gridTemplateColumns: typeof cols === 'number' ? `repeat(${cols}, minmax(0, 1fr))` : shrinkableTracks(cols),
        gap: opts.gap ?? 16,
      },
    },
    ...children,
  );
}

export const Spacer = () => h('div', { class: 'wf-spacer' });
export const Divider = () => h('hr', { class: 'wf-divider' });

/* ---------- Typography ---------- */

export function Heading(text: Child, level: 1 | 2 | 3 | 4 = 2) {
  const tag = (['h1', 'h2', 'h3', 'h4'] as const)[level - 1];
  return h(tag, { class: `wf-heading wf-heading--${level}` }, text);
}

export function Text(
  text: Child,
  opts: { muted?: boolean; size?: 'xs' | 'sm' | 'md'; strong?: boolean } = {},
) {
  return h(
    'p',
    {
      class: cx(
        opts.muted && 'wf-text--muted',
        opts.size && opts.size !== 'md' && `wf-text--${opts.size}`,
        opts.strong && 'wf-text--strong',
      ),
    },
    text,
  );
}

export function Link(label: Child, onClick: () => void) {
  return h('button', { type: 'button', class: 'wf-link', dataset: { hotspot: '' }, onClick }, label);
}

/* ---------- Button ---------- */

export interface ButtonOptions {
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  icon?: IconName;
  iconRight?: IconName;
  block?: boolean;
  disabled?: boolean;
  type?: 'button' | 'submit';
  title?: string;
  onClick?: (e: MouseEvent) => void;
}

/** Button(label, opts). Pass an empty label with `icon` for an icon-only button. */
export function Button(label: string, opts: ButtonOptions = {}) {
  const iconOnly = !label && !!opts.icon;
  return h(
    'button',
    {
      type: opts.type ?? 'button',
      class: cx(
        'wf-btn',
        `wf-btn--${opts.variant ?? 'secondary'}`,
        opts.size && opts.size !== 'md' && `wf-btn--${opts.size}`,
        opts.block && 'wf-btn--block',
        iconOnly && 'wf-btn--icon',
      ),
      disabled: opts.disabled,
      title: opts.title ?? (iconOnly ? opts.icon : undefined),
      dataset: opts.onClick || opts.type === 'submit' ? { hotspot: '' } : undefined,
      onClick: opts.onClick,
    },
    opts.icon && Icon(opts.icon),
    label,
    opts.iconRight && Icon(opts.iconRight),
  );
}

/* ---------- Badge / Avatar ---------- */

export function Badge(text: Child, tone: Tone = 'neutral') {
  return h('span', { class: cx('wf-badge', tone !== 'neutral' && `wf-badge--${tone}`) }, text);
}

export function Avatar(name: string, opts: { size?: number } = {}) {
  const initials = name
    .split(/\s+/)
    .filter(Boolean)
    .slice(-2)
    .map((w) => w[0]!.toUpperCase())
    .join('');
  const size = opts.size ?? 32;
  return h('span', { class: 'wf-avatar', title: name, style: { width: size, height: size } }, initials);
}
