import type { Meta, StoryObj } from '@storybook/html-vite';
import {
  createPrototype,
  type Journey,
  type ScreenContext,
  type Child,
  type Column,
  Alert,
  Badge,
  Button,
  Card,
  Checkbox,
  Field,
  Form,
  Grid,
  HStack,
  Input,
  KeyValue,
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
  h,
} from '../src';
import { adminShell, OUT_OF_JOURNEY } from '../src/apps/admin';
import { PEOPLE } from '../src/data/cooperative';
import { GROWING_AREA, PENDING_AREA } from '../src/data/cultivation';
import { formatNumber } from '../src/data/format';
import { HOUSEHOLDS, householdHead } from '../src/data/households';
import {
  FRUIT_FLY_THRESHOLD,
  INVESTIGATORS,
  MEALYBUG_DENSITIES,
  MONITORED_PESTS,
  NEW_TRAP,
  NEXT_ROUND_DATE,
  ROUND_HISTORY,
  SURVEY_INTERVAL,
  SURVEY_POINTS,
  TRAINING_TOPICS,
  TRAPS,
  TRAP_TYPES,
  trapName,
  type SurveyPoint,
  type SurveyRound,
  type Trap,
  type TrapType,
} from '../src/data/pests';

type Ctx = ScreenContext<State>;
type Values = Record<string, string>;
type TabId = 'traps' | 'rounds' | 'training';

interface FlyResult extends Record<string, unknown> {
  trap: string;
  householdCode: string;
  flies: number;
  other: string;
  note: string;
}

interface PointResult extends Record<string, unknown> {
  id: string;
  householdCode: string;
  gps: string;
  bugs: number;
  density: string;
}

interface Finding {
  pest: string;
  location: string;
  treatment: string;
  notified: string[];
  channel: string;
}

interface Round extends SurveyRound {
  flyResults?: FlyResult[];
  pointResults?: PointResult[];
  record?: Finding;
}

interface Exceedance {
  pest: string;
  location: string;
  householdCode: string;
  message: string;
}

interface Training extends Record<string, unknown> {
  date: string;
  topics: string;
  trainer: string;
  attendees: number;
  photos: number;
}

interface TrapDraft {
  householdCode: string;
  type: TrapType;
  location: string;
  gps: string;
  placedOn: string;
}

interface FindingDraft {
  treatment: string;
  notify: string[];
  channel: string;
}

interface FindingErrors {
  treatment?: string;
  households?: string;
}

interface TrainingDraft {
  date: string;
  trainer: string;
  topics: string[];
  attendees: string[];
  other: string;
  photos: string[];
}

interface State {
  traps: Trap[];
  points: SurveyPoint[];
  rounds: Round[];
  trainings: Training[];
  tab: TabId;
  currentRound: string;
  trapDraft: TrapDraft;
  gpsError: boolean;
  roundValues: Values;
  missing: string[];
  findingDraft?: FindingDraft;
  findingErrors: FindingErrors;
  trainingDraft: TrainingDraft;
  trainingErrors: string[];
}

const AREA_HOUSEHOLDS = HOUSEHOLDS.filter((hh) => TRAPS.some((trap) => trap.householdCode === hh.code));
const OFFICER = PEOPLE.officer.name;
const AREA_OPTION = `${GROWING_AREA.code} – ${GROWING_AREA.nameVi}`;
const OTHER_AREA_OPTION = PENDING_AREA.nameVi;
const TAB_LABELS: Record<TabId, string> = { traps: 'Bẫy & điểm điều tra', rounds: 'Đợt điều tra', training: 'Đào tạo' };
const TRAP_DEFAULT_FLIES: Record<string, number> = { 'Trần Văn Lợi - 02 - BD': 7, 'Võ Văn Tâm - 01 - BD': 1 };
const DENSE_DENSITIES = ['Trung bình', 'Nặng'];
const NO_PEST = 'Không';
const FLY_PEST = 'Ruồi đục quả';
const BUG_PEST = 'Rệp sáp';
const CHANNELS = ['Zalo', 'SMS'];
const EXPORT_MESSAGE = 'Đã xuất Sổ ghi chép sinh vật gây hại 2026 (DOCX)';
const TREATMENT_SAMPLE = 'Thay mồi và tăng thêm 1 bẫy dẫn dụ quanh vườn; thu gom trái rụng, tiêu hủy; kiểm tra lại sau 7 ngày.';
const GPS_ERROR = 'Nhập tọa độ GPS của bẫy.';
const TREATMENT_ERROR = 'Nhập biện pháp xử lý.';
const HOUSEHOLD_ERROR = 'Chọn ít nhất 1 hộ để thông báo.';
const RESULT_ERROR = 'Nhập kết quả.';
const TOPIC_ERROR = 'Chọn ít nhất 1 chủ đề.';
const PHOTO_ERROR = 'Thêm ít nhất 1 ảnh buổi đào tạo cho hồ sơ vùng trồng.';
const TRAINING_DATE = '22/12/2026';
const TRAINING_OTHER = 'Cán bộ kỹ thuật HTX: 2';
const TRAINING_ATTENDEES = AREA_HOUSEHOLDS.filter((hh) => hh.code !== 'HO-004').map((hh) => hh.code);
const PAST_TRAINING: Training = { date: '15/08/2026', topics: 'Nhận diện sâu bệnh chính; IPM', trainer: OFFICER, attendees: 12, photos: 2 };
const ROUND_HINT = 'Thay mồi trong bẫy sau mỗi lần ghi kết quả.';

