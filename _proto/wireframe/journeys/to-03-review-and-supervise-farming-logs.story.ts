import type { Meta, StoryObj } from '@storybook/html-vite';
import {
  createPrototype,
  h,
  type Journey,
  type ScreenContext,
  type Child,
  type Option,
  type Tone,
  Alert,
  Badge,
  Button,
  Card,
  Checkbox,
  ChipGroup,
  EmptyState,
  Field,
  Form,
  Grid,
  HStack,
  KeyValue,
  List,
  Modal,
  PageHeader,
  Placeholder,
  Select,
  Stat,
  Table,
  Tabs,
  Text,
  Textarea,
  VStack,
} from '../src';
import { adminShell, OUT_OF_JOURNEY } from '../src/apps/admin';
import { REVIEW_QUEUE, REJECTION_REASON, PHONG_JOURNAL, type FarmLog, type LogStatus, type JournalEntry } from '../src/data/logbook';
import { HOUSEHOLDS, PLOTS, householdHead, sumArea } from '../src/data/households';
import { GROWING_AREA, SEASON } from '../src/data/cultivation';

type Ctx = ScreenContext<State>;

interface State {
  user: string;
  logs: FarmLog[];
  currentId?: string;
  area: string;
  household: string;
  journalHousehold: string;
  activity: string;
  flaggedOnly: boolean;
  approvedToday: number;
  reviewNotes: Record<string, string>;
}

interface SupervisionRow extends Record<string, unknown> {
  code: string;
  logs: number;
  last: string;
  rejected: number;
  flags: number;
  status: string;
  tone: Tone;
  silentDays?: number;
}

type ReviewTab = 'queue' | 'supervision' | 'journal';

type JournalKey = 'date' | 'stage' | 'activity' | 'pest' | 'treatment' | 'activeIngredient' | 'dose' | 'phi';

interface NoteModalConfig {
  title: string;
  description: string;
  label: string;
  error?: string;
  quickReasons?: string[];
  submitLabel: string;
  submitVariant: 'primary' | 'danger';
  onSubmit: (text: string) => void;
}

const LOG_PHONG = 'NK-0912-001';
const LOG_TAM = 'NK-0912-002';
const LOG_LOI = 'NK-0908-003';
const LOG_TRI = 'NK-0907-004';

const ALL = 'all';
const ALL_OPTION: Option = { value: ALL, label: 'Tất cả' };
const ACTIVITY_FILTERS = ['Phun thuốc BVTV', 'Phun phân bón lá', 'Thụ phấn'];
const QUICK_REASONS = ['Thiếu ảnh', 'Sai vật tư', 'Sai liều lượng', 'Thuốc ngoài danh mục'];
const REASON_REQUIRED = 'Nhập lý do để nông hộ biết cần sửa gì.';
const NOTE_REQUIRED = 'Nhập ghi chú duyệt để tiếp tục.';
const GPS = '10.3846, 106.0592 (±6 m)';
const JOURNAL_OWNER = HOUSEHOLDS[0]!.code;
const HOUSEHOLD_OPTIONS: Option[] = HOUSEHOLDS.slice(0, GROWING_AREA.householdCount).map((hh) => ({ value: hh.code, label: hh.head }));
const JOURNAL_COLUMNS: [JournalKey, string][] = [
  ['date', 'Ngày'],
  ['stage', 'Giai đoạn sinh trưởng'],
  ['activity', 'Nội dung thực hiện'],
  ['pest', 'Tên SVGH phát hiện/xử lý'],
  ['treatment', 'Biện pháp xử lý (thuốc BVTV/phân bón)'],
  ['activeIngredient', 'Tên hoạt chất'],
  ['dose', 'Khối lượng sử dụng'],
  ['phi', 'Thời gian cách ly'],
];
const NO_JOURNAL_TEXT = 'Chưa có nhật ký đã duyệt trong niên vụ.';

const CREATED_AT: Record<string, string> = {
  [LOG_PHONG]: '09/12/2026 09:31',
  [LOG_TAM]: '09/12/2026 09:52',
  [LOG_LOI]: '08/12/2026 17:05',
  [LOG_TRI]: '07/12/2026 15:40',
};

