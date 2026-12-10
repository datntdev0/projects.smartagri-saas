import type { Meta, StoryObj } from '@storybook/html-vite';
import {
  createPrototype,
  type Journey,
  type ScreenContext,
  type Child,
  type Tone,
  Alert,
  Badge,
  Button,
  ChipGroup,
  Form,
  Grid,
  HStack,
  Icon,
  Input,
  KeyValue,
  List,
  Modal,
  Placeholder,
  Select,
  Text,
  Textarea,
  VStack,
} from '../src';
import { FARM_TABS, OFFLINE_BANNER, farmShell } from '../src/apps/farm';
import { OUT_OF_JOURNEY } from '../src/apps/admin';
import { INPUT_OPTIONS, OTHER_INPUT, PESTS, REJECTION_REASON, REVIEW_QUEUE, findApprovedInput, phiLabel, type ApprovedInput, type LogStatus } from '../src/data/logbook';

interface EditFields {
  date: string;
  input: string;
  otherName: string;
  dose: string;
  amount: string;
  pests: string;
  photos: string[];
  note: string;
}

interface TextDraft {
  date: string;
  otherName: string;
  dose: string;
  amount: string;
  note: string;
}

interface State extends EditFields {
  online: boolean;
  submitted: boolean;
  pendingSync: boolean;
  editError?: string;
}

type Ctx = ScreenContext<State>;

const REJECTED_LOG = REVIEW_QUEUE.find((log) => log.id === 'NK-0912-002')!;

const EDIT_ORIGINAL: EditFields = {
  date: REJECTED_LOG.date,
  input: OTHER_INPUT,
  otherName: REJECTED_LOG.input!,
  dose: REJECTED_LOG.dose!,
  amount: REJECTED_LOG.amount!,
  pests: REJECTED_LOG.pests!,
  photos: REJECTED_LOG.photos,
  note: '',
};

const CORRECTED_INPUT = findApprovedInput('Movento 150 OD')!;
const LABEL_PHOTO = 'IMG_0912_07.jpg (nhãn thuốc)';
const CORRECTION_NOTE = 'Tôi chọn nhầm tên thuốc. Thuốc đã phun là Movento 150 OD, có ảnh nhãn chai.';
const SYNCED_AT = '10:55';
const NOTHING_CHANGED = 'Bạn chưa sửa gì. Sửa thông tin hoặc thêm ảnh trước khi gửi lại.';
const NOTIFICATION_TABS = FARM_TABS.map((tab) => (tab.id === 'thong-bao' ? { ...tab, label: 'Thông báo (1)' } : tab));
const FARM_ROUTES = { 'nhat-ky': 'logs', 'thong-bao': 'notifications' };

const STATUS_TONE: Record<LogStatus, Tone> = {
  'Chưa đồng bộ': 'neutral',
  'Chờ duyệt': 'warning',
  'Đã duyệt': 'success',
  'Bị trả lại': 'danger',
};

const outOfJourney = (ctx: Ctx) => () => ctx.toast(OUT_OF_JOURNEY);

function textDraft(state: State): TextDraft {
  const { date, otherName, dose, amount, note } = state;
  return { date, otherName, dose, amount, note };
}

function isChanged(fields: EditFields) {
  const otherNameChanged = fields.input === OTHER_INPUT && fields.otherName !== EDIT_ORIGINAL.otherName;
  const photosChanged = fields.photos.length !== EDIT_ORIGINAL.photos.length;
  const valuesChanged = (['date', 'input', 'dose', 'amount', 'pests', 'note'] as const).some((key) => fields[key] !== EDIT_ORIGINAL[key]);
  return otherNameChanged || photosChanged || valuesChanged;
}

function inputLabel(fields: EditFields) {
  return fields.input === OTHER_INPUT ? fields.otherName : fields.input;
}

function nextPhotoName(photos: string[]) {
  return photos.length === EDIT_ORIGINAL.photos.length ? LABEL_PHOTO : `IMG_0912_${String(6 + photos.length).padStart(2, '0')}.jpg`;
}

function nextDose(draft: TextDraft, input: string) {
  const untouched = !draft.dose || draft.dose === EDIT_ORIGINAL.dose;
  return untouched ? (findApprovedInput(input)?.dose ?? draft.dose) : draft.dose;
}

