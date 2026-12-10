import type { Meta, StoryObj } from '@storybook/html-vite';
import {
  createPrototype,
  h,
  type Journey,
  type ScreenContext,
  Alert,
  Badge,
  Button,
  Checkbox,
  Card,
  EmptyState,
  Form,
  Grid,
  Input,
  KeyValue,
  List,
  Placeholder,
  Select,
  Stat,
  Text,
  VStack,
  type Child,
  type Tone,
} from '../src';
import { FARM_TABS_HARVEST, farmShell, type FarmShellOptions } from '../src/apps/farm';
import { OUT_OF_JOURNEY } from '../src/apps/admin';
import { PLOTS, type Plot } from '../src/data/households';
import { GROWTH_STAGES, SEASON } from '../src/data/cultivation';
import { findApprovedInput, type ApprovedInput } from '../src/data/logbook';
import { formatHa, formatKg, formatNumber, parseNumber } from '../src/data/format';

type GardenId = 'vuon-1' | 'vuon-2';
type FormError = 'quantity' | 'checklist' | 'confirmation' | 'photo';
type FormDraft = Record<string, string>;

interface HarvestRecord extends Record<string, unknown> {
  gardenName: string;
  date: string;
  grade1: number;
  grade2: number;
  rejected: number;
  total: number;
  trees: number;
  photos: string[];
  flagged: boolean;
  reason: string;
  synced: boolean;
}

interface State {
  online: boolean;
  garden: GardenId;
  draft: FormDraft;
  photos: string[];
  error?: FormError;
  records: HarvestRecord[];
}

interface Garden {
  id: GardenId;
  plot: Plot;
  sprayedOn: string;
  input: ApprovedInput;
  safeFrom: string;
  daysLeft: number;
  safe: boolean;
}

const TODAY = '2027-04-25';
const SYNC_TIME = '16:20';
const HOUSEHOLD_CODE = 'HO-001';
const GARDEN_IDS: GardenId[] = ['vuon-1', 'vuon-2'];
const HARVEST_STAGE = GROWTH_STAGES.find((stage) => stage.name === 'Thu hoạch')!;

const LAST_SPRAYS: Record<GardenId, { plotName: string; sprayedOn: string; inputName: string }> = {
  'vuon-1': { plotName: 'Vườn 1', sprayedOn: '2027-04-03', inputName: 'Bamectin 5.55EC' },
  'vuon-2': { plotName: 'Vườn 2', sprayedOn: '2027-04-21', inputName: 'Orande 280SC' },
};

const CHECKLIST = [
  { name: 'checkAge', label: 'Trái đủ tuổi (Ri 6: 90–100 ngày, Dona: 110–120 ngày sau đậu trái)' },
  { name: 'checkTools', label: 'Dụng cụ (kéo, sào, giỏ) đã vệ sinh, khử trùng' },
  { name: 'checkGround', label: 'Dùng bạt hoặc sọt, không để trái chạm đất' },
];

const REASONS = ['Trái chín rụng', 'Thương lái yêu cầu', 'Khác'];

const ERRORS: Record<FormError, string> = {
  quantity: 'Nhập sản lượng ít nhất một loại.',
  checklist: 'Hoàn tất kiểm tra trước khi thu hoạch.',
  confirmation: 'Xác nhận và chọn lý do để ghi thu hoạch trong thời gian cách ly.',
  photo: 'Chụp ít nhất 1 ảnh.',
};

const DEFAULT_DRAFT: FormDraft = {
  date: TODAY,
  grade1: '1850',
  grade2: '620',
  rejected: '95',
  trees: '48',
  reason: '',
  ...Object.fromEntries(CHECKLIST.map((item) => [item.name, 'on'])),
};
const FORM_RESET: Partial<State> = { draft: DEFAULT_DRAFT, photos: [], error: undefined };
const TAB_ROUTES = { vuon: 'gardens', 'thu-hoach': 'harvests' };

