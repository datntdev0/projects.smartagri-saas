import type { Meta, StoryObj } from '@storybook/html-vite';
import {
  createPrototype,
  type Journey,
  type ListItem,
  type ScreenContext,
  Alert,
  Badge,
  Button,
  Card,
  Chip,
  FeatureTile,
  Form,
  Grid,
  HStack,
  Icon,
  Input,
  KeyValue,
  List,
  Placeholder,
  Select,
  Text,
  Textarea,
  VStack,
} from '../src';
import { OUT_OF_JOURNEY } from '../src/apps/admin';
import { FARM_TABS, OFFLINE_BANNER, farmShell } from '../src/apps/farm';
import { COOPERATIVE } from '../src/data/cooperative';
import { GROWING_AREA, GROWTH_STAGES, SEASON } from '../src/data/cultivation';
import { formatHa } from '../src/data/format';
import { PLOTS } from '../src/data/households';
import {
  ACTIVITY_TYPES,
  FERTILIZER_OPTIONS,
  INPUT_OPTIONS,
  OTHER_INPUT,
  PESTICIDES,
  PESTS,
  findApprovedInput,
  phiLabel,
  type ApprovedInput,
  type FarmLog,
} from '../src/data/logbook';

interface State {
  online: boolean;
  activity?: string;
  date: string;
  input?: string;
  otherName?: string;
  dose?: string;
  amount?: string;
  pests: string[];
  photos: string[];
  note?: string;
  error?: string;
  log?: FarmLog;
}

type Ctx = ScreenContext<State>;
type Values = Record<string, string>;
type Fact = [string, string];

const TODAY = '09/12/2026';
const SYNC_TIME = '09:42';
const FARMER = { code: 'HO-001', head: 'Nguyễn Thái Phong' };
const GARDEN = PLOTS.find((plot) => plot.id === 'HO-001-1')!;
const MY_PLOTS = PLOTS.filter((plot) => plot.householdCode === FARMER.code);
const STAGE = GROWTH_STAGES.find((stage) => stage.name === 'Nở nhụy')!;
const STAGE_RANGE = `${STAGE.start.slice(0, 5)} – ${STAGE.end}`;
const CONTEXT_LINE = `${GARDEN.name} · ${SEASON.name} · ${STAGE.name}`;
const SAMPLE_AMOUNT = '2 bình (32 lít)';
const SAMPLE_OTHER_INPUT = 'Regent 800WG';
const SAMPLE_OTHER_DOSE = '1 gói/16 lít';
const SAMPLE_NOTE = 'Kiểm tra vườn thấy bọ trĩ trên hoa, phun toàn tán.';
const SPRAY = 'Phun thuốc BVTV';
const GPS = { position: '10.3846, 106.0592 (±6 m)', inside: 'Có' };
const MESSAGES = {
  inputRequired: 'Chọn biện pháp xử lý và nhập khối lượng sử dụng.',
  photoRequired: 'Chụp ít nhất 1 ảnh khi phun thuốc.',
  savedOnline: 'Đã lưu và đồng bộ',
  savedOffline: 'Đã lưu trên máy, sẽ đồng bộ khi có mạng',
  synced: 'Đã đồng bộ 1 nhật ký',
  noConnection: 'Chưa có kết nối',
};
const EARLIER_LOGS = [
  { activity: 'Thụ phấn', date: '03/12/2026', input: undefined },
  { activity: SPRAY, date: '18/10/2026', input: 'Bamectin 22.2WG' },
];
const ROUTES = { vuon: 'gardens', 'nhat-ky': 'logs' };

function pesticideFacts(approved: ApprovedInput): Fact[] {
  return [
    ['Hoạt chất', approved.activeIngredient],
    ['Liều khuyến cáo', approved.dose],
    ['Thời gian cách ly', phiLabel(approved)],
    ['Đối tượng', approved.target ?? ''],
  ];
}

function fertilizerFacts(approved: ApprovedInput): Fact[] {
  return [['Liều khuyến cáo', approved.dose]];
}

const PESTICIDE_KIND = {
  label: 'Biện pháp xử lý (thuốc BVTV)',
  placeholder: 'Chọn thuốc BVTV trong danh mục HTX',
  options: INPUT_OPTIONS,
  amount: SAMPLE_AMOUNT,
  facts: pesticideFacts,
};
const FERTILIZER_KIND = {
  label: 'Biện pháp xử lý (phân bón)',
  placeholder: 'Chọn phân bón trong danh mục HTX',
  options: FERTILIZER_OPTIONS,
  amount: '20 gốc (40 kg)',
  facts: fertilizerFacts,
};