const SUPERVISION: SupervisionRow[] = [
  { code: 'HO-001', logs: 6, last: '09/12/2026', rejected: 0, flags: 0, status: 'Bình thường', tone: 'success' },
  { code: 'HO-002', logs: 4, last: '09/12/2026', rejected: 1, flags: 1, status: 'Cần chú ý', tone: 'warning' },
  { code: 'HO-003', logs: 5, last: '08/12/2026', rejected: 0, flags: 0, status: 'Bình thường', tone: 'success' },
  { code: 'HO-004', logs: 1, last: '18/11/2026', rejected: 0, flags: 0, status: 'Không ghi nhật ký 21 ngày', tone: 'warning', silentDays: 21 },
  { code: 'HO-005', logs: 3, last: '07/12/2026', rejected: 0, flags: 0, status: 'Bình thường', tone: 'success' },
];

const selectedIds = new Set<string>();

const reviewLogs = (logs: FarmLog[], ids: string[], status: LogStatus) => logs.map((log) => (ids.includes(log.id) ? { ...log, status } : log));

const LOGS_AFTER_APPROVE = reviewLogs(REVIEW_QUEUE, [LOG_PHONG], 'Đã duyệt');
const LOGS_AFTER_REJECT = reviewLogs(LOGS_AFTER_APPROVE, [LOG_TAM], 'Bị trả lại');
const LOGS_AFTER_BULK = reviewLogs(LOGS_AFTER_REJECT, [LOG_LOI, LOG_TRI], 'Đã duyệt');

const waitingLogs = (logs: FarmLog[]) => logs.filter((log) => log.status === 'Chờ duyệt');

function visibleLogs(s: Readonly<State>) {
  return waitingLogs(s.logs).filter(
    (log) =>
      (s.household === ALL || log.householdCode === s.household) &&
      (s.activity === ALL || log.activity === s.activity) &&
      (!s.flaggedOnly || log.flags.length > 0),
  );
}

function reviewPatch(s: Readonly<State>, ids: string[], status: LogStatus, note?: string): Partial<State> {
  return {
    logs: reviewLogs(s.logs, ids, status),
    approvedToday: s.approvedToday + (status === 'Đã duyệt' ? ids.length : 0),
    reviewNotes: note ? { ...s.reviewNotes, [ids[0]!]: note } : s.reviewNotes,
  };
}

const bulkLabel = (count: number) => `Duyệt đã chọn (${count})`;

const stopClick = (e: Event) => e.stopPropagation();

function fillText(target: HTMLElement, text: string) {
  (target as HTMLTextAreaElement).value = text;
}

function outOfJourney(ctx: Ctx, node: Child) {
  return h('div', { dataset: { hotspot: '' }, onClick: () => ctx.toast(OUT_OF_JOURNEY) }, node);
}

function switchTab(ctx: Ctx, id: string) {
  ctx.go(id);
}

function reviewHeader(ctx: Ctx, active: ReviewTab) {
  return [
    PageHeader({ title: 'Duyệt nhật ký', subtitle: 'Nhật ký canh tác do nông hộ gửi lên' }),
    Tabs({
      tabs: [
        { id: 'queue', label: `Chờ duyệt (${waitingLogs(ctx.state.logs).length})` },
        { id: 'supervision', label: 'Giám sát' },
        { id: 'journal', label: 'Sổ nhật ký' },
      ],
      active,
      onChange: (id) => switchTab(ctx, id),
    }),
  ];
}

function reviewShell(ctx: Ctx, ...content: Child[]) {
  return adminShell(ctx, { active: 'nhat-ky', user: ctx.state.user, routes: { 'nhat-ky': 'queue' } }, ...content);
}

function toggleSelected(id: string, checked: boolean) {
  if (checked) selectedIds.add(id);
  else selectedIds.delete(id);
}

function syncBulkButton(e: Event) {
  const main = (e.target as HTMLElement).closest('.wf-app__main');
  const button = main?.querySelector<HTMLButtonElement>('[data-bulk-approve] button');
  if (!button) return;
  button.disabled = selectedIds.size === 0;
  button.textContent = bulkLabel(selectedIds.size);
}

