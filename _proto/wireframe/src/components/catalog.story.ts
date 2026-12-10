/** Component catalog: every building block a journey screen can use. */
import type { Meta, StoryObj } from '@storybook/html-vite';
import {
  h,
  Alert,
  AppShell,
  Avatar,
  Badge,
  Button,
  Card,
  Checkbox,
  EmptyState,
  Grid,
  HStack,
  Heading,
  Icon,
  Input,
  KeyValue,
  List,
  MobileShell,
  Modal,
  PageHeader,
  Placeholder,
  SearchInput,
  Select,
  Skeleton,
  Stat,
  Stepper,
  Table,
  Tabs,
  Text,
  Textarea,
  VStack,
} from '..';
import { ConnectionToggle } from '../apps/farm';

const meta: Meta = {
  title: 'COMPONENTS/Catalog',
  parameters: { layout: 'padded' },
  // The white / blue theme is scoped to .wf-theme, so component stories render inside it.
  decorators: [(story) => h('div', { class: 'wf-theme', style: { padding: 16, borderRadius: 8 } }, story() as HTMLElement)],
};
export default meta;

const section = (title: string, ...children: Parameters<typeof VStack>[1][]) =>
  VStack({ gap: 12 }, Heading(title, 3), ...children);

export const Basics: StoryObj = {
  render: () =>
    VStack(
      { gap: 32, padding: 8 },
      section('Typography', Heading('Heading 1', 1), Heading('Heading 2', 2), Heading('Heading 3', 3), Text('Body text.'), Text('Muted small text.', { muted: true, size: 'sm' })),
      section(
        'Buttons',
        HStack({ wrap: true }, Button('Primary', { variant: 'primary' }), Button('Secondary'), Button('Ghost', { variant: 'ghost' }), Button('Danger', { variant: 'danger' }), Button('Disabled', { variant: 'primary', disabled: true })),
        HStack({ wrap: true }, Button('Small', { size: 'sm' }), Button('Large', { size: 'lg', variant: 'primary' }), Button('With icon', { icon: 'plus', variant: 'primary' }), Button('', { icon: 'settings' })),
      ),
      section('Badges & avatars', HStack({ wrap: true }, Badge('Neutral'), Badge('Primary', 'primary'), Badge('Success', 'success'), Badge('Warning', 'warning'), Badge('Danger', 'danger'), Avatar('Lan Nguyen'), Avatar('Minh Tran'))),
      section('Farm app', HStack({ wrap: true }, ConnectionToggle(true, () => {}), ConnectionToggle(false, () => {}))),
      section('Icons', HStack({ wrap: true, gap: 16 }, (['plus', 'search', 'home', 'user', 'users', 'settings', 'bell', 'file', 'folder', 'upload', 'edit', 'trash', 'calendar', 'chart', 'map', 'pin', 'camera', 'leaf', 'droplet', 'scissors', 'flower', 'wifi', 'wifi-off', 'phone'] as const).map((n) => Icon(n, { size: 20 })))),
    ),
};

export const Forms: StoryObj = {
  render: () =>
    Grid(
      2,
      { gap: 24 },
      Input({ label: 'Name', placeholder: 'Full name', required: true }),
      Input({ label: 'Email', type: 'email', value: 'wrong@', error: 'Enter a valid email.' }),
      Select({ label: 'Role', options: ['Owner', 'Member', 'Viewer'], placeholder: 'Choose a role' }),
      Input({ label: 'Date', type: 'date', hint: 'When the work starts.' }),
      Textarea({ label: 'Notes', placeholder: 'Anything else?' }),
      VStack({}, SearchInput(), Checkbox('Send me updates', { checked: true }), Checkbox('Option A', { type: 'radio', name: 'r', checked: true }), Checkbox('Option B', { type: 'radio', name: 'r' })),
    ),
};