function logStatus(state: State): LogStatus {
  if (!state.submitted) return 'Bị trả lại';
  return state.pendingSync ? 'Chưa đồng bộ' : 'Chờ duyệt';
}

function patchEdit(ctx: Ctx, draft: TextDraft, patch: Partial<State>) {
  ctx.set({ ...draft, editError: undefined, ...patch });
}

function pickInput(ctx: Ctx, draft: TextDraft, input: string) {
  patchEdit(ctx, draft, { input, dose: nextDose(draft, input) });
}

function addPhoto(ctx: Ctx, draft: TextDraft) {
  patchEdit(ctx, draft, { photos: [...ctx.state.photos, nextPhotoName(ctx.state.photos)] });
}

function toggleEditOnline(ctx: Ctx, draft: TextDraft, online: boolean) {
  patchEdit(ctx, draft, { online });
}

function resubmit(ctx: Ctx, values: Record<string, string>) {
  const edited = { ...ctx.state, ...values };
  if (!isChanged(edited)) {
    ctx.set({ ...values, editError: NOTHING_CHANGED });
    return;
  }
  const online = ctx.state.online;
  ctx.go('logs', { ...values, submitted: true, pendingSync: !online, editError: undefined });
  ctx.toast(online ? 'Đã gửi lại cho cán bộ kỹ thuật' : 'Đã lưu trên máy, sẽ gửi khi có mạng', online ? 'success' : 'neutral');
}

function discardChanges(ctx: Ctx) {
  ctx.go('log-rejected', { ...EDIT_ORIGINAL, editError: undefined });
}

function DiscardModal(ctx: Ctx, close: () => void) {
  return Modal({
    title: 'Bỏ các thay đổi?',
    body: Text('Các thay đổi chưa gửi sẽ bị bỏ.'),
    onClose: close,
    footer: [Button('Tiếp tục sửa', { onClick: close }), Button('Bỏ thay đổi', { variant: 'primary', onClick: () => discardChanges(ctx) })],
  });
}

function askDiscard(ctx: Ctx) {
  ctx.openModal((close) => DiscardModal(ctx, close));
}

function syncPending(ctx: Ctx, online: boolean) {
  ctx.set({ online, pendingSync: false });
  ctx.toast('Đã đồng bộ 1 nhật ký', 'success');
}

function toggleLogsOnline(ctx: Ctx, online: boolean) {
  if (online && ctx.state.pendingSync) syncPending(ctx, online);
  else ctx.set({ online });
}

function syncNow(ctx: Ctx) {
  if (ctx.state.online) syncPending(ctx, true);
  else ctx.toast('Chưa có kết nối');
}

function LabeledBlock(label: string, content: Child) {
  return VStack({ gap: 6 }, Text(label, { size: 'sm', strong: true }), content);
}

function PhotoGrid(photos: string[], addTile?: Child) {
  return Grid(3, { gap: 8 }, photos.map((photo) => Placeholder(photo, { height: 80, icon: 'image' })), addTile);
}

function InputFacts(input: ApprovedInput) {
  return KeyValue([
    ['Hoạt chất', input.activeIngredient],
    ['Liều khuyến cáo', input.dose],
    ['Thời gian cách ly', phiLabel(input)],
    ['Trong danh mục', 'Có'],
  ]);
}

function SyncBar(ctx: Ctx) {
  if (ctx.state.pendingSync) {
    return Alert('1 nhật ký chưa đồng bộ', { tone: 'info', action: Button('Đồng bộ ngay', { size: 'sm', onClick: () => syncNow(ctx) }) });
  }
  return ctx.state.online ? Alert(`Đã đồng bộ lúc ${SYNCED_AT}`, { tone: 'success' }) : Alert(OFFLINE_BANNER, { tone: 'warning' });
}

function CurrentLogBadges(state: State) {
  const status = logStatus(state);
  return HStack(
    { gap: 6, wrap: true, justify: 'end' },
    Badge(status, STATUS_TONE[status]),
    status === 'Chờ duyệt' && Badge('Đã sửa'),
    state.input === OTHER_INPUT && Badge('Cần kiểm tra', 'danger'),
  );
}

