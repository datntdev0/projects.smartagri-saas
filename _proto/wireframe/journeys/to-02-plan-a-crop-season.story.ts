import type { Meta, StoryObj } from '@storybook/html-vite';
import {
  createPrototype,
  type Journey,
  type ScreenContext,
  Alert,
  Badge,
  Button,
  Card,
  Form,
  Grid,
  HStack,
  Input,
  Modal,
  PageHeader,
  Placeholder,
  Select,
  Stat,
  Stepper,
  Table,
  Text,
  VStack,
  type Child,
  type Tone,
} from '../src';
import { adminShell, OUT_OF_JOURNEY } from '../src/apps/admin';
import { GROWING_AREA, GROWTH_STAGES, PREVIOUS_SEASON, SEASON, type GrowthStage } from '../src/data/cultivation';
import { formatHa, formatNumber, parseNumber } from '../src/data/format';
import { HOUSEHOLDS, PLOTS, householdHead, sumArea } from '../src/data/households';

type SeasonStatus = 'Nháp' | 'Đang diễn ra';

interface SeasonForm {
  area: string;
  name: string;
  cropYear: string;
  start: string;
  harvest: string;
  procedure: string;
  yieldPerHa: string;
}

interface State {
  user: string;
  form: SeasonForm;
  stages: GrowthStage[];
  status?: SeasonStatus;
  cropYearError?: string;
  stageError?: string;
}

interface SeasonRow extends Record<string, unknown> {
  id: 'previous' | 'current';
  name: string;
  stage: string;
  start: string;
  harvest: string;
  status: string;
}

interface HouseholdRow extends Record<string, unknown> {
  code: string;
  plots: number;
  areaHa: number;
}

const DRAFT: SeasonStatus = 'Nháp';
const ACTIVE: SeasonStatus = 'Đang diễn ra';
const ENDED = 'Đã kết thúc';
const OVERLAP_CROP_YEAR = '2026';
const CURRENT_STAGE_INDEX = 0;
const NO_PROCEDURE = 'Không dùng quy trình mẫu';
const STAGE_COUNT_SUFFIX = /\s\(\d+ giai đoạn\)$/;
const PROCEDURES = [SEASON.procedure, 'Quy trình sầu riêng Dona – VietGAP (7 giai đoạn)', NO_PROCEDURE];
const STAGE_ADJUSTMENTS: Record<number, Partial<GrowthStage>> = { 3: { end: '30/09/2026' }, 4: { start: '01/10/2026' } };
const AREA_LABEL = `${GROWING_AREA.code} – ${GROWING_AREA.nameVi} (${GROWING_AREA.householdCount} hộ, ${formatHa(GROWING_AREA.areaHa)})`;
const AREA_HOUSEHOLDS = HOUSEHOLDS.slice(0, GROWING_AREA.householdCount);
const AREA_PLOTS = PLOTS.filter((plot) => AREA_HOUSEHOLDS.some((household) => household.code === plot.householdCode));
const HOUSEHOLD_ROWS: HouseholdRow[] = AREA_HOUSEHOLDS.map((household) => {
  const plots = AREA_PLOTS.filter((plot) => plot.householdCode === household.code);
  return { code: household.code, plots: plots.length, areaHa: sumArea(plots) };
});
const DATE_PATTERN = /^(\d{2})\/(\d{2})\/(\d{4})$/;

function proposedStages(): GrowthStage[] {
  return GROWTH_STAGES.map((stage) => ({ ...stage, ...STAGE_ADJUSTMENTS[stage.no] }));
}

function defaultForm(): SeasonForm {
  return {
    area: GROWING_AREA.code,
    name: SEASON.name,
    cropYear: SEASON.cropYear,
    start: SEASON.start,
    harvest: SEASON.expectedHarvest,
    procedure: SEASON.procedure,
    yieldPerHa: String(SEASON.yieldPerHa),
  };
}

