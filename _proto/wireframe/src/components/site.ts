/**
 * Website / storefront building blocks: announcement bar, header, footer, hero, sections,
 * media (product) cards, filter chips and accordion, carousel, feature tiles.
 */
import { h, cx, type Child } from '../runtime/h';
import { Icon, type IconName } from './icon';
import { Button, HStack } from './basic';
import { SearchInput } from './form';
import { Placeholder } from './data';

/* ---------- Header / footer / shell ---------- */

export function Logo(text = 'Logo') {
  return h('span', { class: 'wf-logo' }, text);
}

export function AnnouncementBar(text: Child) {
  return h('div', { class: 'wf-announce' }, text);
}

export interface SiteHeaderOptions {
  logo?: string;
  nav: { id: string; label: string }[];
  active?: string;
  onNavigate?: (id: string) => void;
  /** Search placeholder; false hides the search box. */
  search?: string | false;
  /** Extra items at the end, e.g. cart / account buttons. */
  actions?: Child;
}

export function SiteHeader(opts: SiteHeaderOptions) {
  return h(
    'header',
    { class: 'wf-site-header' },
    Logo(opts.logo),
    h(
      'nav',
      { class: 'wf-site-nav' },
      opts.nav.map((n) =>
        h(
          'button',
          {
            type: 'button',
            class: cx('wf-site-nav__item', n.id === opts.active && 'is-active'),
            dataset: opts.onNavigate ? { hotspot: '' } : undefined,
            onClick: opts.onNavigate && (() => opts.onNavigate!(n.id)),
          },
          n.label,
        ),
      ),
    ),
    h('div', { class: 'wf-site-header__end' }, opts.search !== false && SearchInput({ placeholder: opts.search || 'Search product' }), opts.actions),
  );
}

export interface SiteFooterOptions {
  logo?: string;
  /** Newsletter call-out text; omit to hide the newsletter row. */
  newsletter?: string;
  onSubscribe?: () => void;
  columns?: { title: string; links: string[] }[];
  onLink?: (label: string) => void;
  social?: boolean;
}

export function SiteFooter(opts: SiteFooterOptions = {}) {
  return h(
    'footer',
    { class: 'wf-site-footer' },
    opts.newsletter &&
      h(
        'div',
        { class: 'wf-site-footer__news' },
        h('p', null, opts.newsletter),
        h(
          'div',
          { class: 'wf-site-footer__news-form' },
          h('input', { type: 'email', placeholder: 'Insert your email address here' }),
          Button('Subscribe now', { size: 'sm', onClick: opts.onSubscribe }),
        ),
      ),
    h(
      'div',
      { class: 'wf-site-footer__body' },
      h('div', { class: 'wf-site-footer__brand' }, Logo(opts.logo), opts.social !== false && HStack({ gap: 8 }, Icon('facebook'), Icon('instagram'))),
      opts.columns &&
        h(
          'div',
          { class: 'wf-site-footer__cols' },
          opts.columns.map((c) =>
            h(
              'div',
              { class: 'wf-site-footer__col' },
              h('strong', null, c.title),
              c.links.map((l) => h('button', { type: 'button', dataset: opts.onLink ? { hotspot: '' } : undefined, onClick: opts.onLink && (() => opts.onLink!(l)) }, l)),
            ),
          ),
        ),
    ),
  );
}

export interface SiteShellOptions {
  announcement?: Child;
  header: SiteHeaderOptions;
  footer?: SiteFooterOptions | false;
}

/** Website layout: announcement bar + header + scrolling content + footer. */
export function SiteShell(opts: SiteShellOptions, ...content: Child[]) {
  return h(
    'div',
    { class: 'wf-site' },
    opts.announcement && AnnouncementBar(opts.announcement),
    SiteHeader(opts.header),
    h('main', { class: 'wf-site__main' }, ...content),
    opts.footer !== false && SiteFooter(opts.footer ?? {}),
  );
}

/* ---------- Page blocks ---------- */

export interface HeroOptions {
  title: Child;
  text?: Child;
  action?: Child;
  /** Where the image block goes; 'none' for text only. */
  media?: 'left' | 'right' | 'none';
  mediaLabel?: string;
  height?: number;
}

export function Hero(opts: HeroOptions) {
  const media = opts.media ?? 'left';
  return h(
    'section',
    { class: cx('wf-hero', media === 'right' && 'wf-hero--media-right', media === 'none' && 'wf-hero--no-media'), style: { minHeight: opts.height ?? '' } },
    media !== 'none' && h('div', { class: 'wf-hero__media' }, Placeholder(opts.mediaLabel ?? '', { strong: true, outlined: true })),
    h(
      'div',
      { class: 'wf-hero__body' },
      h('h1', { class: 'wf-hero__title' }, opts.title),
      opts.text && h('p', { class: 'wf-hero__text' }, opts.text),
      opts.action,
    ),
  );
}

export interface SectionOptions {
  title?: Child;
  subtitle?: Child;
  /** 'band' = grey background strip. */
  tone?: 'plain' | 'band';
  align?: 'left' | 'center';
}