function ratio(count: number) {
  return `${count}/${count}`;
}

function twoDigits(value: number) {
  return String(value).padStart(2, '0');
}

function inputName(prefix: string, index: number) {
  return `${prefix}-${index}`;
}

function sumOf<T>(items: T[], pick: (item: T) => number) {
  return items.reduce((total, item) => total + pick(item), 0);
}

function formValues(form: HTMLFormElement | null): Values {
  return form ? Object.fromEntries([...new FormData(form).entries()].map(([key, value]) => [key, String(value)])) : {};
}

function eventFormValues(event: Event) {
  return formValues((event.currentTarget as HTMLElement).closest('form'));
}

function notInJourney(ctx: Ctx) {
  ctx.toast(OUT_OF_JOURNEY);
}

function pestShell(ctx: Ctx, ...content: Child[]) {
  return adminShell(ctx, { active: 'sau-benh', user: OFFICER, routes: { 'sau-benh': 'monitoring' } }, ...content);
}

function nextTrapNumber(traps: Trap[], householdCode: string) {
  return traps.filter((trap) => trap.householdCode === householdCode).length + 1;
}

function draftTrapName(traps: Trap[], draft: TrapDraft) {
  return trapName(householdHead(draft.householdCode), nextTrapNumber(traps, draft.householdCode), draft.type);
}

function newTrapDraft(): TrapDraft {
  return { householdCode: NEW_TRAP.householdCode, type: NEW_TRAP.type, location: TRAPS[0]!.location, gps: NEW_TRAP.gps, placedOn: NEW_TRAP.placedOn };
}

function trapDraftFromValues(values: Values): TrapDraft {
  return {
    householdCode: values.household ?? '',
    type: (values.type ?? '') as TrapType,
    location: values.location ?? '',
    gps: values.gps ?? '',
    placedOn: values.placedOn ?? '',
  };
}

function withTrap(traps: Trap[], points: SurveyPoint[], draft: TrapDraft): Pick<State, 'traps' | 'points'> {
  const trap: Trap = { name: draftTrapName(traps, draft), householdCode: draft.householdCode, type: draft.type, location: draft.location, gps: draft.gps.trim(), placedOn: draft.placedOn };
  const point: SurveyPoint = { id: `DT-${twoDigits(points.length + 1)}`, householdCode: draft.householdCode, gps: trap.gps };
  return { traps: [...traps, trap], points: [...points, point] };
}

function defaultRoundValues(traps: Trap[], points: SurveyPoint[]): Values {
  const values: Values = { date: NEXT_ROUND_DATE, investigator: OFFICER };
  traps.forEach((trap, index) => {
    values[inputName('fly', index)] = String(TRAP_DEFAULT_FLIES[trap.name] ?? 0);
    values[inputName('other', index)] = NO_PEST;
    values[inputName('note', index)] = '';
  });
  points.forEach((_, index) => {
    values[inputName('bug', index)] = '0';
    values[inputName('density', index)] = MEALYBUG_DENSITIES[0]!;
  });
  return values;
}

function emptyCountNames(traps: Trap[], points: SurveyPoint[], values: Values) {
  const names = [...traps.map((_, index) => inputName('fly', index)), ...points.map((_, index) => inputName('bug', index))];
  return names.filter((name) => (values[name] ?? '').trim() === '');
}

function missingMessage(missing: string[]) {
  const trapCount = missing.filter((name) => name.startsWith('fly-')).length;
  const pointCount = missing.length - trapCount;
  const parts = [trapCount > 0 && `${trapCount} bẫy`, pointCount > 0 && `${pointCount} điểm`].filter(Boolean);
  return `Còn ${parts.join(' và ')} chưa nhập kết quả.`;
}

function buildRound(traps: Trap[], points: SurveyPoint[], values: Values): Round {
  const flyResults: FlyResult[] = traps.map((trap, index) => ({
    trap: trap.name,
    householdCode: trap.householdCode,
    flies: Number(values[inputName('fly', index)]),
    other: (values[inputName('other', index)] ?? '').trim() || NO_PEST,
    note: values[inputName('note', index)] ?? '',
  }));
  const pointResults: PointResult[] = points.map((point, index) => ({
    id: point.id,
    householdCode: point.householdCode,
    gps: point.gps,
    bugs: Number(values[inputName('bug', index)]),
    density: values[inputName('density', index)] ?? MEALYBUG_DENSITIES[0]!,
  }));
  return {
    date: (values.date ?? '').trim() || NEXT_ROUND_DATE,
    investigator: values.investigator ?? OFFICER,
    fruitFlies: sumOf(flyResults, (r) => r.flies),
    mealybugs: sumOf(pointResults, (r) => r.bugs),
    trapsDone: traps.length,
    pointsDone: points.length,
    flyResults,
    pointResults,
  };
}