function approveSelected(ctx: Ctx) {
  const chosen = ctx.state.logs.filter((log) => selectedIds.has(log.id));
  if (chosen.some((log) => log.flags.length > 0)) {
    ctx.toast('Nhật ký có cảnh báo phải được xem từng cái', 'danger');
    return;
  }
  ctx.set(reviewPatch(ctx.state, [...selectedIds], 'Đã duyệt'));
  ctx.toast(`Đã duyệt ${chosen.length} nhật ký`, 'success');
}

function openLog(ctx: Ctx, log: FarmLog | undefined) {
  if (log) ctx.go('log-detail', { currentId: log.id });
}

function selectCell(log: FarmLog) {
  return h('span', { onClick: stopClick, onChange: syncBulkButton }, Checkbox('', { onChange: (checked) => toggleSelected(log.id, checked) }));
}

function queueFilters(ctx: Ctx) {
  const s = ctx.state;
  return HStack(
    { gap: 12, align: 'end', wrap: true },
    Select({ label: 'Vùng trồng', options: [ALL_OPTION, { value: GROWING_AREA.code, label: GROWING_AREA.code }], value: s.area, onChange: (area) => ctx.set({ area }) }),
    Select({ label: 'Hộ', options: [ALL_OPTION, ...HOUSEHOLD_OPTIONS], value: s.household, onChange: (household) => ctx.set({ household }) }),
    Select({ label: 'Hoạt động', options: [ALL_OPTION, ...ACTIVITY_FILTERS], value: s.activity, onChange: (activity) => ctx.set({ activity }) }),
    Checkbox('Chỉ nhật ký có cảnh báo', { checked: s.flaggedOnly, onChange: (flaggedOnly) => ctx.set({ flaggedOnly }) }),
  );
}

function queueStats(logs: FarmLog[], approvedToday: number) {
  const waiting = waitingLogs(logs);
  return Grid(
    3,
    {},
    Stat('Chờ duyệt', waiting.length),
    Stat('Có cảnh báo', waiting.filter((log) => log.flags.length > 0).length),
    Stat('Đã duyệt hôm nay', approvedToday),
  );
}

function queueTable(ctx: Ctx, rows: FarmLog[]) {
  return Table<FarmLog>({
    columns: [
      { key: 'select', label: '', width: '40px', render: selectCell },
      { key: 'date', label: 'Ngày', width: '100px' },
      { key: 'household', label: 'Hộ' },
      { key: 'garden', label: 'Vườn' },
      { key: 'activity', label: 'Hoạt động' },
      { key: 'input', label: 'Vật tư', render: (log) => log.input ?? '—' },
      { key: 'flags', label: 'Cảnh báo', render: (log) => (log.flags.length > 0 ? Badge(`${log.flags.length} cảnh báo`, 'danger') : '—') },
      { key: 'syncedAt', label: 'Đồng bộ lúc' },
    ],
    rows,
    onRowClick: (log) => openLog(ctx, log),
    empty: EmptyState({ title: 'Không còn nhật ký chờ duyệt', text: 'Tất cả nhật ký của vùng trồng đã được xử lý.', icon: 'check' }),
  });
}

function queueScreen(ctx: Ctx): Child {
  selectedIds.clear();
  return reviewShell(
    ctx,
    reviewHeader(ctx, 'queue'),
    queueFilters(ctx),
    queueStats(ctx.state.logs, ctx.state.approvedToday),
    HStack({ justify: 'end' }, h('div', { dataset: { bulkApprove: '' } }, Button(bulkLabel(0), { variant: 'primary', disabled: true, onClick: () => approveSelected(ctx) }))),
    queueTable(ctx, visibleLogs(ctx.state)),
  );
}

