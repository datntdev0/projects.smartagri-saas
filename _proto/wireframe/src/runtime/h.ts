/** Tiny hyperscript helper: build real DOM nodes without a framework. */

export type Child = Node | string | number | boolean | null | undefined | Child[];

export type Props = {
  class?: string | (string | false | null | undefined)[];
  style?: string | Partial<Record<string, string | number>>;
  dataset?: Record<string, string>;
  [key: string]: unknown;
};

export function cx(...names: (string | false | null | undefined)[]): string {
  return names.filter(Boolean).join(' ');
}

export function append(parent: Node, children: Child[]): void {
  for (const child of children) {
    if (child === null || child === undefined || child === false || child === true) continue;
    if (Array.isArray(child)) append(parent, child);
    else parent.appendChild(child instanceof Node ? child : document.createTextNode(String(child)));
  }
}

/**
 * h('button', { class: 'x', onClick: () => ... }, 'Label')
 * - `on<Event>` props become event listeners.
 * - `class` accepts a string or an array (falsy entries dropped).
 * - `style` accepts a string or an object (camelCase or --custom-props).
 * - other props: set as a DOM property when one exists, else as an attribute.
 */
export function h<K extends keyof HTMLElementTagNameMap>(
  tag: K,
  props?: Props | null,
  ...children: Child[]
): HTMLElementTagNameMap[K] {
  const el = document.createElement(tag);
  for (const [key, value] of Object.entries(props ?? {})) {
    if (value === undefined || value === null || value === false) continue;
    if (key === 'class') {
      el.className = Array.isArray(value) ? cx(...value) : String(value);
    } else if (key === 'style') {
      if (typeof value === 'string') el.setAttribute('style', value);
      else
        for (const [k, v] of Object.entries(value as Record<string, string | number>)) {
          if (k.startsWith('--')) el.style.setProperty(k, String(v));
          else (el.style as unknown as Record<string, string>)[k] = typeof v === 'number' ? `${v}px` : v;
        }
    } else if (key === 'dataset') {
      Object.assign(el.dataset, value);
    } else if (key.startsWith('on') && typeof value === 'function') {
      el.addEventListener(key.slice(2).toLowerCase(), value as EventListener);
    } else if (key in el && typeof value !== 'string') {
      (el as unknown as Record<string, unknown>)[key] = value;
    } else {
      el.setAttribute(key, value === true ? '' : String(value));
    }
  }
  append(el, children);
  return el;
}

/** Group several nodes without a wrapper element. */
export function fragment(...children: Child[]): DocumentFragment {
  const frag = document.createDocumentFragment();
  append(frag, children);
  return frag;
}