function isOverThreshold(result: FlyResult) {
  return result.flies >= FRUIT_FLY_THRESHOLD;
}

function isDense(result: PointResult) {
  return DENSE_DENSITIES.includes(result.density);
}

function flyExceedance(result: FlyResult): Exceedance {
  return {
    pest: FLY_PEST,
    location: result.trap,
    householdCode: result.householdCode,
    message: `${result.trap} bắt được ${result.flies} ruồi đục quả (ngưỡng ${FRUIT_FLY_THRESHOLD} con/bẫy/đợt)`,
  };
}

function bugExceedance(result: PointResult): Exceedance {
  return { pest: BUG_PEST, location: result.id, householdCode: result.householdCode, message: `điểm ${result.id} có mật độ rệp sáp ${result.density}` };
}

function exceedancesOf(round: Round): Exceedance[] {
  return [...(round.flyResults ?? []).filter(isOverThreshold).map(flyExceedance), ...(round.pointResults ?? []).filter(isDense).map(bugExceedance)];
}

function newFindingDraft(exceedance: Exceedance): FindingDraft {
  return { treatment: TREATMENT_SAMPLE, notify: [...new Set([exceedance.householdCode, NEW_TRAP.householdCode])], channel: CHANNELS[0]! };
}

function buildFinding(exceedance: Exceedance, draft: FindingDraft): Finding {
  return { pest: exceedance.pest, location: exceedance.location, treatment: draft.treatment, notified: draft.notify.map(householdHead), channel: draft.channel };
}

function findingDraftFromValues(values: Values): FindingDraft {
  return {
    treatment: (values.treatment ?? '').trim(),
    notify: AREA_HOUSEHOLDS.filter((hh) => values[`notify-${hh.code}`]).map((hh) => hh.code),
    channel: values.channel ?? CHANNELS[0]!,
  };
}

function validateFinding(draft: FindingDraft): FindingErrors {
  return {
    treatment: draft.treatment === '' ? TREATMENT_ERROR : undefined,
    households: draft.notify.length === 0 ? HOUSEHOLD_ERROR : undefined,
  };
}

function hasErrors(errors: FindingErrors) {
  return Object.values(errors).some(Boolean);
}

function newTrainingDraft(): TrainingDraft {
  return { date: TRAINING_DATE, trainer: OFFICER, topics: TRAINING_TOPICS.slice(0, 3), attendees: TRAINING_ATTENDEES, other: TRAINING_OTHER, photos: [] };
}

function photoName(index: number) {
  return `dao-tao-${twoDigits(index)}.jpg`;
}

function trainingDraftFromValues(values: Values, photos: string[]): TrainingDraft {
  return {
    date: values.date ?? '',
    trainer: values.trainer ?? '',
    topics: TRAINING_TOPICS.filter((_, index) => values[inputName('topic', index)]),
    attendees: AREA_HOUSEHOLDS.filter((hh) => values[`attendee-${hh.code}`]).map((hh) => hh.code),
    other: values.other ?? '',
    photos,
  };
}

function staffCount(other: string) {
  return Number(/(\d+)\s*$/.exec(other)?.[1] ?? 0);
}

function validateTraining(draft: TrainingDraft) {
  return [draft.topics.length === 0 && TOPIC_ERROR, draft.photos.length === 0 && PHOTO_ERROR].filter((error): error is string => typeof error === 'string');
}

function buildTraining(draft: TrainingDraft): Training {
  return {
    date: draft.date,
    topics: draft.topics.join('; '),
    trainer: draft.trainer,
    attendees: draft.attendees.length + staffCount(draft.other),
    photos: draft.photos.length,
  };
}

function replaceRound(rounds: Round[], updated: Round) {
  return rounds.map((round) => (round.date === updated.date ? updated : round));
}

function currentRoundOf(ctx: Ctx) {
  return ctx.state.rounds.find((round) => round.date === ctx.state.currentRound)!;
}

function roundSaved(rounds: Round[]) {
  return rounds.some((round) => round.date === NEXT_ROUND_DATE);
}

function openTrapForm(ctx: Ctx) {
  ctx.go('trap-new', { trapDraft: newTrapDraft(), gpsError: false });
}

function openRoundForm(ctx: Ctx) {
  ctx.go('round-new', { roundValues: {}, missing: [] });
}

function openTrainingForm(ctx: Ctx) {
  ctx.go('training-new', { trainingDraft: newTrainingDraft(), trainingErrors: [] });
}

function openMonitoring(ctx: Ctx, tab: TabId) {
  ctx.go('monitoring', { tab });
}

function openRound(ctx: Ctx, round: Round) {
  ctx.go('round-detail', { currentRound: round.date, findingDraft: undefined, findingErrors: {} });
}

function exportRecordBook(ctx: Ctx) {
  ctx.toast(EXPORT_MESSAGE, 'success');
}

function keepArea(ctx: Ctx) {
  ctx.toast(OUT_OF_JOURNEY);
  ctx.set({});
}