function outOfJourney(ctx: Ctx) {
  ctx.toast(OUT_OF_JOURNEY);
}

function formValues(): Values {
  const form = document.querySelector<HTMLFormElement>('.proto-screen form');
  if (!form) return {};
  return Object.fromEntries([...new FormData(form).entries()].map(([key, value]) => [key, String(value)]));
}

function activityOf(label: string | undefined) {
  return ACTIVITY_TYPES.find((type) => type.label === label);
}

function inputKind(state: State) {
  return state.activity === SPRAY ? PESTICIDE_KIND : FERTILIZER_KIND;
}

function defaultDose(input: string | undefined) {
  if (input === OTHER_INPUT) return SAMPLE_OTHER_DOSE;
  return findApprovedInput(input)?.dose ?? '';
}

function needsInput(state: State) {
  return activityOf(state.activity)?.needsInput ?? false;
}

function inputName(state: State) {
  if (state.input === OTHER_INPUT) return (state.otherName ?? '').trim() || SAMPLE_OTHER_INPUT;
  return state.input ?? '';
}

function inputPatch(values: Values): Partial<State> {
  return {
    date: values.date ?? TODAY,
    input: values.input ?? '',
    otherName: values.otherName,
    dose: values.dose ?? '',
    amount: values.amount ?? '',
  };
}

function buildLog(state: State, note: string, synced: boolean): FarmLog {
  const approved = findApprovedInput(state.input);
  const withInput = needsInput(state);
  const name = inputName(state);
  const flagged = withInput && !approved;
  return {
    id: 'NK-0912-001',
    date: state.date,
    stage: STAGE.name,
    householdCode: FARMER.code,
    household: FARMER.head,
    garden: GARDEN.name,
    activity: state.activity ?? '',
    input: withInput ? name : undefined,
    activeIngredient: approved?.activeIngredient,
    dose: withInput ? state.dose : undefined,
    amount: withInput ? state.amount : undefined,
    phi: phiLabel(approved),
    inApprovedList: withInput ? !!approved : undefined,
    pests: state.pests.join(', '),
    photos: state.photos,
    note,
    syncedAt: synced ? `${TODAY} ${SYNC_TIME}` : '',
    flags: flagged ? [`Thuốc không có trong danh mục được phép: ${name}`] : [],
    status: synced ? 'Chờ duyệt' : 'Chưa đồng bộ',
  };
}

const SAMPLE_PHOTOS = ['IMG_0912_01.jpg', 'IMG_0912_02.jpg'];
const SAVED_LOG = buildLog(
  {
    online: true,
    activity: SPRAY,
    date: TODAY,
    input: PESTICIDES[0]!.name,
    dose: PESTICIDES[0]!.dose,
    amount: SAMPLE_AMOUNT,
    pests: [PESTS[0]!],
    photos: SAMPLE_PHOTOS,
  },
  SAMPLE_NOTE,
  true,
);

function isPending(log: FarmLog | undefined) {
  return log?.status === 'Chưa đồng bộ';
}

function syncedLog(log: FarmLog): FarmLog {
  return { ...log, status: 'Chờ duyệt', syncedAt: `${TODAY} ${SYNC_TIME}` };
}

function syncPending(ctx: Ctx, patch: Partial<State>) {
  const log = ctx.state.log;
  if (!log || !isPending(log)) {
    ctx.set(patch);
    return;
  }
  ctx.set({ ...patch, log: syncedLog(log) });
  ctx.toast(MESSAGES.synced, 'success');
}

function syncNow(ctx: Ctx) {
  if (ctx.state.online) syncPending(ctx, {});
  else ctx.toast(MESSAGES.noConnection);
}

function toggleOnLogs(ctx: Ctx, online: boolean) {
  if (online) syncPending(ctx, { online });
  else ctx.set({ online });
}

function pickActivity(ctx: Ctx, label: string, withInput: boolean) {
  ctx.go(withInput ? 'log-input' : 'log-evidence', {
    activity: label,
    input: undefined,
    otherName: undefined,
    dose: undefined,
    amount: undefined,
    error: undefined,
  });
}

