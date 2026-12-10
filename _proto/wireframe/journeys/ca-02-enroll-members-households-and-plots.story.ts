import type { Meta, StoryObj } from '@storybook/html-vite';
import {
  createPrototype,
  h,
  type Journey,
  type ScreenContext,
  type Child,
  type Column,
  Alert,
  Badge,
  Button,
  Card,
  EmptyState,
  Form,
  Grid,
  HStack,
  Input,
  KeyValue,
  Link,
  List,
  Modal,
  PageHeader,
  Placeholder,
  SearchInput,
  Select,
  Stat,
  Stepper,
  Table,
  Tabs,
  Text,
  VStack,
  type Tone,
} from '../src';
import { adminShell, OUT_OF_JOURNEY, type AdminNavId } from '../src/apps/admin';
import { PEOPLE } from '../src/data/cooperative';
import { CITIZENS, NEW_CITIZEN, findCitizenByIdNo, nextCitizenId, searchCitizens, type Citizen } from '../src/data/citizens';
import { HOUSEHOLDS, PLOTS, sumArea, type Plot } from '../src/data/households';
import { formatNumber, formatVnd, parseNumber } from '../src/data/format';

type Tab = 'members' | 'plots' | 'farm';
type FarmStatus = 'Chưa mời' | 'Đã mời' | 'Đã kích hoạt';
type Values = Record<string, string>;

interface Member extends Record<string, unknown> {
  code: string;
  citizenId: string;
  joinDate: string;
  capital: number;
}

interface HouseholdPerson {
  citizenId: string;
  relation: string;
}

interface PlotRecord extends Plot {
  parcel?: string;
  plantedYear?: string;
  gps?: string;
}

interface HouseholdRecord extends Record<string, unknown> {
  code: string;
  headId: string;
  address: string;
  people: HouseholdPerson[];
  plots: PlotRecord[];
  farm: FarmStatus;
  invitePhone?: string;
}

interface Picker {
  query: string;
  searched: boolean;
  creating: boolean;
  selectedId?: string;
  duplicateId?: string;
}

interface ImportRow extends Record<string, unknown> {
  line: number;
  name: string;
  idNo: string;
  phone: string;
  plot: Plot;
  citizen?: Citizen;
  error?: string;
}

interface State {
  user: string;
  citizens: Citizen[];
  members: Member[];
  households: HouseholdRecord[];
  currentCode?: string;
  tab: Tab;
  search: string;
  draft: Values;
  errors: Values;
  formError?: string;
  picker: Picker;
  boundary: boolean;
  fileChosen: boolean;
}

type Ctx = ScreenContext<State>;

interface PickerOptions {
  title: string;
  refresh: () => void;
}

const MEMBER_DEFAULTS: Values = { memberCode: 'XV-018', joinDate: '20/06/2020', capital: '20.000.000' };

const CITIZEN_DEFAULTS: Values = {
  cName: NEW_CITIZEN.name,
  cIdNo: NEW_CITIZEN.idNo,
  cBirth: NEW_CITIZEN.birthDate,
  cPhone: NEW_CITIZEN.phone,
  cAddress: NEW_CITIZEN.address,
};

const PLOT_DEFAULTS: Values = {
  name: 'Vườn 1',
  parcel: 'Thửa 215, tờ 12',
  area: '0,7',
  crop: 'Sầu riêng',
  variety: 'Ri 6',
  trees: '140',
  plantedYear: '2016',
  gps: '10.3846, 106.0592',
};

const RELATIONS = [{ value: 'Vợ', label: 'Vợ/Chồng' }, 'Con', 'Cha/Mẹ', 'Khác'];
const CROPS = ['Sầu riêng', 'Bưởi', 'Mít', 'Khác'];
const VARIETIES = ['Ri 6', 'Dona', 'Musang King'];
const CHANNELS = ['Zalo', 'SMS'];

const PICK_CITIZEN = 'Chọn hoặc thêm công dân.';
const PICK_HEAD = 'Chọn hoặc thêm chủ hộ.';
const PHONE_ERROR = 'Nhập số điện thoại 10 số.';
const GPS_ERROR = 'Nhập định vị tọa độ của thửa.';
const NO_LOCATED_PLOT = 'Hộ chưa có thửa vườn được định vị';
const BOUNDARY_LABEL = 'Ranh giới: 6 điểm · 0,69 ha';
const IMPORT_FILE = 'danh-sach-ho-2026.xlsx';
const FARM_ROLE = 'Nông dân';
const NOT_MEMBER = 'Không phải xã viên';

const FARM_TONE: Record<FarmStatus, Tone> = { 'Chưa mời': 'neutral', 'Đã mời': 'primary', 'Đã kích hoạt': 'success' };

const PHONG_ID = nextCitizenId(CITIZENS);
const PHONG: Citizen = { id: PHONG_ID, ...NEW_CITIZEN };
const THU_ID = 'CD-0001';

function freshPicker(query: string): Picker {
  return { query, searched: false, creating: false };
}

function importRow(line: number, householdIndex: number, error?: string): ImportRow {
  const household = HOUSEHOLDS[householdIndex]!;
  const citizen = CITIZENS.find((c) => c.name === household.head);
  return {
    line,
    name: household.head,
    idNo: citizen?.idNo ?? '082072005519',
    phone: error ? '' : household.phone,
    plot: PLOTS.find((p) => p.householdCode === household.code)!,
    citizen,
    error,
  };
}

const IMPORT_ROWS: ImportRow[] = [importRow(1, 1), importRow(2, 2), importRow(3, 3), importRow(4, 4), importRow(5, 5, 'Thiếu SĐT')];

function text(values: Values, name: string) {
  return (values[name] ?? '').trim();
}

function digitsOnly(value: string) {
  return value.replace(/\D/g, '');
}

function birthYear(citizen: Citizen | undefined) {
  return citizen ? citizen.birthDate.slice(-4) : '';
}