function saveTrap(ctx: Ctx, values: Values) {
  const draft = trapDraftFromValues(values);
  if (draft.gps.trim() === '') {
    ctx.set({ trapDraft: draft, gpsError: true });
    return;
  }
  const name = draftTrapName(ctx.state.traps, draft);
  ctx.go('monitoring', { ...withTrap(ctx.state.traps, ctx.state.points, draft), tab: 'traps', trapDraft: newTrapDraft(), gpsError: false });
  ctx.toast(`Đã thêm bẫy ${name}`, 'success');
}

function changeTrapSelect(ctx: Ctx, event: Event) {
  if (!(event.target instanceof HTMLSelectElement)) return;
  ctx.set({ trapDraft: trapDraftFromValues(formValues(event.target.closest('form'))) });
}

function saveRound(ctx: Ctx, values: Values) {
  const { traps, points } = ctx.state;
  const missing = emptyCountNames(traps, points, values);
  if (missing.length > 0) {
    ctx.set({ roundValues: values, missing });
    return;
  }
  const round = buildRound(traps, points, values);
  ctx.go('round-detail', { rounds: [...ctx.state.rounds.filter((r) => r.date !== round.date), round], currentRound: round.date, roundValues: {}, missing: [], findingDraft: undefined, findingErrors: {} });
  ctx.toast(`Đã lưu đợt điều tra ${round.date}`, 'success');
}

function openFindingModal(ctx: Ctx) {
  ctx.openModal((closeModal) => findingModal(ctx, closeModal));
}

function startFinding(ctx: Ctx) {
  ctx.set({ findingDraft: undefined, findingErrors: {} });
  openFindingModal(ctx);
}

function saveFinding(ctx: Ctx, close: () => void, values: Values) {
  const draft = findingDraftFromValues(values);
  const findingErrors = validateFinding(draft);
  if (hasErrors(findingErrors)) {
    ctx.set({ findingDraft: draft, findingErrors });
    openFindingModal(ctx);
    return;
  }
  const round = currentRoundOf(ctx);
  const [exceedance] = exceedancesOf(round);
  const record = buildFinding(exceedance!, draft);
  ctx.set({ rounds: replaceRound(ctx.state.rounds, { ...round, record }), findingDraft: undefined, findingErrors: {} });
  close();
  ctx.toast(`Đã thông báo ${record.notified.length} hộ qua ${record.channel}`, 'success');
}

function addPhoto(ctx: Ctx, event: MouseEvent) {
  const photos = [...ctx.state.trainingDraft.photos, photoName(ctx.state.trainingDraft.photos.length + 1)];
  ctx.set({ trainingDraft: trainingDraftFromValues(eventFormValues(event), photos) });
}

function saveTraining(ctx: Ctx, values: Values) {
  const draft = trainingDraftFromValues(values, ctx.state.trainingDraft.photos);
  const trainingErrors = validateTraining(draft);
  if (trainingErrors.length > 0) {
    ctx.set({ trainingDraft: draft, trainingErrors });
    return;
  }
  ctx.go('monitoring', { trainings: [...ctx.state.trainings, buildTraining(draft)], tab: 'training', trainingDraft: newTrainingDraft(), trainingErrors: [] });
  ctx.toast(`Đã lưu buổi đào tạo ${draft.date}`, 'success');
}

function breadcrumbHome(ctx: Ctx, tab: TabId) {
  return { label: 'Giám sát sâu bệnh', onClick: () => openMonitoring(ctx, tab) };
}

function formActions(...buttons: Child[]) {
  return HStack({ justify: 'end' }, ...buttons);
}

function dueAlert(rounds: Round[]) {
  if (roundSaved(rounds)) return null;
  return Alert(`Đến hạn đợt điều tra ngày ${NEXT_ROUND_DATE} (${SURVEY_INTERVAL}). Đợt gần nhất: ${rounds[rounds.length - 1]!.date}.`, { tone: 'warning' });
}

function pestCards() {
  return Grid(
    2,
    {},
    ...MONITORED_PESTS.map((pest) =>
      Card({ title: pest.name }, KeyValue([['Loài', pest.scientific], ['Phương pháp', pest.method], ['Yêu cầu', pest.requirement]])),
    ),
  );
}

function trapColumns(traps: Trap[]): Column<Trap>[] {
  return [
    { key: 'no', label: 'TT', width: '50px', render: (t) => traps.indexOf(t) + 1 },
    { key: 'name', label: 'Tên bẫy' },
    { key: 'household', label: 'Hộ', render: (t) => householdHead(t.householdCode) },
    { key: 'type', label: 'Loại bẫy' },
    { key: 'location', label: 'Vị trí' },
    { key: 'gps', label: 'Tọa độ GPS' },
    { key: 'placedOn', label: 'Ngày đặt' },
  ];
}

function trapsTab(ctx: Ctx) {
  const { traps } = ctx.state;
  return VStack(
    {},
    HStack({ justify: 'end' }, Button('Thêm bẫy', { variant: 'primary', icon: 'plus', onClick: () => openTrapForm(ctx) })),
    Table<Trap>({ columns: trapColumns(traps), rows: traps, onRowClick: () => notInJourney(ctx) }),
  );
}

function findingSummary(round: Round) {
  if (round.record) return `${round.record.pest}: ${round.record.location}`;
  return exceedancesOf(round).length > 0 ? Badge('Chờ xử lý', 'warning') : '—';
}