const notifications = (ctx: Ctx) =>
  farmShell(
    ctx,
    { title: 'Thông báo', activeTab: 'thong-bao', tabs: NOTIFICATION_TABS, routes: FARM_ROUTES },
    List([
      {
        leading: Icon('alert'),
        title: 'Nhật ký bị trả lại',
        subtitle: `${REJECTED_LOG.activity} · ${REJECTED_LOG.garden} · ${REJECTED_LOG.date} — Lê Văn Hùng`,
        trailing: Text('10:48', { muted: true, size: 'xs' }),
        onClick: () => ctx.go('log-rejected'),
      },
      {
        leading: Icon('bell'),
        title: 'Nhắc lịch: phòng bọ trĩ giai đoạn Nở nhụy',
        subtitle: '01/12/2026',
        onClick: outOfJourney(ctx),
      },
      {
        leading: Icon('bell'),
        title: 'Mùa vụ Niên vụ 2027 đã bắt đầu',
        subtitle: '15/05/2026',
        onClick: outOfJourney(ctx),
      },
    ]),
  );

const logRejected = (ctx: Ctx) =>
  farmShell(
    ctx,
    { title: 'Nhật ký bị trả lại', onBack: () => ctx.go('notifications') },
    Alert(REJECTION_REASON, { tone: 'danger', title: 'Lý do từ cán bộ kỹ thuật (Lê Văn Hùng)' }),
    KeyValue([
      ['Ngày', REJECTED_LOG.date],
      ['Giai đoạn sinh trưởng', REJECTED_LOG.stage],
      ['Nội dung thực hiện', REJECTED_LOG.activity],
      ['Vườn', REJECTED_LOG.garden],
      ['Tên SVGH', REJECTED_LOG.pests],
      ['Biện pháp xử lý', Badge(`${REJECTED_LOG.input} (ngoài danh mục)`, 'danger')],
      ['Hoạt chất', REJECTED_LOG.activeIngredient],
      ['Khối lượng sử dụng', REJECTED_LOG.dose],
      ['Lượng dùng', REJECTED_LOG.amount],
      ['Thời gian cách ly', Badge('Chưa có', 'danger')],
    ]),
    PhotoGrid(REJECTED_LOG.photos),
    Button('Sửa nhật ký', { variant: 'primary', icon: 'edit', block: true, onClick: () => ctx.go('log-edit', { editError: undefined }) }),
    Button('Gọi cán bộ kỹ thuật', { icon: 'phone', block: true, onClick: outOfJourney(ctx) }),
  );

const logEdit = (ctx: Ctx) => {
  const { state } = ctx;
  const draft = textDraft(state);
  const approved = findApprovedInput(state.input);
  return farmShell(
    ctx,
    { title: 'Sửa nhật ký', onBack: () => askDiscard(ctx), onToggleOnline: (online) => toggleEditOnline(ctx, draft, online) },
    Form(
      (values) => resubmit(ctx, values),
      Alert('Cần sửa: thuốc ngoài danh mục, thiếu ảnh nhãn thuốc.', { tone: 'warning' }),
      Input({ label: 'Ngày', name: 'date', value: state.date, onInput: (v) => (draft.date = v) }),
      KeyValue([
        ['Giai đoạn sinh trưởng', REJECTED_LOG.stage],
        ['Nội dung thực hiện', REJECTED_LOG.activity],
      ]),
      Select({ label: 'Biện pháp xử lý (thuốc BVTV)', name: 'input', options: INPUT_OPTIONS, value: state.input, onChange: (input) => pickInput(ctx, draft, input) }),
      approved ? InputFacts(approved) : Input({ label: 'Tên thuốc', name: 'otherName', value: state.otherName, onInput: (v) => (draft.otherName = v) }),
      !approved && Alert('Thuốc không có trong danh mục được phép.', { tone: 'danger' }),
      Input({ label: 'Khối lượng sử dụng', name: 'dose', value: state.dose, onInput: (v) => (draft.dose = v) }),
      Input({ label: 'Lượng dùng', name: 'amount', value: state.amount, onInput: (v) => (draft.amount = v) }),
      LabeledBlock('Tên SVGH phát hiện/xử lý', ChipGroup({ options: PESTS, active: state.pests, onChange: (pests) => patchEdit(ctx, draft, { pests }) })),
      LabeledBlock('Ảnh', PhotoGrid(state.photos, Button('Chụp ảnh', { icon: 'camera', block: true, onClick: () => addPhoto(ctx, draft) }))),
      Textarea({ label: 'Ghi chú', name: 'note', value: state.note, onInput: (v) => (draft.note = v) }),
      state.editError && Alert(state.editError, { tone: 'warning' }),
      HStack({ gap: 8 }, Button('Hủy', { onClick: () => askDiscard(ctx) }), Button('Gửi lại', { type: 'submit', variant: 'primary' })),
    ),
  );
};