function citizenById(state: State, id: string | undefined) {
  return state.citizens.find((c) => c.id === id);
}

function memberOf(state: State, citizenId: string | undefined) {
  return state.members.find((m) => m.citizenId === citizenId);
}

function householdOfHead(state: State, citizenId: string) {
  return state.households.find((hh) => hh.headId === citizenId);
}

function currentHousehold(ctx: Ctx) {
  return ctx.state.households.find((hh) => hh.code === ctx.state.currentCode)!;
}

function headOf(state: State, household: HouseholdRecord) {
  return citizenById(state, household.headId)!;
}

function nextHouseholdCode(households: HouseholdRecord[]) {
  const last = Math.max(0, ...households.map((hh) => Number(hh.code.slice(3))));
  return `HO-${String(last + 1).padStart(3, '0')}`;
}

function allLocated(plots: PlotRecord[]) {
  return plots.length > 0 && plots.every((p) => p.located);
}

function formValues(form: HTMLFormElement): Values {
  return Object.fromEntries([...new FormData(form).entries()].map(([key, value]) => [key, String(value)]));
}

function draftValue(ctx: Ctx, defaults: Values, name: string) {
  return ctx.state.draft[name] ?? defaults[name] ?? '';
}

function closestFormValues(ctx: Ctx, target: EventTarget | null) {
  const form = (target as HTMLElement | null)?.closest('form');
  return form ? { ...ctx.state.draft, ...formValues(form) } : ctx.state.draft;
}

function citizenFromValues(state: State, values: Values): Citizen {
  return {
    id: nextCitizenId(state.citizens),
    name: text(values, 'cName'),
    idNo: text(values, 'cIdNo'),
    birthDate: text(values, 'cBirth'),
    phone: text(values, 'cPhone'),
    address: text(values, 'cAddress'),
  };
}

function validateNewCitizen(values: Values): Values {
  const errors: Values = {};
  if (!text(values, 'cName')) errors.cName = 'Nhập họ tên.';
  if (!text(values, 'cIdNo')) errors.cIdNo = 'Nhập số CCCD.';
  if (digitsOnly(text(values, 'cPhone')).length !== 10) errors.cPhone = PHONE_ERROR;
  if (!text(values, 'cAddress')) errors.cAddress = 'Nhập địa chỉ.';
  return errors;
}

type Resolution = { citizen: Citizen; isNew: boolean } | { patch: Partial<State> };

function resolveCitizen(state: State, values: Values, missingMessage: string): Resolution {
  const { picker } = state;
  const selected = citizenById(state, picker.selectedId);
  if (selected) return { citizen: selected, isNew: false };
  if (!picker.creating) return { patch: { formError: missingMessage, draft: values } };
  const errors = validateNewCitizen(values);
  if (Object.keys(errors).length > 0) return { patch: { errors, draft: values, formError: undefined } };
  const duplicate = findCitizenByIdNo(state.citizens, text(values, 'cIdNo'));
  if (duplicate) return { patch: { picker: { ...picker, duplicateId: duplicate.id }, draft: values, errors: {}, formError: undefined } };
  return { citizen: citizenFromValues(state, values), isNew: true };
}

function withCitizen(state: State, citizen: Citizen, isNew: boolean) {
  return isNew ? [...state.citizens, citizen] : state.citizens;
}

function plotFromValues(household: HouseholdRecord, values: Values): PlotRecord {
  return {
    id: `${household.code}-${household.plots.length + 1}`,
    householdCode: household.code,
    name: text(values, 'name'),
    areaHa: parseNumber(values.area),
    crop: text(values, 'crop'),
    variety: text(values, 'variety'),
    trees: parseNumber(values.trees),
    located: text(values, 'gps') !== '',
    parcel: text(values, 'parcel'),
    plantedYear: text(values, 'plantedYear'),
    gps: text(values, 'gps'),
  };
}

function validatePlot(values: Values): Values {
  const errors: Values = {};
  if (!text(values, 'name')) errors.name = 'Nhập tên thửa.';
  if (!text(values, 'area')) errors.area = 'Nhập diện tích.';
  if (!text(values, 'gps')) errors.gps = GPS_ERROR;
  return errors;
}

function replaceHousehold(households: HouseholdRecord[], updated: HouseholdRecord) {
  return households.map((hh) => (hh.code === updated.code ? updated : hh));
}

function householdFromImport(row: ImportRow, code: string): HouseholdRecord {
  return {
    code,
    headId: row.citizen!.id,
    address: row.citizen!.address,
    people: [],
    plots: [{ ...row.plot, located: false }],
    farm: 'Chưa mời',
  };
}

const MEMBER_PHONG: Member = { code: 'XV-018', citizenId: PHONG_ID, joinDate: '20/06/2020', capital: 20000000 };
const CITIZENS_WITH_PHONG = [...CITIZENS, PHONG];
const HOUSEHOLD_CREATED: HouseholdRecord = { code: 'HO-001', headId: PHONG_ID, address: NEW_CITIZEN.address, people: [], plots: [], farm: 'Chưa mời' };
const HOUSEHOLD_WITH_SPOUSE: HouseholdRecord = { ...HOUSEHOLD_CREATED, people: [{ citizenId: THU_ID, relation: 'Vợ' }] };
const HOUSEHOLD_WITH_PLOT: HouseholdRecord = { ...HOUSEHOLD_WITH_SPOUSE, plots: [plotFromValues(HOUSEHOLD_WITH_SPOUSE, PLOT_DEFAULTS)] };
const HOUSEHOLD_INVITED: HouseholdRecord = { ...HOUSEHOLD_WITH_PLOT, farm: 'Đã mời', invitePhone: NEW_CITIZEN.phone };

function openScreen(ctx: Ctx, screen: string, query = '', patch: Partial<State> = {}) {
  ctx.go(screen, { draft: {}, errors: {}, formError: undefined, boundary: false, picker: freshPicker(query), ...patch });
}