const ROUND_COLUMNS: Column<Round>[] = [
  { key: 'date', label: 'Ngày điều tra' },
  { key: 'investigator', label: 'Người điều tra' },
  { key: 'fruitFlies', label: 'Ruồi đục quả (tổng)', align: 'right' },
  { key: 'mealybugs', label: 'Rệp sáp (tổng)', align: 'right' },
  { key: 'done', label: 'Kết quả', render: (r) => Badge(`Đủ ${ratio(r.trapsDone)}`, 'success') },
  { key: 'finding', label: 'Phát hiện', render: findingSummary },
];

function roundsTab(ctx: Ctx) {
  return Table<Round>({ columns: ROUND_COLUMNS, rows: ctx.state.rounds, onRowClick: (round) => openRound(ctx, round) });
}

function photoThumbnails(count: number) {
  return HStack({ gap: 4 }, ...Array.from({ length: count }, () => Placeholder('', { width: 36, height: 28 })), Text(`${count} ảnh`, { size: 'sm', muted: true }));
}

const TRAINING_COLUMNS: Column<Training>[] = [
  { key: 'date', label: 'Ngày' },
  { key: 'topics', label: 'Chủ đề' },
  { key: 'trainer', label: 'Giảng viên' },
  { key: 'attendees', label: 'Số người tham dự', align: 'right' },
  { key: 'photos', label: 'Ảnh', render: (t) => photoThumbnails(t.photos) },
];

function trainingTab(ctx: Ctx) {
  return VStack(
    {},
    HStack({ justify: 'end' }, Button('Thêm buổi đào tạo', { variant: 'primary', icon: 'plus', onClick: () => openTrainingForm(ctx) })),
    Table<Training>({ columns: TRAINING_COLUMNS, rows: ctx.state.trainings, onRowClick: () => notInJourney(ctx) }),
  );
}

function monitoringTabContent(ctx: Ctx) {
  if (ctx.state.tab === 'rounds') return roundsTab(ctx);
  if (ctx.state.tab === 'training') return trainingTab(ctx);
  return trapsTab(ctx);
}

function monitoringTabs(ctx: Ctx) {
  const { traps, rounds, trainings } = ctx.state;
  const counts: Record<TabId, number> = { traps: traps.length, rounds: rounds.length, training: trainings.length };
  return Tabs({
    tabs: (Object.keys(TAB_LABELS) as TabId[]).map((id) => ({ id, label: `${TAB_LABELS[id]} (${counts[id]})` })),
    active: ctx.state.tab,
    onChange: (id) => ctx.set({ tab: id as TabId }),
  });
}

function monitoringStats(state: State) {
  return Grid(
    4,
    {},
    Stat('Bẫy ruồi đục quả', state.traps.length),
    Stat('Điểm điều tra rệp sáp', state.points.length),
    Stat('Đợt điều tra năm 2026', state.rounds.length),
    Stat('Buổi đào tạo', state.trainings.length),
  );
}

function monitoringScreen(ctx: Ctx): Child {
  return pestShell(
    ctx,
    PageHeader({
      title: 'Giám sát sâu bệnh',
      subtitle: 'Bẫy, đợt điều tra và đào tạo theo yêu cầu mã số vùng trồng',
      actions: [
        Select({ name: 'area', options: [AREA_OPTION, OTHER_AREA_OPTION], value: AREA_OPTION, onChange: () => keepArea(ctx) }),
        Button('Xuất sổ ghi chép', { icon: 'download', onClick: () => exportRecordBook(ctx) }),
        Button('Nhập đợt điều tra', { variant: 'primary', onClick: () => openRoundForm(ctx) }),
      ],
    }),
    dueAlert(ctx.state.rounds),
    monitoringStats(ctx.state),
    pestCards(),
    monitoringTabs(ctx),
    monitoringTabContent(ctx),
  );
}

function trapFields(ctx: Ctx) {
  const { trapDraft, traps, gpsError } = ctx.state;
  return h(
    'div',
    { class: 'wf-stack', style: { gap: 16 }, onChange: (event: Event) => changeTrapSelect(ctx, event) },
    Card(
      {},
      VStack(
        {},
        Grid(
          2,
          {},
          Select({ label: 'Hộ', name: 'household', options: AREA_HOUSEHOLDS.map((hh) => ({ value: hh.code, label: hh.head })), value: trapDraft.householdCode }),
          Select({ label: 'Loại bẫy', name: 'type', options: TRAP_TYPES.map((t) => ({ value: t.type, label: `${t.type} (${t.code})` })), value: trapDraft.type }),
        ),
        KeyValue([['Tên bẫy', draftTrapName(traps, trapDraft)]]),
        Input({ label: 'Vị trí', name: 'location', value: trapDraft.location }),
        Input({ label: 'Tọa độ GPS', name: 'gps', value: trapDraft.gps, required: true, error: gpsError ? GPS_ERROR : undefined }),
        Input({ label: 'Ngày đặt', name: 'placedOn', value: trapDraft.placedOn }),
      ),
    ),
  );
}