export const DataDisplay: StoryObj = {
  render: () =>
    VStack(
      { gap: 24 },
      Grid(3, {}, Stat('Members', 128, '+12 this month'), Stat('Open tasks', 34), Stat('Revenue', '₫ 1.2B')),
      Tabs({ tabs: [{ id: 'a', label: 'Overview' }, { id: 'b', label: 'Members' }, { id: 'c', label: 'History' }], active: 'a', onChange: () => {} }),
      Table({
        columns: [
          { key: 'name', label: 'Name' },
          { key: 'role', label: 'Role' },
          { key: 'status', label: 'Status', render: (r) => Badge(String(r.status), r.status === 'Active' ? 'success' : 'warning') },
        ],
        rows: [
          { name: 'Lan Nguyen', role: 'Owner', status: 'Active' },
          { name: 'Minh Tran', role: 'Member', status: 'Invited' },
        ],
        onRowClick: () => {},
      }),
      Grid(
        2,
        {},
        Card({ title: 'Details', actions: Button('Edit', { size: 'sm', icon: 'edit' }) }, KeyValue([['Code', 'PRJ-001'], ['Owner', 'Lan Nguyen'], ['Created', '09/12/2026']])),
        List([
          { title: 'Lan Nguyen', subtitle: 'Owner', leading: Avatar('Lan Nguyen'), trailing: Badge('Active', 'success'), onClick: () => {} },
          { title: 'Minh Tran', subtitle: 'Member', leading: Avatar('Minh Tran'), trailing: Icon('chevron-right'), onClick: () => {} },
        ]),
      ),
      Stepper(['Account', 'Profile', 'Invite team', 'Done'], 1),
    ),
};

export const Feedback: StoryObj = {
  render: () =>
    VStack(
      { gap: 16 },
      Alert('Your changes were saved.', { tone: 'success' }),
      Alert('Data is synced every 5 minutes.', { tone: 'info', title: 'Heads up' }),
      Alert('The certificate expires in 10 days.', { tone: 'warning', action: Button('Renew', { size: 'sm' }) }),
      Alert('Upload failed. Try again.', { tone: 'danger' }),
      Grid(2, {}, Card({}, EmptyState({ title: 'No projects yet', text: 'Create one to get started.', action: Button('New project', { variant: 'primary', icon: 'plus' }) })), Card({ title: 'Loading' }, Skeleton(4))),
      Grid(3, {}, Placeholder('Image', { icon: 'image' }), Placeholder('Map', { icon: 'map' }), Placeholder('Chart', { icon: 'chart' })),
      h('div', { style: { background: 'rgb(15 23 42 / .4)', padding: 24, borderRadius: 12, display: 'grid', placeItems: 'center' } }, Modal({ title: 'Delete project?', body: Text('This cannot be undone.'), onClose: () => {}, footer: [Button('Cancel'), Button('Delete', { variant: 'danger' })] })),
    ),
};

export const Shells: StoryObj = {
  parameters: { layout: 'fullscreen' },
  render: () =>
    HStack(
      { align: 'start', gap: 24, padding: 24, class: 'shell-demo' },
      h(
        'div',
        { style: { flex: 1, height: 560, border: '1px solid var(--wf-border)', borderRadius: 12, overflow: 'hidden' } },
        AppShell(
          { brand: 'Acme', user: 'Lan Nguyen', active: 'projects', nav: [{ id: 'home', label: 'Dashboard', icon: 'home' }, { id: 'projects', label: 'Projects', icon: 'folder' }, { id: 'settings', label: 'Settings', icon: 'settings', group: 'Admin' }] },
          PageHeader({ title: 'Projects', subtitle: 'Desktop shell: sidebar + top bar.', actions: Button('New', { variant: 'primary', icon: 'plus' }) }),
          Placeholder('Page content', { height: 240 }),
        ),
      ),
      h(
        'div',
        { style: { width: 360, height: 560, border: '8px solid var(--wf-text)', borderRadius: 28, overflow: 'hidden', flexShrink: 0 } },
        MobileShell(
          { title: 'Today', onBack: () => {}, activeTab: 'home', tabs: [{ id: 'home', label: 'Home', icon: 'home' }, { id: 'log', label: 'Log', icon: 'edit' }, { id: 'me', label: 'Me', icon: 'user' }] },
          Card({ title: 'Mobile shell' }, Text('Header + content + bottom tabs.')),
          Placeholder('Photo', { icon: 'camera', height: 140 }),
          Button('Primary action', { variant: 'primary', block: true }),
        ),
      ),
    ),
};