function addDays(iso: string, days: number) {
  const date = new Date(`${iso}T00:00:00Z`);
  date.setUTCDate(date.getUTCDate() + days);
  return date.toISOString().slice(0, 10);
}

function daysBetween(from: string, to: string) {
  return Math.round((Date.parse(to) - Date.parse(from)) / 86400000);
}

function formatDate(iso: string) {
  const [year, month, day] = iso.split('-');
  return `${day}/${month}/${year}`;
}

function formatDayMonth(iso: string) {
  return formatDate(iso).slice(0, 5);
}

function photoName(index: number) {
  return `IMG_0425_${String(index).padStart(2, '0')}.jpg`;
}

function buildGarden(id: GardenId): Garden {
  const spray = LAST_SPRAYS[id];
  const input = findApprovedInput(spray.inputName)!;
  const safeFrom = addDays(spray.sprayedOn, input.phiDays);
  const daysLeft = daysBetween(TODAY, safeFrom);
  return {
    id,
    plot: PLOTS.find((plot) => plot.householdCode === HOUSEHOLD_CODE && plot.name === spray.plotName)!,
    sprayedOn: spray.sprayedOn,
    input,
    safeFrom,
    daysLeft,
    safe: daysLeft <= 0,
  };
}

const GARDENS: Record<GardenId, Garden> = { 'vuon-1': buildGarden('vuon-1'), 'vuon-2': buildGarden('vuon-2') };

function totalKg(values: FormDraft) {
  return parseNumber(values.grade1) + parseNumber(values.grade2) + parseNumber(values.rejected);
}

function buildRecord(gardenId: GardenId, values: FormDraft, photos: string[], synced: boolean): HarvestRecord {
  const garden = GARDENS[gardenId];
  return {
    gardenName: garden.plot.name,
    date: formatDate(values.date || TODAY),
    grade1: parseNumber(values.grade1),
    grade2: parseNumber(values.grade2),
    rejected: parseNumber(values.rejected),
    total: totalKg(values),
    trees: parseNumber(values.trees),
    photos,
    flagged: !garden.safe,
    reason: values.reason ?? '',
    synced,
  };
}

const SAVED_RECORD = buildRecord('vuon-1', DEFAULT_DRAFT, [photoName(1), photoName(2)], true);

function harvestedKg(records: HarvestRecord[], gardenName: string) {
  return records.filter((record) => record.gardenName === gardenName).reduce((sum, record) => sum + record.total, 0);
}

function validateHarvest(state: Readonly<State>, values: FormDraft): FormError | undefined {
  if (totalKg(values) <= 0) return 'quantity';
  if (CHECKLIST.some((item) => values[item.name] !== 'on')) return 'checklist';
  if (!GARDENS[state.garden].safe && !(values.confirm && values.reason)) return 'confirmation';
  if (state.photos.length === 0) return 'photo';
  return undefined;
}

function readFormValues(form: HTMLFormElement): FormDraft {
  return Object.fromEntries([...new FormData(form).entries()].map(([key, value]) => [key, String(value)]));
}

function captureDraft(form: HTMLFormElement | null, fallback: FormDraft) {
  return form ? readFormValues(form) : fallback;
}

function toggleConnection(ctx: ScreenContext<State>, online: boolean) {
  const pending = online ? ctx.state.records.filter((record) => !record.synced).length : 0;
  ctx.set({
    online,
    draft: captureDraft(document.querySelector('form'), ctx.state.draft),
    records: ctx.state.records.map((record) => ({ ...record, synced: record.synced || online })),
  });
  if (pending > 0) ctx.toast(`Đã đồng bộ ${pending} bản ghi`, 'success');
}

function addPhoto(ctx: ScreenContext<State>, event: MouseEvent) {
  const form = (event.currentTarget as HTMLElement).closest('form');
  ctx.set({ photos: [...ctx.state.photos, photoName(ctx.state.photos.length + 1)], draft: captureDraft(form, ctx.state.draft) });
}