function trapNewScreen(ctx: Ctx): Child {
  return pestShell(
    ctx,
    PageHeader({ title: 'Thêm bẫy', breadcrumb: [breadcrumbHome(ctx, 'traps'), { label: 'Thêm bẫy' }] }),
    Form(
      (values) => saveTrap(ctx, values),
      Grid('2fr 1fr', {}, trapFields(ctx), Placeholder('Vị trí bẫy', { icon: 'map', height: 220 })),
      formActions(Button('Hủy', { onClick: () => openMonitoring(ctx, 'traps') }), Button('Lưu bẫy', { type: 'submit', variant: 'primary' })),
    ),
  );
}

function cellName<T>(prefix: string, items: T[], item: T) {
  return inputName(prefix, items.indexOf(item));
}

function textCell<T>(prefix: string, items: T[], item: T, values: Values) {
  const name = cellName(prefix, items, item);
  return Input({ name, value: values[name] ?? '' });
}

function countCell<T>(ctx: Ctx, prefix: string, items: T[], item: T, values: Values) {
  const name = cellName(prefix, items, item);
  return Field(null, Input({ name, type: 'number', value: values[name] ?? '' }), { error: ctx.state.missing.includes(name) ? RESULT_ERROR : undefined });
}

function flyRows(ctx: Ctx, values: Values) {
  const { traps } = ctx.state;
  const columns: Column<Trap>[] = [
    { key: 'name', label: 'Tên bẫy' },
    { key: 'flies', label: 'Số ruồi đục quả thu được', render: (t) => countCell(ctx, 'fly', traps, t, values) },
    { key: 'other', label: 'Sinh vật gây hại khác', render: (t) => textCell('other', traps, t, values) },
    { key: 'note', label: 'Ghi chú', render: (t) => textCell('note', traps, t, values) },
  ];
  return Table<Trap>({ columns, rows: traps });
}

function pointRows(ctx: Ctx, values: Values) {
  const { points } = ctx.state;
  const columns: Column<SurveyPoint>[] = [
    { key: 'id', label: 'Điểm' },
    { key: 'gps', label: 'Vị trí điều tra (GPS)' },
    { key: 'bugs', label: 'Số rệp bắt được', render: (p) => countCell(ctx, 'bug', points, p, values) },
    { key: 'density', label: 'Mật độ', render: (p) => Select({ name: cellName('density', points, p), options: MEALYBUG_DENSITIES, value: values[cellName('density', points, p)] }) },
  ];
  return Table<SurveyPoint>({ columns, rows: points });
}

function roundNewScreen(ctx: Ctx): Child {
  const { traps, points, missing } = ctx.state;
  const values = { ...defaultRoundValues(traps, points), ...ctx.state.roundValues };
  return pestShell(
    ctx,
    PageHeader({ title: `Đợt điều tra ${values.date}`, breadcrumb: [breadcrumbHome(ctx, 'rounds'), { label: 'Nhập đợt điều tra' }] }),
    Form(
      (submitted) => saveRound(ctx, submitted),
      missing.length > 0 && Alert(missingMessage(missing), { tone: 'danger' }),
      Grid(2, {}, Input({ label: 'Ngày điều tra', name: 'date', value: values.date }), Select({ label: 'Người điều tra', name: 'investigator', options: INVESTIGATORS, value: values.investigator })),
      Card({ title: 'Ruồi đục quả – bẫy' }, flyRows(ctx, values)),
      Card({ title: 'Rệp sáp – điểm điều tra' }, pointRows(ctx, values)),
      Text(ROUND_HINT, { muted: true }),
      formActions(Button('Hủy', { onClick: () => openMonitoring(ctx, 'rounds') }), Button('Lưu đợt điều tra', { type: 'submit', variant: 'primary' })),
    ),
  );
}

function findingCard(record: Finding) {
  return Card(
    { title: 'Phát hiện và xử lý' },
    KeyValue([
      ['Đối tượng', record.pest],
      ['Vị trí', record.location],
      ['Biện pháp', record.treatment],
      ['Đã thông báo', `${record.notified.join(', ')} (${record.channel})`],
    ]),
  );
}

function thresholdNotice(ctx: Ctx, round: Round) {
  if (round.record) return findingCard(round.record);
  const [exceedance] = exceedancesOf(round);
  if (!exceedance) return Alert('Không phát hiện vượt ngưỡng.', { tone: 'success' });
  return Alert(`Vượt ngưỡng: ${exceedance.message}.`, { tone: 'danger', action: Button('Ghi nhận xử lý', { variant: 'primary', onClick: () => startFinding(ctx) }) });
}

function roundStats(round: Round) {
  return Grid(
    3,
    {},
    Stat('Tổng ruồi đục quả', formatNumber(round.fruitFlies)),
    Stat('Tổng rệp sáp', formatNumber(round.mealybugs)),
    Stat('Bẫy vượt ngưỡng', (round.flyResults ?? []).filter(isOverThreshold).length),
  );
}