function updatePicker(ctx: Ctx, e: Event, patch: Partial<Picker>, refresh: () => void) {
  ctx.set({ picker: { ...ctx.state.picker, ...patch }, draft: closestFormValues(ctx, e.currentTarget), formError: undefined });
  refresh();
}

function clearSelection(ctx: Ctx, refresh: () => void) {
  ctx.set({ picker: { ...ctx.state.picker, selectedId: undefined }, formError: undefined });
  refresh();
}

function searchFromPicker(ctx: Ctx, e: Event, refresh: () => void) {
  const host = (e.currentTarget as HTMLElement).closest('[data-picker]');
  const query = host?.querySelector<HTMLInputElement>('input[name="pickerQuery"]')?.value ?? '';
  updatePicker(ctx, e, { query, searched: true, selectedId: undefined, creating: false, duplicateId: undefined }, refresh);
}

function searchOnEnter(ctx: Ctx, e: KeyboardEvent, refresh: () => void) {
  if (e.key !== 'Enter' || (e.target as HTMLInputElement).name !== 'pickerQuery') return;
  e.preventDefault();
  searchFromPicker(ctx, e, refresh);
}

function saveMember(ctx: Ctx, values: Values) {
  const resolved = resolveCitizen(ctx.state, values, PICK_CITIZEN);
  if ('patch' in resolved) {
    ctx.set(resolved.patch);
    return;
  }
  const member: Member = { code: text(values, 'memberCode'), citizenId: resolved.citizen.id, joinDate: text(values, 'joinDate'), capital: parseNumber(values.capital) };
  openScreen(ctx, 'members', '', { citizens: withCitizen(ctx.state, resolved.citizen, resolved.isNew), members: [...ctx.state.members, member] });
  ctx.toast(`Đã thêm xã viên ${resolved.citizen.name}`, 'success');
}

function saveHousehold(ctx: Ctx, values: Values) {
  const resolved = resolveCitizen(ctx.state, values, PICK_HEAD);
  if ('patch' in resolved) {
    ctx.set(resolved.patch);
    return;
  }
  const code = nextHouseholdCode(ctx.state.households);
  const household: HouseholdRecord = { code, headId: resolved.citizen.id, address: text(values, 'address') || resolved.citizen.address, people: [], plots: [], farm: 'Chưa mời' };
  openScreen(ctx, 'household-detail', 'Thu', {
    citizens: withCitizen(ctx.state, resolved.citizen, resolved.isNew),
    households: [...ctx.state.households, household],
    currentCode: code,
    tab: 'members',
  });
  ctx.toast(`Đã thêm hộ ${resolved.citizen.name}`, 'success');
}

function openPersonModal(ctx: Ctx) {
  ctx.openModal((close) => personModal(ctx, close));
}

function startPersonModal(ctx: Ctx) {
  ctx.set({ picker: freshPicker('Thu'), draft: {}, errors: {}, formError: undefined });
  openPersonModal(ctx);
}

function savePerson(ctx: Ctx, close: () => void, values: Values) {
  const resolved = resolveCitizen(ctx.state, values, PICK_CITIZEN);
  if ('patch' in resolved) {
    ctx.set(resolved.patch);
    openPersonModal(ctx);
    return;
  }
  const household = currentHousehold(ctx);
  const updated = { ...household, people: [...household.people, { citizenId: resolved.citizen.id, relation: text(values, 'relation') }] };
  ctx.set({ citizens: withCitizen(ctx.state, resolved.citizen, resolved.isNew), households: replaceHousehold(ctx.state.households, updated), picker: freshPicker('') });
  close();
  ctx.toast(`Đã thêm ${resolved.citizen.name} vào hộ`, 'success');
}

function sendInvitation(ctx: Ctx, close: () => void, values: Values) {
  const phone = text(values, 'phone');
  const updated: HouseholdRecord = { ...currentHousehold(ctx), farm: 'Đã mời', invitePhone: phone };
  ctx.set({ households: replaceHousehold(ctx.state.households, updated) });
  close();
  ctx.toast(`Đã gửi lời mời qua ${text(values, 'channel')} tới ${phone}`, 'success');
}

function drawBoundary(ctx: Ctx, e: MouseEvent) {
  ctx.set({ draft: closestFormValues(ctx, e.currentTarget), boundary: true });
  ctx.toast('Đã vẽ ranh giới');
}

function savePlot(ctx: Ctx, values: Values) {
  const errors = validatePlot(values);
  if (Object.keys(errors).length > 0) {
    ctx.set({ draft: values, errors });
    return;
  }
  const household = currentHousehold(ctx);
  const plot = plotFromValues(household, values);
  openScreen(ctx, 'household-detail', '', { households: replaceHousehold(ctx.state.households, { ...household, plots: [...household.plots, plot] }), tab: 'plots' });
  ctx.toast(`Đã thêm ${plot.name}`, 'success');
}

function appendImported(households: HouseholdRecord[], row: ImportRow) {
  return [...households, householdFromImport(row, nextHouseholdCode(households))];
}

function importValidRows(ctx: Ctx) {
  const before = ctx.state.households;
  const households = IMPORT_ROWS.filter((row) => !row.error).reduce(appendImported, before);
  ctx.go('households', { households, fileChosen: false });
  ctx.toast(`Đã nhập ${households.length - before.length} hộ`, 'success');
}

function backToDetail(ctx: Ctx, tab: Tab) {
  openScreen(ctx, 'household-detail', '', { tab });
}

function shell(ctx: Ctx, active: AdminNavId, ...content: Child[]) {
  return adminShell(ctx, { active, user: ctx.state.user, routes: { 'xa-vien': 'members', ho: 'households' } }, ...content);
}

function formActions(cancel: () => void, submitLabel: string) {
  return HStack({ justify: 'end' }, Button('Hủy', { onClick: cancel }), Button(submitLabel, { type: 'submit', variant: 'primary' }));
}