function pickInput(ctx: Ctx, value: string) {
  const values = formValues();
  const typed = (values.dose ?? '').trim();
  const typedDose = typed && typed !== defaultDose(ctx.state.input) ? typed : undefined;
  ctx.set({ ...inputPatch(values), input: value, dose: typedDose ?? defaultDose(value), error: undefined });
}

function submitInput(ctx: Ctx, values: Values) {
  const patch = inputPatch(values);
  if (!patch.input || !patch.dose?.trim()) {
    ctx.set({ ...patch, error: MESSAGES.inputRequired });
    return;
  }
  ctx.go('log-evidence', { ...patch, error: undefined });
}

function togglePest(ctx: Ctx, pest: string) {
  const pests = ctx.state.pests.includes(pest) ? ctx.state.pests.filter((p) => p !== pest) : [...ctx.state.pests, pest];
  ctx.set({ pests, note: formValues().note, error: undefined });
}

function addPhoto(ctx: Ctx) {
  const photo = `IMG_0912_${String(ctx.state.photos.length + 1).padStart(2, '0')}.jpg`;
  ctx.set({ photos: [...ctx.state.photos, photo], note: formValues().note, error: undefined });
}

function saveLog(ctx: Ctx, values: Values) {
  const note = values.note ?? '';
  if (ctx.state.activity === SPRAY && ctx.state.photos.length === 0) {
    ctx.set({ note, error: MESSAGES.photoRequired });
    return;
  }
  const online = ctx.state.online;
  ctx.go('logs', { log: buildLog(ctx.state, note, online), note, error: undefined });
  ctx.toast(online ? MESSAGES.savedOnline : MESSAGES.savedOffline, 'success');
}

function backFromEvidence(ctx: Ctx) {
  ctx.go(needsInput(ctx.state) ? 'log-input' : 'activity-type', { error: undefined });
}

function ErrorAlert(error: string | undefined) {
  return error && Alert(error, { tone: 'danger' });
}

function SectionLabel(text: string) {
  return Text(text, { strong: true });
}

function PlotItem(ctx: Ctx, plot: (typeof PLOTS)[number]): ListItem {
  return {
    title: plot.name,
    subtitle: `${plot.crop} ${plot.variety} · ${formatHa(plot.areaHa)} · ${plot.trees} cây`,
    trailing: Icon('chevron-right'),
    onClick: plot.id === GARDEN.id ? () => ctx.go('garden') : () => outOfJourney(ctx),
  };
}

function EarlierLogItem(ctx: Ctx, entry: (typeof EARLIER_LOGS)[number], withGarden: boolean): ListItem {
  const title = withGarden ? `${entry.activity} · ${GARDEN.name} · ${entry.date}` : `${entry.activity} · ${entry.date}`;
  return { title, subtitle: entry.input, trailing: Badge('Đã duyệt', 'success'), onClick: () => outOfJourney(ctx) };
}

function NewLogItem(ctx: Ctx, log: FarmLog): ListItem {
  const pending = isPending(log);
  return {
    title: `${log.activity} · ${log.garden} · ${log.date}`,
    subtitle: [log.input, log.pests].filter(Boolean).join(' · ') || undefined,
    trailing: VStack(
      { gap: 4, align: 'end' },
      Badge(log.status, pending ? 'neutral' : 'warning'),
      log.flags.length > 0 && Badge('Cần kiểm tra', 'danger'),
    ),
    onClick: () => outOfJourney(ctx),
  };
}

function SyncBar(ctx: Ctx) {
  if (isPending(ctx.state.log)) {
    return Alert('1 nhật ký chưa đồng bộ', {
      tone: 'info',
      action: Button('Đồng bộ ngay', { size: 'sm', onClick: () => syncNow(ctx) }),
    });
  }
  return Alert(`Đã đồng bộ lúc ${SYNC_TIME}`, { tone: 'success' });
}

function InputFacts(state: State) {
  if (state.input === OTHER_INPUT) {
    return [
      Input({ label: 'Tên thuốc', name: 'otherName', value: state.otherName ?? SAMPLE_OTHER_INPUT }),
      Alert('Thuốc không có trong danh mục được phép. Nhật ký sẽ được đánh dấu để cán bộ kỹ thuật kiểm tra.', { tone: 'danger' }),
    ];
  }
  const approved = findApprovedInput(state.input);
  if (!approved) return [];
  return [KeyValue(inputKind(state).facts(approved))];
}