function noteModal(close: () => void, cfg: NoteModalConfig) {
  const textarea = Textarea({ name: 'text', rows: 3 });
  return Modal({
    title: cfg.title,
    onClose: close,
    body: Form(
      (values) => cfg.onSubmit(values.text ?? ''),
      cfg.quickReasons && ChipGroup({ options: cfg.quickReasons, onChange: (reason) => fillText(textarea, reason) }),
      Field(cfg.label, textarea, { error: cfg.error, required: true }),
      Text(cfg.description, { muted: true, size: 'sm' }),
      HStack({ justify: 'end' }, Button('Hủy', { onClick: close }), Button(cfg.submitLabel, { type: 'submit', variant: cfg.submitVariant })),
    ),
  });
}

function approveAndAdvance(ctx: Ctx, log: FarmLog, note?: string) {
  const waiting = waitingLogs(ctx.state.logs);
  const index = waiting.findIndex((l) => l.id === log.id);
  const remaining = waiting.filter((l) => l.id !== log.id);
  const next = remaining[index] ?? remaining[0];
  ctx.go(next ? 'log-detail' : 'queue', { ...reviewPatch(ctx.state, [log.id], 'Đã duyệt', note), currentId: next?.id });
  ctx.toast('Đã duyệt nhật ký', 'success');
}

function submitApprovalNote(ctx: Ctx, log: FarmLog, note: string) {
  if (note.trim()) approveAndAdvance(ctx, log, note.trim());
  else openApprovalModal(ctx, log, NOTE_REQUIRED);
}

function openApprovalModal(ctx: Ctx, log: FarmLog, error?: string) {
  ctx.openModal((close) =>
    noteModal(close, {
      title: 'Duyệt nhật ký có cảnh báo?',
      description: 'Cảnh báo vẫn được giữ trong lịch sử nhật ký.',
      label: 'Ghi chú duyệt',
      error,
      submitLabel: 'Duyệt',
      submitVariant: 'primary',
      onSubmit: (note) => submitApprovalNote(ctx, log, note),
    }),
  );
}

function submitRejection(ctx: Ctx, log: FarmLog, reason: string) {
  if (!reason.trim()) {
    openRejectModal(ctx, log, REASON_REQUIRED);
    return;
  }
  ctx.go('queue', { ...reviewPatch(ctx.state, [log.id], 'Bị trả lại', reason.trim()), currentId: undefined });
  ctx.toast(`Đã trả lại, đã gửi thông báo cho ${log.household}`, 'success');
}

function openRejectModal(ctx: Ctx, log: FarmLog, error?: string) {
  ctx.openModal((close) =>
    noteModal(close, {
      title: 'Trả lại nhật ký',
      description: 'Nông hộ sẽ nhận thông báo qua Zalo và Farm app.',
      label: 'Lý do',
      error,
      quickReasons: QUICK_REASONS,
      submitLabel: 'Trả lại',
      submitVariant: 'danger',
      onSubmit: (reason) => submitRejection(ctx, log, reason),
    }),
  );
}

function approveCurrent(ctx: Ctx, log: FarmLog) {
  if (log.flags.length > 0) openApprovalModal(ctx, log);
  else approveAndAdvance(ctx, log);
}

function detailActions(ctx: Ctx, waiting: FarmLog[], index: number, log: FarmLog) {
  return [
    Button('', { variant: 'ghost', icon: 'chevron-left', disabled: index === 0, onClick: () => openLog(ctx, waiting[index - 1]) }),
    Text(`${index + 1} / ${waiting.length}`, { muted: true }),
    Button('', { variant: 'ghost', icon: 'chevron-right', disabled: index >= waiting.length - 1, onClick: () => openLog(ctx, waiting[index + 1]) }),
    Button('Trả lại', { onClick: () => openRejectModal(ctx, log) }),
    Button('Duyệt', { variant: 'primary', onClick: () => approveCurrent(ctx, log) }),
  ];
}

function phiCell(log: FarmLog) {
  if (log.phi === undefined) return '—';
  return log.phi === '' ? Badge('Chưa có', 'danger') : log.phi;
}