function citizenLine(citizen: Citizen) {
  return `CCCD ${citizen.idNo} · ${citizen.birthDate} · ${citizen.phone}`;
}

function memberBadge(state: State, citizenId: string) {
  const member = memberOf(state, citizenId);
  return member ? Badge(`Xã viên ${member.code}`, 'primary') : null;
}

function pickerResults(ctx: Ctx, opts: PickerOptions) {
  const results = searchCitizens(ctx.state.citizens, ctx.state.picker.query);
  if (results.length === 0) return Text('Không tìm thấy công dân phù hợp.', { muted: true, size: 'sm' });
  return List(
    results.map((citizen) => ({
      title: citizen.name,
      subtitle: citizenLine(citizen),
      trailing: HStack(
        { gap: 8 },
        memberBadge(ctx.state, citizen.id),
        Button('Chọn', { size: 'sm', onClick: (e) => updatePicker(ctx, e, { selectedId: citizen.id, creating: false, duplicateId: undefined }, opts.refresh) }),
      ),
    })),
  );
}

function pickerSearch(ctx: Ctx, opts: PickerOptions) {
  const { picker } = ctx.state;
  return VStack(
    { gap: 12 },
    h(
      'div',
      { class: 'wf-stack wf-stack--row', style: { gap: 8 }, onKeydown: (e: KeyboardEvent) => searchOnEnter(ctx, e, opts.refresh) },
      h('div', { style: { flex: 1 } }, SearchInput({ name: 'pickerQuery', value: picker.query, placeholder: 'Tìm công dân theo họ tên, CCCD hoặc SĐT' })),
      Button('Tìm', { onClick: (e) => searchFromPicker(ctx, e, opts.refresh) }),
    ),
    picker.searched && pickerResults(ctx, opts),
    !picker.creating && HStack({}, Button('Thêm công dân mới', { variant: 'ghost', icon: 'plus', onClick: (e) => updatePicker(ctx, e, { creating: true, selectedId: undefined }, opts.refresh) })),
  );
}

function duplicateAlert(ctx: Ctx, opts: PickerOptions) {
  const duplicate = citizenById(ctx.state, ctx.state.picker.duplicateId);
  if (!duplicate) return null;
  return Alert(`Đã có công dân ${duplicate.name} với CCCD ${duplicate.idNo} trong hệ thống.`, {
    tone: 'warning',
    action: Button('Dùng dữ liệu có sẵn', { size: 'sm', onClick: (e) => updatePicker(ctx, e, { selectedId: duplicate.id, creating: false, duplicateId: undefined }, opts.refresh) }),
  });
}

function newCitizenFields(ctx: Ctx, opts: PickerOptions) {
  const { errors } = ctx.state;
  return VStack(
    { gap: 12 },
    Text('Công dân mới', { strong: true }),
    duplicateAlert(ctx, opts),
    Grid(
      2,
      {},
      Input({ label: 'Họ tên', name: 'cName', required: true, value: draftValue(ctx, CITIZEN_DEFAULTS, 'cName'), error: errors.cName }),
      Input({ label: 'CCCD', name: 'cIdNo', required: true, value: draftValue(ctx, CITIZEN_DEFAULTS, 'cIdNo'), error: errors.cIdNo }),
      Input({ label: 'Ngày sinh', name: 'cBirth', value: draftValue(ctx, CITIZEN_DEFAULTS, 'cBirth') }),
      Input({ label: 'SĐT', name: 'cPhone', type: 'tel', required: true, value: draftValue(ctx, CITIZEN_DEFAULTS, 'cPhone'), error: errors.cPhone }),
    ),
    Input({ label: 'Địa chỉ', name: 'cAddress', required: true, value: draftValue(ctx, CITIZEN_DEFAULTS, 'cAddress'), error: errors.cAddress }),
    HStack({}, Button('Hủy thêm mới', { variant: 'ghost', size: 'sm', onClick: (e) => updatePicker(ctx, e, { creating: false, duplicateId: undefined }, opts.refresh) })),
  );
}

function selectedCitizen(ctx: Ctx, citizen: Citizen, opts: PickerOptions) {
  return VStack(
    { gap: 8 },
    HStack(
      { justify: 'between' },
      HStack({ gap: 8 }, Text(citizen.name, { strong: true }), Badge('Công dân có sẵn'), memberBadge(ctx.state, citizen.id)),
      Link('Đổi', () => clearSelection(ctx, opts.refresh)),
    ),
    KeyValue([
      ['CCCD', citizen.idNo],
      ['Ngày sinh', citizen.birthDate],
      ['SĐT', citizen.phone],
      ['Địa chỉ', citizen.address],
    ]),
  );
}

function citizenPicker(ctx: Ctx, opts: PickerOptions) {
  const selected = citizenById(ctx.state, ctx.state.picker.selectedId);
  const body = selected ? selectedCitizen(ctx, selected, opts) : VStack({ gap: 16 }, pickerSearch(ctx, opts), ctx.state.picker.creating && newCitizenFields(ctx, opts));
  return Card({ title: opts.title }, h('div', { dataset: { picker: '' } }, body));
}

function formErrorAlert(ctx: Ctx) {
  return ctx.state.formError ? Alert(ctx.state.formError, { tone: 'danger' }) : null;
}

const MEMBER_COLUMNS = (state: State): Column<Member>[] => [
  { key: 'code', label: 'Mã xã viên', width: '110px' },
  { key: 'name', label: 'Họ tên', render: (m) => citizenById(state, m.citizenId)?.name ?? '' },
  { key: 'idNo', label: 'CCCD', render: (m) => citizenById(state, m.citizenId)?.idNo ?? '' },
  { key: 'phone', label: 'SĐT', render: (m) => citizenById(state, m.citizenId)?.phone ?? '' },
  { key: 'joinDate', label: 'Ngày gia nhập' },
  { key: 'capital', label: 'Vốn góp (đ)', render: (m) => formatNumber(m.capital), align: 'right' },
  { key: 'household', label: 'Hộ trồng trọt', render: (m) => householdOfHead(state, m.citizenId)?.code ?? '—' },
];