function saveHarvest(ctx: ScreenContext<State>, values: FormDraft) {
  const error = validateHarvest(ctx.state, values);
  if (error) {
    ctx.set({ draft: values, error });
    return;
  }
  const record = buildRecord(ctx.state.garden, values, ctx.state.photos, ctx.state.online);
  ctx.go('harvests', { records: [...ctx.state.records, record], error: undefined });
  if (ctx.state.online) ctx.toast('Đã lưu và đồng bộ', 'success');
  else ctx.toast('Đã lưu trên máy, sẽ đồng bộ khi có mạng');
}

function openGarden(ctx: ScreenContext<State>, id: GardenId) {
  ctx.go('garden', { garden: id });
}

function startHarvestForm(ctx: ScreenContext<State>) {
  ctx.next(FORM_RESET);
}

function backToGarden(ctx: ScreenContext<State>) {
  ctx.go('garden');
}

function harvestShell(ctx: ScreenContext<State>, opts: Pick<FarmShellOptions, 'title' | 'onBack' | 'activeTab'>, ...content: Child[]) {
  return farmShell(
    ctx,
    { ...opts, tabs: FARM_TABS_HARVEST, routes: TAB_ROUTES, onToggleOnline: (online) => toggleConnection(ctx, online) },
    ...content,
  );
}

function gardenItem(ctx: ScreenContext<State>, id: GardenId) {
  const garden = GARDENS[id];
  return {
    title: garden.plot.name,
    subtitle: `${garden.plot.variety} · ${formatHa(garden.plot.areaHa)}`,
    trailing: garden.safe ? Badge('Có thể thu hoạch', 'success') : Badge(`Cách ly đến ${formatDayMonth(garden.safeFrom)}`, 'warning'),
    onClick: () => openGarden(ctx, id),
  };
}

function safetyAlert(garden: Garden) {
  return garden.safe
    ? Alert(`Có thể thu hoạch từ ${formatDate(garden.safeFrom)}.`, { tone: 'success', title: 'Đã qua thời gian cách ly' })
    : Alert(`Còn ${garden.daysLeft} ngày. Thu hoạch an toàn từ ${formatDate(garden.safeFrom)}.`, { tone: 'danger', title: 'Đang trong thời gian cách ly' });
}

function phiWarning(garden: Garden) {
  return Alert(
    `Vườn đang trong thời gian cách ly (${garden.input.name}, đến ${formatDate(garden.safeFrom)}). Trái thu hoạch có thể còn tồn dư thuốc. Bản ghi sẽ được đánh dấu để cán bộ kỹ thuật kiểm tra.`,
    { tone: 'danger' },
  );
}

function errorAlert(state: Readonly<State>, kind: FormError) {
  return state.error === kind && Alert(ERRORS[kind], { tone: kind === 'checklist' ? 'warning' : 'danger' });
}

function quantityError(state: Readonly<State>) {
  return state.error === 'quantity' && h('div', { class: 'wf-field wf-field--error' }, h('span', { class: 'wf-field__error' }, ERRORS.quantity));
}

function quantityFields(draft: FormDraft) {
  return Grid(
    2,
    { gap: 12 },
    Input({ label: 'Loại 1 (kg)', name: 'grade1', type: 'number', value: draft.grade1 }),
    Input({ label: 'Loại 2 (kg)', name: 'grade2', type: 'number', value: draft.grade2 }),
    Input({ label: 'Trái loại bỏ (sâu bệnh, nứt, méo) (kg)', name: 'rejected', type: 'number', value: draft.rejected }),
  );
}

function checklistSection(ctx: ScreenContext<State>) {
  const draft = ctx.state.draft;
  return Card(
    { title: 'Kiểm tra trước khi thu hoạch' },
    VStack(
      { gap: 12 },
      CHECKLIST.map((item) => Checkbox(item.label, { name: item.name, checked: draft[item.name] === 'on' })),
      errorAlert(ctx.state, 'checklist'),
    ),
  );
}