function inputCard(log: FarmLog) {
  if (!log.input) return Card({ title: 'Biện pháp xử lý' }, Text('Không dùng thuốc BVTV hoặc phân bón.', { muted: true }));
  return Card(
    { title: 'Biện pháp xử lý', padding: 0 },
    Table<FarmLog>({
      columns: [
        { key: 'input', label: 'Thuốc BVTV/phân bón', render: (l) => (l.inApprovedList === false ? Badge(l.input, 'danger') : l.input) },
        { key: 'activeIngredient', label: 'Hoạt chất', render: (l) => l.activeIngredient ?? '—' },
        { key: 'dose', label: 'Khối lượng sử dụng', render: (l) => l.dose ?? '—' },
        { key: 'amount', label: 'Lượng dùng', render: (l) => l.amount ?? '—' },
        { key: 'phi', label: 'Thời gian cách ly', render: phiCell },
        { key: 'inApprovedList', label: 'Trong danh mục', render: (l) => (l.inApprovedList === false ? Badge('Không', 'danger') : Badge('Có', 'success')) },
      ],
      rows: [log],
    }),
  );
}

function activityCard(log: FarmLog) {
  return Card(
    { title: 'Hoạt động' },
    KeyValue([
      ['Mùa vụ', SEASON.name],
      ['Giai đoạn sinh trưởng', log.stage],
      ['Nội dung thực hiện', log.activity],
      ['Ngày', log.date],
      ['Tên SVGH phát hiện/xử lý', log.pests ?? '—'],
      ['Ghi chú', log.note ?? '—'],
    ]),
  );
}

function photosCard(ctx: Ctx, log: FarmLog) {
  return Card(
    { title: `Ảnh (${log.photos.length})` },
    Grid(3, {}, log.photos.map((name) => outOfJourney(ctx, Placeholder(name, { icon: 'image', height: 110 })))),
  );
}

function locationCard(ctx: Ctx) {
  return Card(
    { title: 'Vị trí' },
    VStack({}, outOfJourney(ctx, Placeholder('Bản đồ', { icon: 'map', height: 200 })), KeyValue([['Tọa độ GPS', GPS], ['Trong ranh giới vườn', 'Có']])),
  );
}

function historyCard(state: Readonly<State>, log: FarmLog) {
  const items = [{ title: `Tạo trên Farm app · ${CREATED_AT[log.id] ?? log.date}` }, { title: `Đồng bộ · ${log.syncedAt}` }];
  return Card({ title: 'Lịch sử' }, List(state.reviewNotes[log.id] ? [...items, { title: `Ghi chú duyệt · ${state.reviewNotes[log.id]}` }] : items));
}

function logDetailScreen(ctx: Ctx): Child {
  const waiting = waitingLogs(ctx.state.logs);
  const index = Math.max(0, waiting.findIndex((l) => l.id === ctx.state.currentId));
  const log = waiting[index];
  if (!log) return queueScreen(ctx);
  return reviewShell(
    ctx,
    PageHeader({
      title: `${log.activity} · ${log.garden}`,
      subtitle: `${log.household} · ${log.householdCode} · ${log.date}`,
      breadcrumb: [{ label: 'Duyệt nhật ký', onClick: () => ctx.go('queue') }, { label: log.id }],
      actions: detailActions(ctx, waiting, index, log),
    }),
    log.flags.map((flag) => Alert(flag, { tone: 'danger' })),
    Grid(
      '2fr 1fr',
      {},
      VStack({}, activityCard(log), inputCard(log), photosCard(ctx, log)),
      VStack({}, locationCard(ctx), historyCard(ctx.state, log)),
    ),
  );
}

function remindHousehold(ctx: Ctx, code: string, e: Event) {
  e.stopPropagation();
  ctx.toast(`Đã gửi nhắc nhở qua Zalo tới ${householdHead(code)}`, 'success');
}

function statusCell(ctx: Ctx, row: SupervisionRow) {
  return HStack(
    { gap: 8 },
    Badge(row.status, row.tone),
    row.silentDays !== undefined && Button('Nhắc ghi nhật ký', { variant: 'ghost', size: 'sm', onClick: (e) => remindHousehold(ctx, row.code, e) }),
  );
}