function membersScreen(ctx: Ctx): Child {
  const { members } = ctx.state;
  return shell(
    ctx,
    'xa-vien',
    PageHeader({
      title: 'Xã viên',
      subtitle: 'Xã viên hợp tác xã và vốn góp',
      actions: Button('Thêm xã viên', { variant: 'primary', icon: 'plus', onClick: () => openScreen(ctx, 'member-new', 'Phong') }),
    }),
    Grid(
      3,
      {},
      Stat('Xã viên', members.length),
      Stat('Tổng vốn góp', formatVnd(members.reduce((total, m) => total + m.capital, 0))),
      Stat('Có hộ trồng trọt', members.filter((m) => householdOfHead(ctx.state, m.citizenId)).length),
    ),
    Table<Member>({
      columns: MEMBER_COLUMNS(ctx.state),
      rows: members,
      onRowClick: () => ctx.toast(OUT_OF_JOURNEY),
      empty: EmptyState({
        title: 'Chưa có xã viên',
        text: 'Thêm xã viên để quản lý vốn góp và liên kết hộ trồng trọt.',
        icon: 'users',
        action: Button('Thêm xã viên', { variant: 'primary', icon: 'plus', onClick: () => openScreen(ctx, 'member-new', 'Phong') }),
      }),
    }),
  );
}

function memberNewScreen(ctx: Ctx): Child {
  const { errors } = ctx.state;
  return shell(
    ctx,
    'xa-vien',
    PageHeader({ title: 'Thêm xã viên', breadcrumb: [{ label: 'Xã viên', onClick: () => ctx.go('members') }, { label: 'Thêm xã viên' }] }),
    Form(
      (v) => saveMember(ctx, v),
      formErrorAlert(ctx),
      citizenPicker(ctx, { title: 'Công dân', refresh: () => undefined }),
      Card(
        { title: 'Thông tin xã viên' },
        Grid(
          3,
          {},
          Input({ label: 'Mã xã viên', name: 'memberCode', required: true, value: draftValue(ctx, MEMBER_DEFAULTS, 'memberCode'), error: errors.memberCode }),
          Input({ label: 'Ngày gia nhập', name: 'joinDate', value: draftValue(ctx, MEMBER_DEFAULTS, 'joinDate') }),
          Input({ label: 'Vốn góp (đ)', name: 'capital', value: draftValue(ctx, MEMBER_DEFAULTS, 'capital') }),
        ),
      ),
      formActions(() => ctx.go('members'), 'Lưu xã viên'),
    ),
  );
}

function memberCell(state: State, household: HouseholdRecord) {
  return memberOf(state, household.headId)?.code ?? '—';
}

const HOUSEHOLD_COLUMNS = (state: State): Column<HouseholdRecord>[] => [
  { key: 'code', label: 'Mã hộ', width: '90px' },
  { key: 'head', label: 'Chủ hộ', render: (hh) => headOf(state, hh).name },
  { key: 'member', label: 'Xã viên', render: (hh) => memberCell(state, hh) },
  { key: 'phone', label: 'SĐT', render: (hh) => headOf(state, hh).phone },
  { key: 'plots', label: 'Thửa', render: (hh) => String(hh.plots.length), align: 'right' },
  { key: 'area', label: 'Diện tích (ha)', render: (hh) => formatNumber(sumArea(hh.plots)), align: 'right' },
  { key: 'location', label: 'Định vị', render: (hh) => (allLocated(hh.plots) ? '✓' : Badge('Chưa định vị', 'warning')) },
  { key: 'farm', label: 'Farm app', render: (hh) => Badge(hh.farm, FARM_TONE[hh.farm]) },
];

function filterHouseholds(state: State) {
  const query = state.search.trim().toLowerCase();
  return state.households.filter((hh) => `${headOf(state, hh).name} ${hh.code} ${headOf(state, hh).phone}`.toLowerCase().includes(query));
}

function householdStats(households: HouseholdRecord[]) {
  const plots = households.flatMap((hh) => hh.plots);
  return Grid(
    4,
    {},
    Stat('Hộ trồng trọt', households.length),
    Stat('Thửa vườn', plots.length),
    Stat('Diện tích (ha)', formatNumber(sumArea(plots))),
    Stat('Đã mời Farm app', households.filter((hh) => hh.farm !== 'Chưa mời').length),
  );
}

function householdActions(ctx: Ctx) {
  return [
    Button('Nhập từ Excel', { icon: 'upload', onClick: () => ctx.go('import', { fileChosen: false }) }),
    Button('Thêm hộ', { variant: 'primary', icon: 'plus', onClick: () => openScreen(ctx, 'household-new', 'Phong') }),
  ];
}

function householdsEmptyState(ctx: Ctx) {
  if (ctx.state.households.length > 0) return EmptyState({ title: 'Không tìm thấy hộ', text: 'Thử tìm theo tên chủ hộ, mã hộ hoặc SĐT khác.', icon: 'search' });
  return EmptyState({ title: 'Chưa có hộ trồng trọt', text: 'Thêm từng hộ hoặc nhập danh sách từ Excel.', icon: 'leaf', action: HStack({}, ...householdActions(ctx).reverse()) });
}

function householdsScreen(ctx: Ctx): Child {
  return shell(
    ctx,
    'ho',
    PageHeader({ title: 'Hộ trồng trọt', subtitle: 'Hộ sản xuất, thành viên và thửa vườn', actions: householdActions(ctx) }),
    householdStats(ctx.state.households),
    Form((v) => ctx.set({ search: text(v, 'q') }), SearchInput({ name: 'q', value: ctx.state.search, placeholder: 'Tìm theo tên chủ hộ, mã hộ, SĐT' })),
    Table<HouseholdRecord>({
      columns: HOUSEHOLD_COLUMNS(ctx.state),
      rows: filterHouseholds(ctx.state),
      onRowClick: (hh) => ctx.go('household-detail', { currentCode: hh.code, tab: 'members' }),
      empty: householdsEmptyState(ctx),
    }),
  );
}