const FLY_RESULT_COLUMNS: Column<FlyResult>[] = [
  { key: 'trap', label: 'Tên bẫy' },
  { key: 'flies', label: 'Số ruồi', render: (r) => HStack({}, String(r.flies), isOverThreshold(r) && Badge('Vượt ngưỡng', 'danger')) },
  { key: 'other', label: 'SVGH khác' },
  { key: 'note', label: 'Ghi chú' },
];

const POINT_RESULT_COLUMNS: Column<PointResult>[] = [
  { key: 'id', label: 'Điểm' },
  { key: 'gps', label: 'Vị trí GPS' },
  { key: 'bugs', label: 'Số rệp', align: 'right' },
  { key: 'density', label: 'Mật độ', render: (r) => HStack({}, r.density, isDense(r) && Badge('Vượt ngưỡng', 'danger')) },
];

function roundResults(round: Round) {
  if (!round.flyResults || !round.pointResults) return Text('Kết quả từng bẫy và từng điểm của đợt này đã được lưu trong sổ ghi chép.', { muted: true });
  return VStack(
    {},
    Card({ title: 'Ruồi đục quả – bẫy' }, Table<FlyResult>({ columns: FLY_RESULT_COLUMNS, rows: round.flyResults })),
    Card({ title: 'Rệp sáp – điểm điều tra' }, Table<PointResult>({ columns: POINT_RESULT_COLUMNS, rows: round.pointResults })),
  );
}

function roundDetailScreen(ctx: Ctx): Child {
  const round = currentRoundOf(ctx);
  return pestShell(
    ctx,
    PageHeader({
      title: `Đợt điều tra ${round.date}`,
      subtitle: `Người điều tra: ${round.investigator}`,
      breadcrumb: [breadcrumbHome(ctx, 'rounds'), { label: round.date }],
      actions: Badge(`Đủ kết quả ${ratio(round.trapsDone)} bẫy · ${ratio(round.pointsDone)} điểm`, 'success'),
    }),
    thresholdNotice(ctx, round),
    roundStats(round),
    roundResults(round),
  );
}

function householdChecks(selected: string[]) {
  return VStack(
    { gap: 6 },
    Text('Thông báo cho hộ', { strong: true, size: 'sm' }),
    ...AREA_HOUSEHOLDS.map((hh) => Checkbox(hh.head, { name: `notify-${hh.code}`, checked: selected.includes(hh.code) })),
  );
}

function findingModal(ctx: Ctx, close: () => void) {
  const [exceedance] = exceedancesOf(currentRoundOf(ctx));
  const draft = ctx.state.findingDraft ?? newFindingDraft(exceedance!);
  const { treatment, households } = ctx.state.findingErrors;
  return Modal({
    title: 'Ghi nhận xử lý',
    onClose: close,
    body: Form(
      (values) => saveFinding(ctx, close, values),
      Input({ label: 'Đối tượng', value: `${exceedance!.pest}: ${exceedance!.location}`, disabled: true }),
      Textarea({ label: 'Biện pháp xử lý', name: 'treatment', value: draft.treatment, rows: 4, error: treatment }),
      householdChecks(draft.notify),
      households && Alert(households, { tone: 'danger' }),
      Select({ label: 'Kênh', name: 'channel', options: CHANNELS, value: draft.channel }),
      formActions(Button('Hủy', { onClick: close }), Button('Lưu và thông báo', { type: 'submit', variant: 'primary' })),
    ),
  });
}

function topicChecks(draft: TrainingDraft) {
  return VStack(
    { gap: 6 },
    Text('Chủ đề', { strong: true, size: 'sm' }),
    ...TRAINING_TOPICS.map((topic, index) => Checkbox(topic, { name: inputName('topic', index), checked: draft.topics.includes(topic) })),
  );
}

function attendeeChecks(draft: TrainingDraft) {
  return VStack(
    { gap: 6 },
    Text('Người tham dự', { strong: true, size: 'sm' }),
    ...AREA_HOUSEHOLDS.map((hh) => Checkbox(hh.head, { name: `attendee-${hh.code}`, checked: draft.attendees.includes(hh.code) })),
    Input({ label: 'Người tham dự khác', name: 'other', value: draft.other }),
  );
}

function photoGrid(ctx: Ctx, draft: TrainingDraft) {
  return VStack(
    {},
    Text('Ảnh buổi đào tạo', { strong: true, size: 'sm' }),
    draft.photos.length > 0 && Grid(4, {}, ...draft.photos.map((name) => Placeholder(name, { icon: 'image', height: 80 }))),
    HStack({}, Button('Thêm ảnh', { icon: 'camera', onClick: (event) => addPhoto(ctx, event) })),
  );
}

function trainingNewScreen(ctx: Ctx): Child {
  const { trainingDraft: draft, trainingErrors } = ctx.state;
  return pestShell(
    ctx,
    PageHeader({ title: 'Thêm buổi đào tạo', breadcrumb: [breadcrumbHome(ctx, 'training'), { label: 'Đào tạo' }] }),
    Form(
      (values) => saveTraining(ctx, values),
      ...trainingErrors.map((error) => Alert(error, { tone: 'danger' })),
      Grid(2, {}, Input({ label: 'Ngày', name: 'date', value: draft.date }), Input({ label: 'Giảng viên', name: 'trainer', value: draft.trainer })),
      Card({}, topicChecks(draft)),
      Card({}, attendeeChecks(draft)),
      Card({}, photoGrid(ctx, draft)),
      formActions(Button('Hủy', { onClick: () => openMonitoring(ctx, 'training') }), Button('Lưu buổi đào tạo', { type: 'submit', variant: 'primary' })),
    ),
  );
}