function supervisionTable(ctx: Ctx) {
  return Table<SupervisionRow>({
    columns: [
      { key: 'code', label: 'Hộ', render: (row) => householdHead(row.code) },
      { key: 'logs', label: 'Nhật ký 30 ngày', align: 'right' },
      { key: 'last', label: 'Nhật ký gần nhất' },
      { key: 'rejected', label: 'Bị trả lại', align: 'right' },
      { key: 'flags', label: 'Cảnh báo', align: 'right' },
      { key: 'status', label: 'Trạng thái', render: (row) => statusCell(ctx, row) },
    ],
    rows: SUPERVISION,
    onRowClick: () => ctx.toast(OUT_OF_JOURNEY),
  });
}

function supervisionScreen(ctx: Ctx): Child {
  return reviewShell(
    ctx,
    reviewHeader(ctx, 'supervision'),
    HStack(
      { gap: 12, align: 'end' },
      Select({ label: 'Vùng trồng', options: [GROWING_AREA.code], value: GROWING_AREA.code }),
      Select({ label: 'Khoảng thời gian', options: ['30 ngày'], value: '30 ngày' }),
    ),
    Alert('1 hộ không ghi nhật ký trong 14 ngày qua.', { tone: 'warning' }),
    supervisionTable(ctx),
    Card({ title: 'Hoạt động ghi nhật ký' }, Placeholder('Số nhật ký theo tuần, 5 hộ', { icon: 'chart', height: 160 })),
  );
}

const dash = (value: string) => value || '—';

const hectares = (value: number) => `${value.toFixed(1).replace('.', ',')} ha`;

function journalRows(code: string) {
  return code === JOURNAL_OWNER ? PHONG_JOURNAL : [];
}

function exportJournal(ctx: Ctx, head: string, format: 'DOCX' | 'PDF') {
  ctx.toast(`Đã xuất Sổ nhật ký canh tác – ${head} (${format})`, 'success');
}

function journalHeader(code: string) {
  const head = householdHead(code);
  return Card(
    { title: 'Sổ nhật ký canh tác sầu riêng' },
    KeyValue([
      ['Năm canh tác', `${SEASON.start.slice(-4)}–${SEASON.cropYear} (${SEASON.name})`],
      ['Tên hộ sản xuất', head],
      ['Địa chỉ', GROWING_AREA.addressVi],
      ['Mã số vùng trồng', GROWING_AREA.code],
      ['Diện tích canh tác', hectares(sumArea(PLOTS.filter((plot) => plot.householdCode === code)))],
    ]),
  );
}

function journalTable(rows: JournalEntry[]) {
  return Table<JournalEntry>({
    columns: JOURNAL_COLUMNS.map(([key, label]) => ({ key, label, render: (entry) => dash(entry[key]) })),
    rows,
    empty: EmptyState({ title: NO_JOURNAL_TEXT, icon: 'file' }),
  });
}

function journalScreen(ctx: Ctx): Child {
  const code = ctx.state.journalHousehold;
  const rows = journalRows(code);
  const head = householdHead(code);
  return reviewShell(
    ctx,
    reviewHeader(ctx, 'journal'),
    Select({ label: 'Hộ', options: HOUSEHOLD_OPTIONS, value: code, onChange: (journalHousehold) => ctx.set({ journalHousehold }) }),
    journalHeader(code),
    journalTable(rows),
    Text('Chỉ gồm nhật ký đã duyệt.', { muted: true, size: 'sm' }),
    HStack(
      { justify: 'end' },
      Button('Xuất DOCX', { disabled: rows.length === 0, onClick: () => exportJournal(ctx, head, 'DOCX') }),
      Button('Xuất PDF', { variant: 'primary', disabled: rows.length === 0, onClick: () => exportJournal(ctx, head, 'PDF') }),
    ),
  );
}