function headMemberText(ctx: Ctx) {
  const selected = ctx.state.picker.selectedId;
  if (!selected) return null;
  const member = memberOf(ctx.state, selected);
  return Text(member ? `Chủ hộ là xã viên ${member.code}.` : `Chủ hộ ${NOT_MEMBER.toLowerCase()}.`, { muted: true });
}

function householdNewScreen(ctx: Ctx): Child {
  const head = citizenById(ctx.state, ctx.state.picker.selectedId);
  return shell(
    ctx,
    'ho',
    PageHeader({ title: 'Thêm hộ trồng trọt', breadcrumb: [{ label: 'Hộ trồng trọt', onClick: () => ctx.go('households') }, { label: 'Thêm hộ' }] }),
    Form(
      (v) => saveHousehold(ctx, v),
      formErrorAlert(ctx),
      citizenPicker(ctx, { title: 'Chủ hộ', refresh: () => undefined }),
      headMemberText(ctx),
      Card(
        { title: 'Hộ trồng trọt' },
        Grid(
          2,
          {},
          Input({ label: 'Mã hộ', value: nextHouseholdCode(ctx.state.households), disabled: true }),
          Input({ label: 'Địa chỉ sản xuất', name: 'address', value: ctx.state.draft.address ?? head?.address ?? '' }),
        ),
      ),
      formActions(() => ctx.go('households'), 'Lưu hộ'),
    ),
  );
}

interface PersonRow extends Record<string, unknown> {
  name: string;
  relation: string;
  birthYear: string;
  phone: string;
}

const PERSON_COLUMNS: Column<PersonRow>[] = [
  { key: 'name', label: 'Họ tên' },
  { key: 'relation', label: 'Quan hệ' },
  { key: 'birthYear', label: 'Năm sinh' },
  { key: 'phone', label: 'SĐT' },
];

function personRows(state: State, household: HouseholdRecord): PersonRow[] {
  const head = headOf(state, household);
  const people = household.people.map((p) => ({ citizen: citizenById(state, p.citizenId), relation: p.relation }));
  return [
    { name: head.name, relation: 'Chủ hộ', birthYear: birthYear(head), phone: head.phone },
    ...people.map((p) => ({ name: p.citizen?.name ?? '', relation: p.relation, birthYear: birthYear(p.citizen), phone: p.citizen?.phone ?? '' })),
  ];
}

const PLOT_COLUMNS: Column<PlotRecord>[] = [
  { key: 'name', label: 'Tên' },
  { key: 'areaHa', label: 'Diện tích (ha)', render: (p) => formatNumber(p.areaHa), align: 'right' },
  { key: 'crop', label: 'Cây trồng' },
  { key: 'variety', label: 'Giống' },
  { key: 'trees', label: 'Số cây', render: (p) => formatNumber(p.trees), align: 'right' },
  { key: 'gps', label: 'Định vị tọa độ', render: (p) => (p.located ? (p.gps ?? '✓') : Badge('Chưa định vị', 'warning')) },
];

function membersTab(ctx: Ctx, household: HouseholdRecord) {
  return VStack(
    {},
    HStack({ justify: 'end' }, Button('Thêm người', { icon: 'plus', onClick: () => startPersonModal(ctx) })),
    Table<PersonRow>({ columns: PERSON_COLUMNS, rows: personRows(ctx.state, household) }),
  );
}

function plotsTab(ctx: Ctx, household: HouseholdRecord) {
  return VStack(
    {},
    HStack({ justify: 'end' }, Button('Thêm thửa', { icon: 'plus', onClick: () => openScreen(ctx, 'plot-new') })),
    Table<PlotRecord>({ columns: PLOT_COLUMNS, rows: household.plots, empty: EmptyState({ title: 'Chưa có thửa vườn', text: 'Thêm thửa đầu tiên của hộ.', icon: 'map' }) }),
    Placeholder('Định vị thửa vườn', { icon: 'map', height: 240 }),
  );
}

function farmTab(ctx: Ctx, household: HouseholdRecord) {
  const invited = household.farm !== 'Chưa mời';
  const warn = !invited && !household.plots.some((p) => p.located);
  return VStack(
    {},
    KeyValue([
      ['SĐT', household.invitePhone ?? headOf(ctx.state, household).phone],
      ['Vai trò', FARM_ROLE],
      ['Trạng thái', Badge(household.farm, FARM_TONE[household.farm])],
    ]),
    warn && Alert(NO_LOCATED_PLOT, { tone: 'warning' }),
    invited
      ? Button('Gửi lại', { icon: 'refresh', onClick: () => ctx.toast('Đã gửi lại lời mời') })
      : Button('Mời vào Farm app', { variant: 'primary', icon: 'mail', onClick: () => ctx.openModal((close) => inviteModal(ctx, close)) }),
  );
}

function detailTabContent(ctx: Ctx, household: HouseholdRecord) {
  if (ctx.state.tab === 'plots') return plotsTab(ctx, household);
  if (ctx.state.tab === 'farm') return farmTab(ctx, household);
  return membersTab(ctx, household);
}