function photoSection(ctx: ScreenContext<State>) {
  return VStack(
    { gap: 8 },
    Text('Ảnh thu hoạch', { strong: true, size: 'sm' }),
    Grid(
      3,
      { gap: 8 },
      ctx.state.photos.map((photo) => Placeholder(photo, { icon: 'image', height: 72 })),
      Button('Chụp ảnh', { icon: 'camera', onClick: (event) => addPhoto(ctx, event) }),
    ),
    errorAlert(ctx.state, 'photo'),
  );
}

function confirmationSection(ctx: ScreenContext<State>) {
  const draft = ctx.state.draft;
  return VStack(
    { gap: 12 },
    Checkbox('Tôi vẫn muốn ghi thu hoạch trong thời gian cách ly', { name: 'confirm', checked: draft.confirm === 'on' }),
    Select({ label: 'Lý do', name: 'reason', options: REASONS, value: draft.reason, placeholder: 'Chọn lý do', required: true }),
    errorAlert(ctx.state, 'confirmation'),
  );
}

function harvestFields(ctx: ScreenContext<State>, garden: Garden) {
  const draft = ctx.state.draft;
  return [
    !garden.safe && phiWarning(garden),
    Input({ label: 'Ngày thu hoạch', name: 'date', type: 'date', value: draft.date }),
    quantityFields(draft),
    quantityError(ctx.state),
    Text('Tổng được tính khi lưu', { muted: true, size: 'sm' }),
    Input({ label: 'Số cây đã thu', name: 'trees', type: 'number', value: draft.trees }),
    checklistSection(ctx),
    photoSection(ctx),
    !garden.safe && confirmationSection(ctx),
  ];
}

function recordBadges(record: HarvestRecord) {
  const tone: Tone = record.flagged ? 'danger' : 'success';
  return VStack(
    { gap: 4, align: 'end' },
    Badge(record.flagged ? 'Trong thời gian cách ly' : 'An toàn', tone),
    !record.synced && Badge('Chưa đồng bộ', 'warning'),
  );
}

function recordItem(ctx: ScreenContext<State>, record: HarvestRecord) {
  return {
    title: `${record.gardenName} · ${record.date}`,
    subtitle: `${formatKg(record.total)} · L1 ${formatNumber(record.grade1)} · L2 ${formatNumber(record.grade2)} · loại bỏ ${formatNumber(record.rejected)}`,
    trailing: recordBadges(record),
    onClick: () => ctx.toast(OUT_OF_JOURNEY),
  };
}

function syncBar(records: HarvestRecord[]) {
  const pending = records.filter((record) => !record.synced).length;
  return pending > 0 ? Alert(`${pending} bản ghi chưa đồng bộ`, { tone: 'warning' }) : Alert(`Đã đồng bộ lúc ${SYNC_TIME}`, { tone: 'success' });
}

function gardensScreen(ctx: ScreenContext<State>) {
  return harvestShell(
    ctx,
    { title: 'Vườn của tôi', activeTab: 'vuon' },
    Card({}, Text(`${SEASON.name} · Giai đoạn: ${HARVEST_STAGE.name} (${HARVEST_STAGE.start.slice(0, 5)} – ${HARVEST_STAGE.end})`)),
    List(GARDEN_IDS.map((id) => gardenItem(ctx, id))),
  );
}

function gardenScreen(ctx: ScreenContext<State>) {
  const garden = GARDENS[ctx.state.garden];
  return harvestShell(
    ctx,
    { title: garden.plot.name, onBack: () => ctx.go('gardens') },
    safetyAlert(garden),
    Card(
      {},
      KeyValue([
        ['Lần phun cuối', formatDate(garden.sprayedOn)],
        ['Thuốc', garden.input.name],
        ['Cách ly', `${garden.input.phiDays} ngày`],
      ]),
    ),
    Button('Ghi thu hoạch', { variant: 'primary', size: 'lg', block: true, onClick: () => startHarvestForm(ctx) }),
    Card(
      { title: 'Mùa này' },
      KeyValue([
        ['Dự kiến', `${formatNumber(garden.plot.areaHa * SEASON.yieldPerHa)} tấn`],
        ['Đã thu', formatKg(harvestedKg(ctx.state.records, garden.plot.name))],
      ]),
    ),
  );
}