const logs = (ctx: Ctx) =>
  farmShell(
    ctx,
    { title: 'Nhật ký', activeTab: 'nhat-ky', routes: FARM_ROUTES, onToggleOnline: (online) => toggleLogsOnline(ctx, online) },
    SyncBar(ctx),
    List([
      {
        title: `${REJECTED_LOG.activity} · ${REJECTED_LOG.garden} · ${REJECTED_LOG.date}`,
        subtitle: `${inputLabel(ctx.state)} · ${ctx.state.pests}`,
        trailing: CurrentLogBadges(ctx.state),
        onClick: outOfJourney(ctx),
      },
      {
        title: 'Bón phân · Vườn 1 · 02/12/2026',
        trailing: Badge('Đã duyệt', STATUS_TONE['Đã duyệt']),
        onClick: outOfJourney(ctx),
      },
    ]),
  );

const journey: Journey<State> = {
  id: 'FA-02',
  name: 'Correct a rejected log',
  persona: 'Farmer Võ Văn Tâm (HO-002)',
  goal: 'A log sent back by the technical officer is fixed and resubmitted.',
  device: 'mobile',
  initialState: { ...EDIT_ORIGINAL, online: true, submitted: false, pendingSync: false },

  steps: [
    {
      screen: 'notifications',
      label: 'Open the notification',
      note: 'Opens the app from the Zalo link; taps the notification "Nhật ký bị trả lại" → opens the rejected log.',
    },
    {
      screen: 'log-rejected',
      label: 'Read the reason',
      note: "Reads the technical officer's reason; taps Sửa nhật ký → opens the log in edit mode.",
    },
    {
      screen: 'log-edit',
      label: 'Correct the input',
      note: 'Changes Biện pháp xử lý from Thuốc khác: Regent 800WG to Movento 150 OD from the approved list; Khối lượng sử dụng fills in with 16ml/16 lít → the flag warning disappears.\nHủy asks to discard; Gửi lại with no change shows an alert; keep Thuốc khác and add a photo to see the flagged resubmit.',
    },
    {
      screen: 'log-edit',
      label: 'Add the missing photo',
      note: 'Taps Chụp ảnh to add a photo of the bottle label; adds a note → photo added.',
      state: { input: CORRECTED_INPUT.name, dose: CORRECTED_INPUT.dose },
    },
    {
      screen: 'log-edit',
      label: 'Resubmit',
      note: 'Taps Gửi lại → saves a correction, syncs it; opens Nhật ký with the log Chờ duyệt · Đã sửa.\nToggle Ngoại tuyến first to see Chưa đồng bộ, then go back online on Nhật ký.',
      state: { photos: [...REJECTED_LOG.photos, LABEL_PHOTO], note: CORRECTION_NOTE },
    },
  ],

  screens: {
    notifications,
    'log-rejected': logRejected,
    'log-edit': logEdit,
    logs,
  },
};

const meta: Meta<{ step: number }> = {
  title: 'JOURNEYS/Crop Season and Farming Log/FA-02 Correct a rejected log',
  args: { step: 1 },
  argTypes: { step: { control: { type: 'range', min: 1, max: journey.steps.length, step: 1 } } },
};
export default meta;

export const Prototype: StoryObj<{ step: number }> = {
  name: 'FA-02 Correct a rejected log',
  render: (args) => createPrototype(journey, { step: args.step }),
};