/** Full-width page section with an optional heading. */
export function Section(opts: SectionOptions, ...children: Child[]) {
  return h(
    'section',
    { class: cx('wf-section', opts.tone === 'band' && 'wf-section--band', opts.align === 'center' && 'wf-section--center') },
    (opts.title || opts.subtitle) &&
      h(
        'div',
        { class: 'wf-section__head' },
        opts.title && h('h2', { class: 'wf-section__title' }, opts.title),
        opts.subtitle && h('p', { class: 'wf-section__subtitle' }, opts.subtitle),
      ),
    ...children,
  );
}

export interface MediaCardOptions {
  title: Child;
  text?: Child;
  /** Price or short meta shown in a small grey tag. */
  price?: Child;
  /** Round corner badge, e.g. "New product". */
  badge?: string;
  action?: Child;
  /** Height of the image block; false for no image. */
  media?: number | false;
  mediaLabel?: string;
  align?: 'left' | 'center';
  framed?: boolean;
  onClick?: () => void;
}

/** Product / content card: image block, title, text, price tag, action. */
export function MediaCard(opts: MediaCardOptions) {
  return h(
    'article',
    {
      class: cx(
        'wf-media-card',
        opts.align === 'center' && 'wf-media-card--center',
        opts.framed && 'wf-media-card--framed',
        opts.onClick && 'wf-media-card--clickable',
      ),
      dataset: opts.onClick ? { hotspot: '' } : undefined,
      onClick: opts.onClick,
    },
    opts.badge && h('span', { class: 'wf-media-card__badge' }, opts.badge),
    opts.media !== false && Placeholder(opts.mediaLabel ?? '', { height: opts.media ?? 96 }),
    h('div', { class: 'wf-media-card__title' }, opts.title),
    opts.price !== undefined && h('span', { class: 'wf-media-card__price' }, opts.price),
    opts.text && h('div', { class: 'wf-media-card__text' }, opts.text),
    opts.action,
  );
}

/** Square icon tile with a caption, e.g. "Pick your favorite tea". */
export function FeatureTile(icon: IconName, label: Child, onClick?: () => void) {
  return h(
    onClick ? 'button' : 'div',
    { class: 'wf-feature', type: onClick ? 'button' : undefined, dataset: onClick ? { hotspot: '' } : undefined, onClick },
    h('span', { class: 'wf-feature__icon' }, Icon(icon)),
    label,
  );
}

/* ---------- Filters ---------- */

export function Chip(label: Child, opts: { active?: boolean; onClick?: () => void } = {}) {
  return h(
    'button',
    { type: 'button', class: cx('wf-chip', opts.active && 'is-active'), dataset: opts.onClick ? { hotspot: '' } : undefined, onClick: opts.onClick },
    label,
  );
}

/** Row of chips where one is active. */
export function ChipGroup(opts: { options: string[]; active?: string; onChange?: (value: string) => void }) {
  return HStack({ gap: 8, wrap: true }, opts.options.map((o) => Chip(o, { active: o === opts.active, onClick: opts.onChange && (() => opts.onChange!(o)) })));
}

export interface AccordionItem {
  title: Child;
  content?: Child;
  open?: boolean;
}

/** Stacked collapsible rows, e.g. a filter panel. Opens and closes on its own: no state needed. */
export function Accordion(items: AccordionItem[]) {
  return h(
    'div',
    { class: 'wf-accordion' },
    items.map((it) => {
      const item = h('div', { class: cx('wf-accordion__item', it.open && 'is-open') });
      const chevron = h('span', { style: { flex: '0 0 auto' } }, Icon(it.open ? 'chevron-up' : 'chevron-down', { size: 14 }));
      const head = h(
        'button',
        {
          type: 'button',
          class: 'wf-accordion__head',
          dataset: { hotspot: '' },
          onClick: () => {
            const open = item.classList.toggle('is-open');
            chevron.replaceChildren(Icon(open ? 'chevron-up' : 'chevron-down', { size: 14 }));
          },
        },
        h('span', null, it.title),
        chevron,
      );
      item.append(head, h('div', { class: 'wf-accordion__body' }, it.content ?? 'Options'));
      return item;
    }),
  );
}

/* ---------- Carousel ---------- */

/** Shows `visible` items at a time; the arrow cycles through them on its own. */
export function Carousel(items: Child[], opts: { visible?: number } = {}) {
  const visible = Math.max(1, opts.visible ?? 2);
  let start = 0;
  const track = h('div', { class: 'wf-carousel__track', style: { gridTemplateColumns: `repeat(${visible}, minmax(0, 1fr))` } });
  const draw = () => {
    track.replaceChildren();
    for (let i = 0; i < Math.min(visible, items.length); i++) {
      const wrap = h('div', null, items[(start + i) % items.length]);
      track.append(...wrap.childNodes);
    }
  };
  draw();
  return h(
    'div',
    { class: 'wf-carousel' },
    track,
    items.length > visible &&
      Button('', { variant: 'ghost', icon: 'chevron-right', title: 'Next', onClick: () => { start = (start + 1) % items.length; draw(); } }),
  );
}