const WITH_NEW_TRAP = withTrap(TRAPS, SURVEY_POINTS, newTrapDraft());
const NEW_ROUND = buildRound(WITH_NEW_TRAP.traps, WITH_NEW_TRAP.points, defaultRoundValues(WITH_NEW_TRAP.traps, WITH_NEW_TRAP.points));
const NEW_EXCEEDANCE = exceedancesOf(NEW_ROUND)[0]!;
const NEW_RECORD = buildFinding(NEW_EXCEEDANCE, newFindingDraft(NEW_EXCEEDANCE));

const journey: Journey<State> = {
  id: 'TO-04',
  name: 'Monitor pests in a growing area',
  persona: 'Technical officer (Lê Văn Hùng)',
  goal: 'Pest monitoring for the growing area is recorded as the code requires: traps placed, the survey round done for every trap and survey point, findings treated and households notified, staff and farmers trained.',
  device: 'desktop',
  initialState: {
    traps: TRAPS,
    points: SURVEY_POINTS,
    rounds: ROUND_HISTORY,
    trainings: [PAST_TRAINING],
    tab: 'traps',
    currentRound: NEXT_ROUND_DATE,
    trapDraft: newTrapDraft(),
    gpsError: false,
    roundValues: {},
    missing: [],
    findingErrors: {},
    trainingDraft: newTrainingDraft(),
    trainingErrors: [],
  },

  steps: [
    {
      screen: 'monitoring',
      label: 'Open pest monitoring',
      note: 'Opens Giám sát sâu bệnh; the area 82-PUC-SR0001-00714 is selected, the alert says the round of 23/12/2026 is due, tab Bẫy & điểm điều tra lists 9 traps → traps, rounds and training of the area.\nA5: Xuất sổ ghi chép → toast.',
    },
    {
      screen: 'trap-new',
      label: 'Add a trap',
      note: 'Thêm bẫy; picks household Lê Minh Trí and type Bẫy dẫn dụ, the name Lê Minh Trí - 02 - BDD is generated; checks GPS and date; Lưu bẫy → 10 traps and 10 survey points, back to the list.\nA4: clear the GPS, then Lưu bẫy.',
    },
    {
      screen: 'round-new',
      label: 'Enter the survey round',
      note: 'Nhập đợt điều tra; date 23/12/2026, investigator; enters fruit flies and other pests per trap, mealybugs and density per survey point; Lưu đợt điều tra → the round is saved and its detail opens.\nA1: clear one count, then Lưu đợt điều tra. A2: set Trần Văn Lợi - 02 - BD to 3, then save.',
      state: { ...WITH_NEW_TRAP, tab: 'traps' },
    },
    {
      screen: 'round-detail',
      label: 'Record the finding',
      note: 'Reads the alert Vượt ngưỡng: Trần Văn Lợi - 02 - BD caught 7 fruit flies (threshold 5); Ghi nhận xử lý, enters the treatment, ticks the households; Lưu và thông báo → finding recorded, Zalo notification sent, toast.\nEmpty treatment → inline error.',
      state: { rounds: [...ROUND_HISTORY, NEW_ROUND], currentRound: NEW_ROUND.date, tab: 'rounds' },
    },
    {
      screen: 'round-detail',
      label: 'Check the round',
      note: 'Checks completeness → badge Đủ kết quả 10/10 bẫy · 10/10 điểm; the round appears in tab Đợt điều tra (breadcrumb Giám sát sâu bệnh).',
      state: { rounds: [...ROUND_HISTORY, { ...NEW_ROUND, record: NEW_RECORD }], currentRound: NEW_ROUND.date, tab: 'rounds' },
    },
    {
      screen: 'training-new',
      label: 'Record training',
      note: 'Tab Đào tạo → Thêm buổi đào tạo; date 22/12/2026, topics, trainer, attendees, Thêm ảnh twice; Lưu buổi đào tạo → the session is listed in tab Đào tạo with its photos.\nA3: Lưu buổi đào tạo before Thêm ảnh.',
      state: { tab: 'training', trainingDraft: newTrainingDraft(), trainingErrors: [] },
    },
  ],

  screens: {
    monitoring: monitoringScreen,
    'trap-new': trapNewScreen,
    'round-new': roundNewScreen,
    'round-detail': roundDetailScreen,
    'training-new': trainingNewScreen,
  },
};

const meta: Meta<{ step: number }> = {
  title: 'JOURNEYS/Growing Area Management/TO-04 Monitor pests in a growing area',
  args: { step: 1 },
  argTypes: { step: { control: { type: 'range', min: 1, max: journey.steps.length, step: 1 } } },
};
export default meta;

export const Prototype: StoryObj<{ step: number }> = {
  name: 'TO-04 Monitor pests in a growing area',
  render: (args) => createPrototype(journey, { step: args.step }),
};