function harvestFormScreen(ctx: ScreenContext<State>) {
  const garden = GARDENS[ctx.state.garden];
  return harvestShell(
    ctx,
    { title: `Ghi thu hoạch · ${garden.plot.name}`, onBack: () => backToGarden(ctx) },
    Form(
      (values) => saveHarvest(ctx, values),
      ...harvestFields(ctx, garden),
      Grid(
        2,
        { gap: 12 },
        Button('Hủy', { size: 'lg', block: true, onClick: () => backToGarden(ctx) }),
        Button('Lưu thu hoạch', { type: 'submit', variant: 'primary', size: 'lg', block: true }),
      ),
    ),
  );
}

function harvestsScreen(ctx: ScreenContext<State>) {
  const records = ctx.state.records;
  return harvestShell(
    ctx,
    { title: 'Thu hoạch', activeTab: 'thu-hoach' },
    syncBar(records),
    Grid(
      2,
      { gap: 12 },
      Stat('Đã thu mùa này', formatKg(records.reduce((sum, record) => sum + record.total, 0))),
      Stat('Số lần thu', records.length),
    ),
    records.length > 0
      ? List(records.map((record) => recordItem(ctx, record)))
      : EmptyState({ title: 'Chưa có bản ghi thu hoạch', icon: 'cart' }),
  );
}

const journey: Journey<State> = {
  id: 'FA-03',
  name: 'Harvest within the pre-harvest interval',
  persona: 'Farmer: Nguyễn Thái Phong, head of household HO-001, 2 durian gardens',
  goal: 'The harvest is recorded only when it is safe, with the quantity harvested.',
  device: 'mobile',
  initialState: { online: true, garden: 'vuon-1', draft: DEFAULT_DRAFT, photos: [], records: [] },

  steps: [
    {
      screen: 'gardens',
      label: 'Choose garden',
      note: 'Opens the app, sees each garden\'s harvest status and taps Vườn 1 → opens the garden.\nVườn 2 shows the alternate path with the pre-harvest interval warning.',
    },
    {
      screen: 'garden',
      label: 'Check the safe date',
      note: 'Reads the last pesticide application and the earliest safe harvest date, taps Ghi thu hoạch → opens the harvest form (no warning: past the interval).\nFor Vườn 2 the card is danger and the form shows the warning.',
    },
    {
      screen: 'harvest-form',
      label: 'Record the harvest',
      note: 'Keeps the pre-harvest checks ticked, enters date, quantities per grade and rejected fruit, takes 2 photos (Chụp ảnh), taps Lưu thu hoạch → saves and syncs the record.\nClear all quantities → inline error. Untick a check → warning. Toggle Ngoại tuyến before saving → Chưa đồng bộ.',
    },
    {
      screen: 'harvests',
      label: 'See the record',
      note: 'Checks the harvest list → the record shows 2.565 kg, An toàn, synced.\nGoing back online syncs offline records.',
      state: { online: true, garden: 'vuon-1', records: [SAVED_RECORD] },
    },
  ],

  screens: {
    gardens: gardensScreen,
    garden: gardenScreen,
    'harvest-form': harvestFormScreen,
    harvests: harvestsScreen,
  },
};

const meta: Meta<{ step: number }> = {
  title: 'JOURNEYS/Harvest and Traceability/FA-03 Harvest within the pre-harvest interval',
  args: { step: 1 },
  argTypes: { step: { control: { type: 'range', min: 1, max: journey.steps.length, step: 1 } } },
};
export default meta;

export const Prototype: StoryObj<{ step: number }> = {
  name: 'FA-03 Harvest within the pre-harvest interval',
  render: (args) => createPrototype(journey, { step: args.step }),
};