function readSeasonForm(values: Record<string, string>): SeasonForm {
  const defaults = defaultForm();
  return {
    area: values.area || defaults.area,
    name: values.name?.trim() || `Niên vụ ${values.cropYear}`,
    cropYear: values.cropYear || defaults.cropYear,
    start: values.start ?? '',
    harvest: values.harvest ?? '',
    procedure: values.procedure || defaults.procedure,
    yieldPerHa: values.yieldPerHa ?? '',
  };
}

function readStages(stages: GrowthStage[], values: Record<string, string>): GrowthStage[] {
  return stages.map((stage) => ({ ...stage, start: values[`start-${stage.no}`] ?? stage.start, end: values[`end-${stage.no}`] ?? stage.end }));
}

function parseDate(text: string): number {
  const match = DATE_PATTERN.exec(text.trim());
  if (!match) return NaN;
  const day = Number(match[1]);
  const month = Number(match[2]);
  const date = new Date(Date.UTC(Number(match[3]), month - 1, day));
  return date.getUTCMonth() === month - 1 && date.getUTCDate() === day ? date.getTime() : NaN;
}

function validateStages(stages: GrowthStage[]): string | undefined {
  for (const [index, stage] of stages.entries()) {
    const start = parseDate(stage.start);
    const end = parseDate(stage.end);
    if (Number.isNaN(start) || Number.isNaN(end)) return `Giai đoạn ${stage.no} có ngày không hợp lệ (dd/MM/yyyy).`;
    if (end < start) return `Giai đoạn ${stage.no} kết thúc trước khi bắt đầu.`;
    const previous = stages[index - 1];
    if (previous && start <= parseDate(previous.end)) return `Giai đoạn ${stage.no} bắt đầu trước khi giai đoạn ${previous.no} kết thúc.`;
  }
  return undefined;
}

function stageAdvice(procedure: string) {
  return procedure === NO_PROCEDURE
    ? 'Không dùng quy trình mẫu. Nhập các giai đoạn và ngày thực hiện cho phù hợp với vùng trồng.'
    : `Đề xuất từ ${procedure.replace(STAGE_COUNT_SUFFIX, '')}. Điều chỉnh ngày cho phù hợp với vùng trồng.`;
}

function statusTone(status: string): Tone {
  return status === ACTIVE ? 'success' : status === DRAFT ? 'warning' : 'neutral';
}

function currentStageName(state: State) {
  return state.status === ACTIVE ? (state.stages[CURRENT_STAGE_INDEX]?.name ?? '—') : '—';
}

function expectedYield(state: State) {
  return `${formatNumber(parseNumber(state.form.yieldPerHa) * GROWING_AREA.areaHa)} tấn`;
}

function seasonRows(state: State): SeasonRow[] {
  const previous: SeasonRow = {
    id: 'previous',
    name: PREVIOUS_SEASON.name,
    stage: PREVIOUS_SEASON.stage,
    start: PREVIOUS_SEASON.start,
    harvest: PREVIOUS_SEASON.expectedHarvest,
    status: ENDED,
  };
  const current: SeasonRow[] = state.status
    ? [{ id: 'current', name: state.form.name, stage: currentStageName(state), start: state.form.start, harvest: state.form.harvest, status: state.status }]
    : [];
  return [previous, ...current];
}

function openSeasonRow(ctx: ScreenContext<State>, row: SeasonRow) {
  if (row.id === 'current') ctx.go('season-detail');
  else ctx.toast(OUT_OF_JOURNEY);
}

function toastOutOfJourney(ctx: ScreenContext<State>) {
  ctx.toast(OUT_OF_JOURNEY);
}

function submitSeasonForm(ctx: ScreenContext<State>, values: Record<string, string>) {
  const form = readSeasonForm(values);
  if (form.cropYear === OVERLAP_CROP_YEAR) {
    ctx.set({ form, cropYearError: `Vùng trồng đã có mùa vụ ${PREVIOUS_SEASON.name} trong khoảng thời gian này.` });
    return;
  }
  ctx.go('season-stages', { form, cropYearError: undefined, stageError: undefined, stages: proposedStages() });
}