const journey: Journey<State> = {
  id: 'TO-03',
  name: 'Review and supervise farming logs',
  persona: 'Technical officer: Lê Văn Hùng, agronomist of HTX Sầu riêng Mỹ Phú',
  goal: 'Every synced farming log of the growing area is approved or sent back with a reason.',
  device: 'desktop',
  initialState: {
    user: 'Lê Văn Hùng',
    logs: REVIEW_QUEUE,
    area: ALL,
    household: ALL,
    journalHousehold: JOURNAL_OWNER,
    activity: ALL,
    flaggedOnly: false,
    approvedToday: 0,
    reviewNotes: {},
  },

  steps: [
    {
      screen: 'queue',
      label: 'Open the queue',
      note: 'Opens Duyệt nhật ký, filters by growing area 82-PUC-SR0001-00714 → lists 4 logs waiting, 1 flagged.\nTick "Chỉ nhật ký có cảnh báo" to list only Võ Văn Tâm\'s log (A1).\nTick Tâm\'s log with another and click "Duyệt đã chọn" → danger toast, nothing approved (A2).',
    },
    {
      screen: 'log-detail',
      label: 'Check a log',
      note: 'Opens Nguyễn Thái Phong\'s spraying log; checks activity, photos, GPS, input and dose → shows the log, no flags.\nPhotos and map answer with a toast.',
      state: { currentId: LOG_PHONG },
    },
    {
      screen: 'log-detail',
      label: 'Approve',
      note: 'Clicks Duyệt → log approved, opens the next log in the queue (Võ Văn Tâm\'s, flagged).',
      state: { currentId: LOG_PHONG },
    },
    {
      screen: 'log-detail',
      label: 'Check a flagged log',
      note: 'Reads the highlighted flags: pesticide not on the approved list, no pre-harvest interval → flags shown in red.\nDuyệt on this log asks for a required approval note (A3).',
      state: { logs: LOGS_AFTER_APPROVE, currentId: LOG_TAM, approvedToday: 1 },
    },
    {
      screen: 'log-detail',
      label: 'Reject with a reason',
      note: `Clicks Trả lại, enters the reason, confirms → log rejected, the farmer is notified by Zalo and in the app, back to the queue.\nAn empty reason shows an inline error (A4).\nSuggested reason: ${REJECTION_REASON}`,
      state: { logs: LOGS_AFTER_APPROVE, currentId: LOG_TAM, approvedToday: 1 },
    },
    {
      screen: 'queue',
      label: 'Approve the rest',
      note: 'Ticks the 2 remaining logs, clicks Duyệt đã chọn → both approved, the queue shows its empty state.',
      state: { logs: LOGS_AFTER_REJECT, currentId: undefined, approvedToday: 1, reviewNotes: { [LOG_TAM]: REJECTION_REASON } },
    },
    {
      screen: 'supervision',
      label: 'Supervise households',
      note: 'Opens tab Giám sát → lists households with their last log and flags; Huỳnh Thị Bé is highlighted with no log for 21 days.\n"Nhắc ghi nhật ký" sends a Zalo reminder.',
      state: { logs: LOGS_AFTER_BULK, approvedToday: 3 },
    },
    {
      screen: 'journal',
      label: 'Open a household\'s journal',
      note: 'Opens tab Sổ nhật ký, Nguyễn Thái Phong selected → header (Năm canh tác, Tên hộ sản xuất, Địa chỉ, Mã số vùng trồng, Diện tích canh tác) and his approved entries in the journal columns.\nXuất DOCX or Xuất PDF → toast "Đã xuất Sổ nhật ký canh tác – Nguyễn Thái Phong" (A5).\nPicking another household → empty state "Chưa có nhật ký đã duyệt trong niên vụ." with the export buttons disabled.',
      state: { logs: LOGS_AFTER_BULK, approvedToday: 3, journalHousehold: JOURNAL_OWNER },
    },
  ],

  screens: {
    queue: queueScreen,
    'log-detail': logDetailScreen,
    supervision: supervisionScreen,
    journal: journalScreen,
  },
};

const meta: Meta<{ step: number }> = {
  title: 'JOURNEYS/Crop Season and Farming Log/TO-03 Review and supervise farming logs',
  args: { step: 1 },
  argTypes: { step: { control: { type: 'range', min: 1, max: journey.steps.length, step: 1 } } },
};
export default meta;

export const Prototype: StoryObj<{ step: number }> = {
  name: 'TO-03 Review and supervise farming logs',
  render: (args) => createPrototype(journey, { step: args.step }),
};
