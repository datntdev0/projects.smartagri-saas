import { h, cx, type Child } from '../runtime/h';
import { Icon } from './icon';

export interface FieldOptions {
  hint?: string;
  error?: string;
  required?: boolean;
}

/** Label + control + hint / error. */
export function Field(label: string | null, control: HTMLElement, opts: FieldOptions = {}) {
  return h(
    'label',
    { class: cx('wf-field', opts.error && 'wf-field--error') },
    label && h('span', { class: 'wf-field__label' }, label, opts.required && h('span', { class: 'wf-field__required' }, '*')),
    control,
    opts.error
      ? h('span', { class: 'wf-field__error' }, opts.error)
      : opts.hint && h('span', { class: 'wf-field__hint' }, opts.hint),
  );
}

export interface InputOptions extends FieldOptions {
  label?: string;
  name?: string;
  type?: 'text' | 'email' | 'password' | 'number' | 'tel' | 'date' | 'time' | 'search' | 'url';
  value?: string | number;
  placeholder?: string;
  disabled?: boolean;
  onInput?: (value: string) => void;
}

export function Input(opts: InputOptions = {}) {
  const input = h('input', {
    class: 'wf-input',
    type: opts.type ?? 'text',
    name: opts.name,
    value: opts.value === undefined ? undefined : String(opts.value),
    placeholder: opts.placeholder,
    disabled: opts.disabled,
    onInput: opts.onInput && ((e: Event) => opts.onInput!((e.target as HTMLInputElement).value)),
  });
  return opts.label !== undefined ? Field(opts.label, input, opts) : input;
}

export function SearchInput(opts: Omit<InputOptions, 'type' | 'label'> = {}) {
  return h('div', { class: 'wf-search' }, Icon('search'), Input({ ...opts, type: 'search', placeholder: opts.placeholder ?? 'Search…' }));
}

export interface TextareaOptions extends FieldOptions {
  label?: string;
  name?: string;
  value?: string;
  placeholder?: string;
  rows?: number;
  onInput?: (value: string) => void;
}

export function Textarea(opts: TextareaOptions = {}) {
  const el = h('textarea', {
    class: 'wf-textarea',
    name: opts.name,
    rows: opts.rows ?? 3,
    placeholder: opts.placeholder,
    onInput: opts.onInput && ((e: Event) => opts.onInput!((e.target as HTMLTextAreaElement).value)),
  });
  if (opts.value) el.value = opts.value;
  return opts.label !== undefined ? Field(opts.label, el, opts) : el;
}

export type Option = string | { value: string; label: string };

export interface SelectOptions extends FieldOptions {
  label?: string;
  name?: string;
  options: Option[];
  value?: string;
  placeholder?: string;
  onChange?: (value: string) => void;
}

export function Select(opts: SelectOptions) {
  const el = h(
    'select',
    {
      class: 'wf-select',
      name: opts.name,
      onChange: opts.onChange && ((e: Event) => opts.onChange!((e.target as HTMLSelectElement).value)),
    },
    opts.placeholder && h('option', { value: '', disabled: true, selected: !opts.value }, opts.placeholder),
    opts.options.map((o) => {
      const { value, label } = typeof o === 'string' ? { value: o, label: o } : o;
      return h('option', { value, selected: value === opts.value }, label);
    }),
  );
  return opts.label !== undefined ? Field(opts.label, el, opts) : el;
}

export function Checkbox(label: Child, opts: { checked?: boolean; name?: string; type?: 'checkbox' | 'radio'; onChange?: (checked: boolean) => void } = {}) {
  return h(
    'label',
    { class: 'wf-check', dataset: opts.onChange ? { hotspot: '' } : undefined },
    h('input', {
      type: opts.type ?? 'checkbox',
      name: opts.name,
      checked: !!opts.checked,
      onChange: opts.onChange && ((e: Event) => opts.onChange!((e.target as HTMLInputElement).checked)),
    }),
    h('span', null, label),
  );
}

/**
 * Form that never reloads the page. `onSubmit` receives the field values by `name`.
 * Use Button('Save', { type: 'submit', variant: 'primary' }) inside it.
 */
export function Form(onSubmit: (values: Record<string, string>) => void, ...children: Child[]) {
  return h(
    'form',
    {
      class: 'wf-stack',
      style: { gap: 16 },
      onSubmit: (e: Event) => {
        e.preventDefault();
        const data = new FormData(e.target as HTMLFormElement);
        onSubmit(Object.fromEntries([...data.entries()].map(([k, v]) => [k, String(v)])));
      },
    },
    ...children,
  );
}