function saveStages(ctx: ScreenContext<State>, values: Record<string, string>) {
  const stages = readStages(ctx.state.stages, values);
  const stageError = validateStages(stages);
  if (stageError) {
    ctx.set({ stages, stageError });
    return;
  }
  ctx.go('season-detail', { stages, stageError: undefined, status: ctx.state.status ?? DRAFT });
  ctx.toast(`Đã lưu mùa vụ ${ctx.state.form.name}`, 'success');
}

function confirmStart(ctx: ScreenContext<State>, close: () => void) {
  ctx.set({ status: ACTIVE });
  close();
  ctx.toast('Mùa vụ đã bắt đầu', 'success');
}

function startModal(ctx: ScreenContext<State>, close: () => void) {
  return Modal({
    title: 'Bắt đầu mùa vụ?',
    body: Text('Nông hộ trong vùng sẽ thấy mùa vụ này trên Farm app và ghi nhật ký theo giai đoạn. Không thể đổi vùng trồng sau khi bắt đầu.'),
    onClose: close,
    footer: [Button('Hủy', { onClick: close }), Button('Bắt đầu', { variant: 'primary', onClick: () => confirmStart(ctx, close) })],
  });
}

function seasonShell(ctx: ScreenContext<State>, ...content: Child[]) {
  return adminShell(ctx, { active: 'mua-vu', user: ctx.state.user, routes: { 'mua-vu': 'seasons' } }, ...content);
}

function newSeasonHeader(ctx: ScreenContext<State>, step: number) {
  return [
    PageHeader({ title: 'Lập mùa vụ', breadcrumb: [{ label: 'Mùa vụ', onClick: () => ctx.go('seasons') }, { label: 'Lập mùa vụ' }] }),
    Stepper(['Thông tin mùa vụ', 'Giai đoạn sinh trưởng'], step),
  ];
}

function stageDateInput(field: 'start' | 'end', stage: GrowthStage) {
  return Input({ name: `${field}-${stage.no}`, value: stage[field], placeholder: 'dd/MM/yyyy' });
}

function stageEditTable(ctx: ScreenContext<State>) {
  return Table<GrowthStage>({
    columns: [
      { key: 'no', label: '#', width: '40px' },
      { key: 'name', label: 'Giai đoạn' },
      { key: 'start', label: 'Bắt đầu', width: '140px', render: (stage) => stageDateInput('start', stage) },
      { key: 'end', label: 'Kết thúc', width: '140px', render: (stage) => stageDateInput('end', stage) },
      { key: 'work', label: 'Công việc chính' },
      {
        key: 'remove',
        label: '',
        width: '48px',
        render: () => Button('', { variant: 'ghost', size: 'sm', icon: 'x', title: 'Xóa giai đoạn', onClick: () => toastOutOfJourney(ctx) }),
      },
    ],
    rows: ctx.state.stages,
  });
}

function stageViewTable(state: State) {
  const currentNo = state.status === ACTIVE ? state.stages[CURRENT_STAGE_INDEX]?.no : undefined;
  return Table<GrowthStage>({
    columns: [
      { key: 'no', label: '#', width: '40px' },
      { key: 'name', label: 'Giai đoạn', render: (stage) => HStack({}, stage.name, stage.no === currentNo && Badge('Hiện tại', 'primary')) },
      { key: 'start', label: 'Bắt đầu', width: '120px' },
      { key: 'end', label: 'Kết thúc', width: '120px' },
      { key: 'work', label: 'Công việc chính' },
    ],
    rows: state.stages,
  });
}

function householdTable() {
  return Table<HouseholdRow>({
    columns: [
      { key: 'code', label: 'Hộ', render: (row) => householdHead(row.code) },
      { key: 'plots', label: 'Thửa' },
      { key: 'areaHa', label: 'Diện tích', render: (row) => formatHa(row.areaHa) },
      { key: 'latest', label: 'Nhật ký gần nhất', render: () => '—' },
    ],
    rows: HOUSEHOLD_ROWS,
  });
}