function householdDetailScreen(ctx: Ctx): Child {
  const household = currentHousehold(ctx);
  const head = headOf(ctx.state, household);
  const member = memberOf(ctx.state, household.headId);
  return shell(
    ctx,
    'ho',
    PageHeader({
      title: `Hộ ${head.name}`,
      breadcrumb: [{ label: 'Hộ trồng trọt', onClick: () => ctx.go('households') }, { label: household.code }],
      actions: [Badge(member ? `Xã viên ${member.code}` : NOT_MEMBER, member ? 'primary' : 'neutral'), Button('Sửa', { icon: 'edit', onClick: () => ctx.toast(OUT_OF_JOURNEY) })],
    }),
    Card(
      {},
      KeyValue([
        ['Chủ hộ', head.name],
        ['CCCD', head.idNo],
        ['SĐT', head.phone],
        ['Địa chỉ sản xuất', household.address],
      ]),
    ),
    Tabs({
      tabs: [
        { id: 'members', label: `Thành viên (${household.people.length + 1})` },
        { id: 'plots', label: `Thửa vườn (${household.plots.length})` },
        { id: 'farm', label: 'Farm app' },
      ],
      active: ctx.state.tab,
      onChange: (id) => ctx.set({ tab: id as Tab }),
    }),
    detailTabContent(ctx, household),
  );
}

function personModal(ctx: Ctx, close: () => void) {
  return Modal({
    title: 'Thêm người vào hộ',
    onClose: close,
    body: Form(
      (v) => savePerson(ctx, close, v),
      formErrorAlert(ctx),
      citizenPicker(ctx, { title: 'Công dân', refresh: () => openPersonModal(ctx) }),
      Select({ label: 'Quan hệ', name: 'relation', options: RELATIONS, value: ctx.state.draft.relation ?? 'Vợ' }),
      formActions(close, 'Thêm'),
    ),
  });
}

function inviteModal(ctx: Ctx, close: () => void) {
  const rows = personRows(ctx.state, currentHousehold(ctx)).filter((p) => p.phone);
  return Modal({
    title: 'Mời vào Farm app',
    onClose: close,
    body: Form(
      (v) => sendInvitation(ctx, close, v),
      Select({ label: 'Người dùng', name: 'phone', options: rows.map((p) => ({ value: p.phone, label: `${p.name} · ${p.phone}` })), value: rows[0]?.phone }),
      Select({ label: 'Kênh', name: 'channel', options: CHANNELS, value: CHANNELS[0] }),
      Text(`Vai trò: ${FARM_ROLE}`, { muted: true }),
      formActions(close, 'Gửi lời mời'),
    ),
  });
}

function plotFormFields(ctx: Ctx) {
  const { errors } = ctx.state;
  const value = (name: string) => draftValue(ctx, PLOT_DEFAULTS, name);
  return Grid(
    2,
    {},
    Input({ label: 'Tên thửa', name: 'name', required: true, value: value('name'), error: errors.name }),
    Input({ label: 'Số thửa / tờ bản đồ', name: 'parcel', value: value('parcel') }),
    Input({ label: 'Diện tích (ha)', name: 'area', required: true, value: value('area'), error: errors.area }),
    Select({ label: 'Cây trồng', name: 'crop', required: true, options: CROPS, value: value('crop') }),
    Select({ label: 'Giống', name: 'variety', options: VARIETIES, value: value('variety') }),
    Input({ label: 'Số cây', name: 'trees', value: value('trees') }),
    Input({ label: 'Năm trồng', name: 'plantedYear', value: value('plantedYear') }),
    Input({ label: 'Định vị tọa độ (vĩ độ, kinh độ)', name: 'gps', required: true, value: value('gps'), error: errors.gps }),
  );
}

function plotMap(ctx: Ctx) {
  return VStack(
    {},
    Placeholder(ctx.state.boundary ? BOUNDARY_LABEL : 'Định vị thửa vườn', { icon: 'map', height: 320 }),
    Button('Vẽ ranh giới (không bắt buộc)', { variant: 'ghost', icon: 'edit', onClick: (e) => drawBoundary(ctx, e) }),
  );
}

function plotNewScreen(ctx: Ctx): Child {
  const household = currentHousehold(ctx);
  return shell(
    ctx,
    'ho',
    PageHeader({
      title: 'Thêm thửa vườn',
      breadcrumb: [
        { label: 'Hộ trồng trọt', onClick: () => ctx.go('households') },
        { label: household.code, onClick: () => backToDetail(ctx, 'plots') },
        { label: 'Thêm thửa' },
      ],
    }),
    Form((v) => savePlot(ctx, v), Grid(2, {}, Card({}, plotFormFields(ctx)), Card({}, plotMap(ctx))), formActions(() => backToDetail(ctx, 'plots'), 'Lưu thửa')),
  );
}

const IMPORT_COLUMNS: Column<ImportRow>[] = [
  { key: 'line', label: 'Dòng', width: '60px' },
  { key: 'name', label: 'Chủ hộ' },
  { key: 'idNo', label: 'CCCD' },
  { key: 'phone', label: 'SĐT' },
  { key: 'plotName', label: 'Thửa', render: (r) => r.plot.name },
  { key: 'area', label: 'Diện tích (ha)', render: (r) => formatNumber(r.plot.areaHa), align: 'right' },
  { key: 'citizen', label: 'Công dân', render: (r) => (r.citizen ? Badge('Đã có', 'primary') : Badge('Mới')) },
  { key: 'result', label: 'Kết quả', render: (r) => (r.error ? Badge(`Lỗi: ${r.error}`, 'danger') : Badge('Hợp lệ', 'success')) },
];

const IMPORT_VALID = IMPORT_ROWS.filter((row) => !row.error).length;
const IMPORT_MATCHED = IMPORT_ROWS.filter((row) => !row.error && row.citizen).length;

function importUploadCard(ctx: Ctx) {
  const label = ctx.state.fileChosen ? `${IMPORT_FILE} · ${IMPORT_ROWS.length} dòng` : 'Chưa chọn tệp';
  return Card(
    {},
    VStack(
      {},
      HStack({}, Text('Dùng mẫu của Smartagri: Họ và tên, CCCD, SĐT, Thửa, Diện tích, Định vị tọa độ.'), Link('Tải tệp mẫu (.xlsx)', () => ctx.toast('Đã tải tệp mẫu'))),
      Placeholder(label, { icon: 'upload', outlined: true, height: 100 }),
      HStack({}, Button('Chọn tệp', { icon: 'file', onClick: () => ctx.set({ fileChosen: true }) })),
    ),
  );
}