function PestChips(ctx: Ctx) {
  return HStack({ gap: 8, wrap: true }, PESTS.map((pest) => Chip(pest, { active: ctx.state.pests.includes(pest), onClick: () => togglePest(ctx, pest) })));
}

function PhotoGrid(ctx: Ctx) {
  return Grid(
    3,
    { gap: 8 },
    ctx.state.photos.map((photo) => Placeholder(photo, { icon: 'image', height: 88 })),
    FeatureTile('camera', 'Chụp ảnh', () => addPhoto(ctx)),
  );
}

function InputSummary(state: State) {
  if (!needsInput(state)) return null;
  return Card({}, [inputName(state), state.dose, state.amount?.split(' (')[0]].filter(Boolean).join(' · '));
}

function gardensScreen(ctx: Ctx) {
  return farmShell(
    ctx,
    { title: 'Vườn của tôi', activeTab: 'vuon', tabs: FARM_TABS, routes: ROUTES },
    VStack(
      { gap: 16 },
      VStack({ gap: 2 }, Text('Chào anh Phong', { strong: true }), Text(COOPERATIVE.name, { muted: true, size: 'sm' })),
      !ctx.state.online && Alert(OFFLINE_BANNER, { tone: 'warning' }),
      List(MY_PLOTS.map((plot) => PlotItem(ctx, plot))),
      Card({}, `${SEASON.name} · Giai đoạn: ${STAGE.name} (${STAGE_RANGE})`),
    ),
  );
}

function gardenScreen(ctx: Ctx) {
  return farmShell(
    ctx,
    { title: GARDEN.name, onBack: () => ctx.go('gardens') },
    VStack(
      { gap: 16 },
      Placeholder(GARDEN.name, { icon: 'image', height: 120 }),
      KeyValue([
        ['Mùa vụ', SEASON.name],
        ['Giai đoạn', STAGE.name],
        ['Vùng trồng', GROWING_AREA.code],
      ]),
      Button('Ghi nhật ký', { variant: 'primary', block: true, size: 'lg', icon: 'plus', onClick: () => ctx.go('activity-type') }),
      SectionLabel('Nhật ký gần đây'),
      List(EARLIER_LOGS.map((entry) => EarlierLogItem(ctx, entry, false))),
    ),
  );
}

function activityTypeScreen(ctx: Ctx) {
  return farmShell(
    ctx,
    { title: 'Bạn đã làm gì?', onBack: () => ctx.go('garden') },
    VStack(
      { gap: 16 },
      Text(CONTEXT_LINE, { muted: true }),
      Grid(2, {}, ACTIVITY_TYPES.map((type) => FeatureTile(type.icon, type.label, () => pickActivity(ctx, type.label, type.needsInput)))),
    ),
  );
}

function logInputScreen(ctx: Ctx) {
  const state = ctx.state;
  const kind = inputKind(state);
  return farmShell(
    ctx,
    { title: state.activity, onBack: () => ctx.go('activity-type', { error: undefined }) },
    Form(
      (values) => submitInput(ctx, values),
      Text('Bước 1/2 · Vật tư', { muted: true }),
      Input({ label: 'Ngày', name: 'date', value: state.date }),
      Select({
        label: kind.label,
        name: 'input',
        options: kind.options,
        value: state.input,
        placeholder: kind.placeholder,
        required: true,
        onChange: (value) => pickInput(ctx, value),
      }),
      ...InputFacts(state),
      Input({ label: 'Khối lượng sử dụng', name: 'dose', value: state.dose ?? defaultDose(state.input), required: true }),
      Input({ label: 'Lượng dùng', name: 'amount', value: state.amount ?? kind.amount }),
      ErrorAlert(state.error),
      Button('Tiếp tục', { type: 'submit', variant: 'primary', block: true, size: 'lg' }),
    ),
  );
}