function seasonsScreen(ctx: ScreenContext<State>) {
  return seasonShell(
    ctx,
    PageHeader({
      title: 'Mùa vụ',
      subtitle: 'Mùa vụ và giai đoạn sinh trưởng theo vùng trồng',
      actions: Button('Lập mùa vụ', { variant: 'primary', icon: 'plus', onClick: () => ctx.go('season-new') }),
    }),
    Select({ label: 'Vùng trồng', options: ['Tất cả', GROWING_AREA.code], value: 'Tất cả', onChange: () => toastOutOfJourney(ctx) }),
    Table<SeasonRow>({
      columns: [
        { key: 'name', label: 'Mùa vụ' },
        { key: 'area', label: 'Vùng trồng', render: () => GROWING_AREA.code },
        { key: 'crop', label: 'Cây trồng', render: () => GROWING_AREA.crop },
        { key: 'start', label: 'Bắt đầu' },
        { key: 'harvest', label: 'Dự kiến thu hoạch' },
        { key: 'stage', label: 'Giai đoạn hiện tại' },
        { key: 'status', label: 'Trạng thái', render: (row) => Badge(row.status, statusTone(row.status)) },
      ],
      rows: seasonRows(ctx.state),
      onRowClick: (row) => openSeasonRow(ctx, row),
    }),
  );
}

function seasonNewScreen(ctx: ScreenContext<State>) {
  const { form } = ctx.state;
  return seasonShell(
    ctx,
    ...newSeasonHeader(ctx, 0),
    Card(
      {},
      Form(
        (values) => submitSeasonForm(ctx, values),
        Select({ label: 'Vùng trồng', name: 'area', options: [{ value: GROWING_AREA.code, label: AREA_LABEL }], value: form.area, required: true }),
        Input({ label: 'Cây trồng', name: 'crop', value: `${GROWING_AREA.crop} (${GROWING_AREA.varieties})`, disabled: true }),
        Grid(
          2,
          {},
          Input({ label: 'Tên mùa vụ', name: 'name', value: form.name, required: true }),
          Select({ label: 'Niên vụ', name: 'cropYear', options: ['2026', '2027', '2028'], value: form.cropYear, error: ctx.state.cropYearError }),
        ),
        Grid(
          2,
          {},
          Input({ label: 'Bắt đầu', name: 'start', value: form.start, placeholder: 'dd/MM/yyyy', required: true }),
          Input({ label: 'Dự kiến thu hoạch', name: 'harvest', value: form.harvest, placeholder: 'dd/MM/yyyy', required: true }),
        ),
        Select({ label: 'Quy trình canh tác', name: 'procedure', options: PROCEDURES, value: form.procedure }),
        Input({ label: 'Năng suất dự kiến (tấn/ha)', name: 'yieldPerHa', value: form.yieldPerHa }),
        HStack({ justify: 'end' }, Button('Hủy', { onClick: () => ctx.go('seasons', { cropYearError: undefined }) }), Button('Tiếp tục', { type: 'submit', variant: 'primary' })),
      ),
    ),
  );
}

function seasonStagesScreen(ctx: ScreenContext<State>) {
  const { stages, stageError, form } = ctx.state;
  const first = stages[0];
  const last = stages[stages.length - 1];
  return seasonShell(
    ctx,
    ...newSeasonHeader(ctx, 1),
    Alert(stageAdvice(form.procedure)),
    Form(
      (values) => saveStages(ctx, values),
      stageError && Alert(stageError, { tone: 'danger' }),
      stageEditTable(ctx),
      HStack({}, Button('Thêm giai đoạn', { variant: 'ghost', icon: 'plus', onClick: () => toastOutOfJourney(ctx) })),
      Placeholder(`Dòng thời gian ${first?.start} → ${last?.end}`, { icon: 'chart', height: 80 }),
      HStack({ justify: 'end' }, Button('Quay lại', { onClick: () => ctx.go('season-new') }), Button('Lưu nháp', { type: 'submit', variant: 'primary' })),
    ),
  );
}