function importPreview() {
  return VStack(
    {},
    Table<ImportRow>({ columns: IMPORT_COLUMNS, rows: IMPORT_ROWS }),
    Alert(`${IMPORT_VALID} dòng hợp lệ (${IMPORT_MATCHED} khớp công dân có sẵn), ${IMPORT_ROWS.length - IMPORT_VALID} dòng lỗi. Dòng lỗi sẽ không được nhập.`, { tone: 'warning' }),
  );
}

function importScreen(ctx: Ctx): Child {
  const chosen = ctx.state.fileChosen;
  return shell(
    ctx,
    'ho',
    PageHeader({ title: 'Nhập hộ trồng trọt từ Excel', breadcrumb: [{ label: 'Hộ trồng trọt', onClick: () => ctx.go('households') }, { label: 'Nhập từ Excel' }] }),
    Stepper(['Tải tệp', 'Kiểm tra', 'Nhập'], chosen ? 1 : 0),
    importUploadCard(ctx),
    chosen && importPreview(),
    HStack(
      { justify: 'end' },
      Button('Hủy', { onClick: () => ctx.go('households') }),
      Button(`Nhập ${IMPORT_VALID} dòng hợp lệ`, { variant: 'primary', disabled: !chosen, onClick: () => importValidRows(ctx) }),
    ),
  );
}

const journey: Journey<State> = {
  id: 'CA-02',
  name: 'Enroll members, households and plots',
  persona: 'Cooperative administrator',
  goal: "The cooperative's members and farming households are in the system, each household with its plots located by GPS, ready to be linked to a growing area.",
  device: 'desktop',
  initialState: {
    user: PEOPLE.admin.name,
    citizens: CITIZENS,
    members: [],
    households: [],
    tab: 'members',
    search: '',
    draft: {},
    errors: {},
    picker: freshPicker('Phong'),
    boundary: false,
    fileChosen: false,
  },

  steps: [
    {
      screen: 'members',
      label: 'Open members',
      note: 'Opens Xã viên and clicks Thêm xã viên in the empty state → the New member form opens.',
    },
    {
      screen: 'member-new',
      label: 'Add the member',
      note: 'Searches the citizen registry for "Phong" (Tìm) → no match; Thêm công dân mới, fills in the citizen and the member details; Lưu xã viên → citizen CD-0006 and member XV-018 are created.\nA2: type CCCD 082182006731 → duplicate warning, Dùng dữ liệu có sẵn. A3: clear SĐT → inline error. A7: Hủy.',
      state: { picker: freshPicker('Phong'), draft: {}, errors: {} },
    },
    {
      screen: 'households',
      label: 'Open households',
      note: 'Opens Hộ trồng trọt (right below Xã viên) and clicks Thêm hộ → the New household form opens.\nA1: Nhập từ Excel → Chọn tệp → Nhập 4 dòng hợp lệ.',
      state: { citizens: CITIZENS_WITH_PHONG, members: [MEMBER_PHONG] },
    },
    {
      screen: 'household-new',
      label: 'Add the household',
      note: 'Searches "Phong" → picks Nguyễn Thái Phong (Xã viên XV-018) as head; Lưu hộ → household HO-001 is created and its detail opens.\nA4: search "Tâm" and choose Võ Văn Tâm → "Chủ hộ không phải xã viên."',
      state: { picker: freshPicker('Phong'), draft: {}, errors: {} },
    },
    {
      screen: 'household-detail',
      label: 'Add people',
      note: 'Thêm người → searches "Thu", picks the existing citizen Lê Thị Thu, relation Vợ; Thêm → linked to the household, toast.\nA6: open tab Farm app now → warning, invitation still possible.',
      state: { households: [HOUSEHOLD_CREATED], currentCode: 'HO-001', tab: 'members', picker: freshPicker('Thu') },
    },
    {
      screen: 'plot-new',
      label: 'Add a plot',
      note: 'From tab Thửa vườn, Thêm thửa; enters name, area, crop, variety, trees and GPS coordinates; Lưu thửa → the plot is listed with its location.\nA5: clear Định vị tọa độ → inline error.',
      state: { households: [HOUSEHOLD_WITH_SPOUSE], currentCode: 'HO-001', tab: 'plots', draft: {}, errors: {}, boundary: false },
    },
    {
      screen: 'household-detail',
      label: 'Invite to Farm app',
      note: 'On tab Farm app, Mời vào Farm app, checks the phone and channel; Gửi lời mời → Đã mời with the farmer role, toast.',
      state: { households: [HOUSEHOLD_WITH_PLOT], currentCode: 'HO-001', tab: 'farm' },
    },
    {
      screen: 'households',
      label: 'Check the list',
      note: 'Clicks breadcrumb Hộ trồng trọt → HO-001, Nguyễn Thái Phong, Xã viên XV-018, 1 thửa, 0,7 ha, located, Farm app Đã mời.',
      state: { households: [HOUSEHOLD_INVITED], currentCode: 'HO-001', tab: 'farm', search: '', fileChosen: false },
    },
  ],

  screens: {
    members: membersScreen,
    'member-new': memberNewScreen,
    households: householdsScreen,
    'household-new': householdNewScreen,
    'household-detail': householdDetailScreen,
    'plot-new': plotNewScreen,
    import: importScreen,
  },
};

const meta: Meta<{ step: number }> = {
  title: 'JOURNEYS/Cooperative Onboarding/CA-02 Enroll members, households and plots',
  args: { step: 1 },
  argTypes: { step: { control: { type: 'range', min: 1, max: journey.steps.length, step: 1 } } },
};
export default meta;

export const Prototype: StoryObj<{ step: number }> = {
  name: 'CA-02 Enroll members, households and plots',
  render: (args) => createPrototype(journey, { step: args.step }),
};