function logEvidenceScreen(ctx: Ctx) {
  const state = ctx.state;
  return farmShell(
    ctx,
    { title: state.activity, onBack: () => backFromEvidence(ctx) },
    Form(
      (values) => saveLog(ctx, values),
      Text('Bước 2/2 · Bằng chứng', { muted: true }),
      InputSummary(state),
      SectionLabel('Sinh vật gây hại phát hiện/xử lý'),
      PestChips(ctx),
      SectionLabel('Ảnh'),
      PhotoGrid(ctx),
      KeyValue([
        ['Vị trí', GPS.position],
        ['Trong ranh giới vườn', GPS.inside],
      ]),
      Textarea({ label: 'Ghi chú', name: 'note', value: state.note, placeholder: SAMPLE_NOTE }),
      ErrorAlert(state.error),
      Button('Lưu nhật ký', { type: 'submit', variant: 'primary', block: true, size: 'lg' }),
    ),
  );
}

function logsScreen(ctx: Ctx) {
  const log = ctx.state.log;
  return farmShell(
    ctx,
    { title: 'Nhật ký', activeTab: 'nhat-ky', tabs: FARM_TABS, routes: ROUTES, onToggleOnline: (online) => toggleOnLogs(ctx, online) },
    VStack(
      { gap: 16 },
      SyncBar(ctx),
      List([...(log ? [NewLogItem(ctx, log)] : []), ...EARLIER_LOGS.map((entry) => EarlierLogItem(ctx, entry, true))]),
    ),
  );
}

const journey: Journey<State> = {
  id: 'FA-01',
  name: 'Log a farming activity in the field',
  persona: 'Farmer',
  goal: 'An activity done in the garden is recorded with evidence, even without a connection.',
  device: 'mobile',
  initialState: { online: true, date: TODAY, pests: [], photos: [] },

  steps: [
    {
      screen: 'gardens',
      label: 'Choose garden',
      note: 'Phong opens the app and taps Vườn 1.\nThe app opens the garden with the current season and stage.\nTap the header toggle to switch to Ngoại tuyến (alternate path A1).',
    },
    {
      screen: 'garden',
      label: 'Start a log',
      note: 'Phong taps Ghi nhật ký.\nThe app opens the activity types.',
    },
    {
      screen: 'activity-type',
      label: 'Pick activity',
      note: 'Phong taps Phun thuốc BVTV.\nThe app opens the input step with season and stage preselected.\nPick Thụ phấn (or Kiểm tra vườn) instead to skip the input step (A3). Pick Bón phân to see the fertilizer list (A5).',
      state: { activity: SPRAY },
    },
    {
      screen: 'log-input',
      label: 'Pick input and dose',
      note: 'Phong picks Movento 150 OD from the pesticide list, checks the dose and amount, taps Tiếp tục.\nActive ingredient, recommended dose, pre-harvest interval and target fill in, and the dose defaults to 16ml/16 lít; the app opens the evidence step.\nPick Thuốc khác to see the warning and flag the log (A2). Clear the dose to see the inline error.',
      state: { activity: SPRAY },
    },
    {
      screen: 'log-evidence',
      label: 'Add pests and photos',
      note: 'Phong ticks Bọ trĩ, takes 2 photos (GPS is captured), types the note, taps Lưu nhật ký.\nThe app saves the log and syncs it.\nSaving Phun thuốc without a photo shows an alert (A4). Offline, the log is saved on the phone (A1).',
      state: { activity: SPRAY, input: PESTICIDES[0]!.name, dose: PESTICIDES[0]!.dose, amount: SAMPLE_AMOUNT },
    },
    {
      screen: 'logs',
      label: 'See the log',
      note: 'Phong checks the log list.\nThe log shows Chờ duyệt, synced. If saved offline, toggle back to Trực tuyến or tap Đồng bộ ngay to sync.',
      state: { log: SAVED_LOG },
    },
  ],

  screens: {
    gardens: gardensScreen,
    garden: gardenScreen,
    'activity-type': activityTypeScreen,
    'log-input': logInputScreen,
    'log-evidence': logEvidenceScreen,
    logs: logsScreen,
  },
};

const meta: Meta<{ step: number }> = {
  title: 'JOURNEYS/Crop Season and Farming Log/FA-01 Log a farming activity in the field',
  args: { step: 1 },
  argTypes: { step: { control: { type: 'range', min: 1, max: journey.steps.length, step: 1 } } },
};
export default meta;

export const Prototype: StoryObj<{ step: number }> = {
  name: 'FA-01 Log a farming activity in the field',
  render: (args) => createPrototype(journey, { step: args.step }),
};