function seasonDetailScreen(ctx: ScreenContext<State>) {
  const { state } = ctx;
  const status = state.status ?? DRAFT;
  return seasonShell(
    ctx,
    PageHeader({
      title: state.form.name,
      subtitle: `${GROWING_AREA.code} · ${GROWING_AREA.nameVi}`,
      breadcrumb: [{ label: 'Mùa vụ', onClick: () => ctx.go('seasons') }, { label: state.form.name }],
      actions: [
        Badge(status, statusTone(status)),
        Button('Sửa giai đoạn', { onClick: () => ctx.go('season-stages') }),
        status === DRAFT && Button('Bắt đầu mùa vụ', { variant: 'primary', onClick: () => ctx.openModal((close) => startModal(ctx, close)) }),
      ],
    }),
    status === ACTIVE && Alert(`Hiển thị trên Farm app cho ${GROWING_AREA.householdCount} hộ`, { tone: 'success' }),
    Grid(
      4,
      {},
      Stat('Số hộ', GROWING_AREA.householdCount),
      Stat('Diện tích', formatHa(GROWING_AREA.areaHa)),
      Stat('Giai đoạn hiện tại', currentStageName(state)),
      Stat('Dự kiến sản lượng', expectedYield(state)),
    ),
    Card(
      { title: 'Giai đoạn sinh trưởng' },
      VStack(
        {},
        Stepper(
          state.stages.map((stage) => stage.name),
          status === ACTIVE ? CURRENT_STAGE_INDEX : -1,
        ),
        stageViewTable(state),
      ),
    ),
    Card({ title: 'Nông hộ tham gia' }, householdTable()),
  );
}

const journey: Journey<State> = {
  id: 'TO-02',
  name: 'Plan a crop season',
  persona: 'Technical officer: Lê Văn Hùng, agronomist of HTX Sầu riêng Mỹ Phú. Plans the seasons and the farming procedure.',
  goal: 'A crop season with growth stages exists for the growing area, so farmers can log activities against it.',
  device: 'desktop',
  initialState: { user: 'Lê Văn Hùng', form: defaultForm(), stages: proposedStages() },

  steps: [
    {
      screen: 'seasons',
      label: 'Open crop seasons',
      note: 'Opens Mùa vụ; clicks Lập mùa vụ → opens the New season form.\nRow Niên vụ 2026, the filter and other nav items answer with a toast.',
    },
    {
      screen: 'season-new',
      label: 'Create the season',
      note: 'Picks the growing area, crop, crop year, start and expected harvest dates, and the farming procedure; clicks Tiếp tục → proposes the growth stages from the procedure.\nA1: pick crop year 2026, then Tiếp tục → inline error under Niên vụ, stays here.',
    },
    {
      screen: 'season-stages',
      label: 'Define growth stages',
      note: 'Extends the end date of Xử lý ra hoa to 30/09/2026 and moves the start of Mắt cua to 01/10/2026; clicks Lưu nháp → saves the season as Nháp and opens its detail. The adjustment is prefilled.\nA2: set the end of Mắt cua to 01/09/2026, then Lưu nháp → danger alert, stays here.',
    },
    {
      screen: 'season-detail',
      label: 'Start the season',
      note: 'Clicks Bắt đầu mùa vụ, confirms → status Đang diễn ra; the season is published to the 5 households\' Farm app.\nA3: Hủy in the modal → the season stays Nháp, not visible in the Farm app.',
      state: { status: DRAFT },
    },
  ],

  screens: {
    seasons: seasonsScreen,
    'season-new': seasonNewScreen,
    'season-stages': seasonStagesScreen,
    'season-detail': seasonDetailScreen,
  },
};

const meta: Meta<{ step: number }> = {
  title: 'JOURNEYS/Crop Season and Farming Log/TO-02 Plan a crop season',
  args: { step: 1 },
  argTypes: { step: { control: { type: 'range', min: 1, max: journey.steps.length, step: 1 } } },
};
export default meta;

export const Prototype: StoryObj<{ step: number }> = {
  name: 'TO-02 Plan a crop season',
  render: (args) => createPrototype(journey, { step: args.step }),
};
