import type { Meta, StoryObj } from '@storybook/html-vite';
import {
  createPrototype,
  type Journey,
  type ScreenContext,
  type Child,
  type Column,
  type Tone,
  Alert,
  Badge,
  Button,
  Card,
  Checkbox,
  EmptyState,
  Form,
  Grid,
  HStack,
  Icon,
  Input,
  KeyValue,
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
  h,
} from '../src';
import { adminShell, OUT_OF_JOURNEY } from '../src/apps/admin';
import { PEOPLE } from '../src/data/cooperative';
import { HOUSEHOLDS, PLOTS, householdHead, sumArea, type Plot } from '../src/data/households';
import { DOSSIER_SECTIONS, DUPLICATE_AREA_CODE, GROWING_AREA, PENDING_AREA } from '../src/data/cultivation';
import { formatHa, formatNumber } from '../src/data/format';

type Ctx = ScreenContext<State>;
type Kind = 'registered' | 'unregistered';
type AreaStatus = 'Đang hoạt động' | 'Nháp' | 'Chờ duyệt';
type TabId = 'overview' | 'plots' | 'docs' | 'seasons';
type ListTab = 'active' | 'unregistered';
type DocKey = 'certificate' | 'application' | 'photos' | 'storage';
type Values = Record<string, string>;

interface AreaInfo {
  code: string;
  issuedOn: string;
  validUntil: string;
  issuer: string;
  nameVi: string;
  nameEn: string;
  addressVi: string;
  addressEn: string;
  crop: string;
  exportVarieties: string;
  market: string;
  owner: string;
  packing: string;
  packingKm: string;
  storage: string;
}

interface AreaDraft {
  kind: Kind;
  info: AreaInfo;
  plotIds: string[];
  docs: Record<DocKey, boolean>;
}

interface Area extends AreaDraft, Record<string, unknown> {
  id: string;
  status: AreaStatus;
  dossierComplete?: boolean;
  submittedOn?: string;
  submittedTo?: string;
}

interface InfoErrors {
  code?: string;
  validUntil?: string;
}

interface Flow {
  draft: AreaDraft;
  infoErrors: InfoErrors;
  plotsError: boolean;
  docsError: boolean;
  plotFilter: string;
}

interface State extends Flow {
  areas: Area[];
  currentId?: string;
  tab: TabId;
  listTab: ListTab;
}

const ACTIVE: AreaStatus = 'Đang hoạt động';
const DRAFT: AreaStatus = 'Nháp';
const PENDING: AreaStatus = 'Chờ duyệt';
const STATUS_TONE: Record<AreaStatus, Tone> = { 'Đang hoạt động': 'success', Nháp: 'neutral', 'Chờ duyệt': 'warning' };
const CERTIFICATE_SIZE = '1,2 MB';
const PHOTO_FILES = ['flycam-01.jpg', 'flycam-02.jpg'];
const STORAGE_FILE = 'kho-vat-tu.jpg';
const APPLICATION_FILE = 'Don-de-nghi-cap-ma-so.pdf';
const WIZARD_STEPS = ['Thông tin vùng trồng', 'Hộ & định vị', 'Tài liệu'];
const DUPLICATE_MESSAGE = 'Mã vùng trồng đã tồn tại trong HTX.';
const CERTIFICATE_REQUIRED = 'Cần giấy chứng nhận để kích hoạt mã.';
const LOCATED_PLOT_IDS = PLOTS.filter((p) => p.located).map((p) => p.id);
const OWNERS = HOUSEHOLDS.map((hh) => hh.head);
const TODAY = '09/12/2026';

const EXTRA_HEADS: Record<string, string> = { 'HO-007': 'Phan Văn Hiếu', 'HO-008': 'Ngô Thị Lan', 'HO-009': 'Trương Văn Bảy' };

const PENDING_PLOTS: Plot[] = [
  { id: 'HO-007-1', householdCode: 'HO-007', name: 'Vườn 1', areaHa: 0.8, crop: 'Sầu riêng', variety: 'Ri 6', trees: 150, located: true, gps: '10.3912, 106.0641' },
  { id: 'HO-008-1', householdCode: 'HO-008', name: 'Vườn 1', areaHa: 0.9, crop: 'Sầu riêng', variety: 'Dona', trees: 170, located: true, gps: '10.3925, 106.0656' },
  { id: 'HO-009-1', householdCode: 'HO-009', name: 'Vườn 1', areaHa: 0.7, crop: 'Sầu riêng', variety: 'Ri 6', trees: 130, located: true, gps: '10.3904, 106.0632' },
];

const ALL_PLOTS = [...PLOTS, ...PENDING_PLOTS];

const ISSUED = { code: PENDING_AREA.issuedCode, issuedOn: '05/12/2026', validUntil: '05/12/2029' };

const DETAIL_TABS: { id: TabId; label: string }[] = [
  { id: 'overview', label: 'Tổng quan' },
  { id: 'plots', label: 'Hộ & định vị' },
  { id: 'docs', label: 'Tài liệu' },
  { id: 'seasons', label: 'Mùa vụ' },
];

const NO_DOCS: Record<DocKey, boolean> = { certificate: false, application: false, photos: false, storage: false };

function baseInfo(): AreaInfo {
  return {
    code: GROWING_AREA.code,
    issuedOn: GROWING_AREA.issuedOn,
    validUntil: GROWING_AREA.validUntil,
    issuer: GROWING_AREA.issuer,
    nameVi: GROWING_AREA.nameVi,
    nameEn: GROWING_AREA.nameEn,
    addressVi: GROWING_AREA.addressVi,
    addressEn: GROWING_AREA.addressEn,
    crop: GROWING_AREA.crop,
    exportVarieties: GROWING_AREA.exportVarieties,
    market: GROWING_AREA.markets[0]!,
    owner: GROWING_AREA.owner,
    packing: GROWING_AREA.packingFacilities[0]!,
    packingKm: String(GROWING_AREA.packingDistanceKm),
    storage: GROWING_AREA.storage,
  };
}

function unregisteredInfo(): AreaInfo {
  return { ...baseInfo(), code: '', issuedOn: '', validUntil: '', issuer: '', nameVi: 'VÙNG TRỒNG SẦU RIÊNG MỸ PHÚ 03', nameEn: "MY PHU 03 DURIAN'S ORCHARD" };
}

function newDraft(kind: Kind): AreaDraft {
  return { kind, info: kind === 'registered' ? baseInfo() : unregisteredInfo(), plotIds: [...LOCATED_PLOT_IDS], docs: { ...NO_DOCS } };
}

function newFlow(kind: Kind = 'registered'): Flow {
  return { draft: newDraft(kind), infoErrors: {}, plotsError: false, docsError: false, plotFilter: '' };
}

function registeredArea(): Area {
  return { ...newDraft('registered'), id: GROWING_AREA.code, docs: { certificate: true, application: false, photos: true, storage: true }, status: ACTIVE };
}

function pendingArea(): Area {
  return {
    kind: 'unregistered',
    id: 'CDK-02',
    info: { ...unregisteredInfo(), nameVi: PENDING_AREA.nameVi, nameEn: PENDING_AREA.nameEn, owner: 'Phan Văn Hiếu' },
    plotIds: PENDING_PLOTS.map((p) => p.id),
    docs: { certificate: false, application: true, photos: true, storage: true },
    status: PENDING,
    dossierComplete: true,
    submittedOn: PENDING_AREA.submittedOn,
    submittedTo: GROWING_AREA.issuer,
  };
}

function headName(code: string) {
  return EXTRA_HEADS[code] ?? householdHead(code);
}

function parseDate(text: string) {
  const [day, month, year] = text.split('/').map(Number);
  return new Date(year!, month! - 1, day).getTime();
}

function validateInfo(areas: Area[], draft: AreaDraft): InfoErrors {
  const errors: InfoErrors = {};
  if (draft.kind === 'unregistered') return errors;
  const { info } = draft;
  if (info.code === DUPLICATE_AREA_CODE || areas.some((a) => a.info.code === info.code)) errors.code = DUPLICATE_MESSAGE;
  if (parseDate(info.validUntil) <= parseDate(info.issuedOn)) errors.validUntil = 'Hiệu lực đến phải sau Ngày cấp.';
  return errors;
}

function areaPlots(area: AreaDraft) {
  return ALL_PLOTS.filter((p) => area.plotIds.includes(p.id));
}

function householdCount(plots: Plot[]) {
  return new Set(plots.map((p) => p.householdCode)).size;
}

function currentArea(ctx: Ctx) {
  return ctx.state.areas.find((a) => a.id === ctx.state.currentId)!;
}

function isActive(area: Area) {
  return area.status === ACTIVE;
}

function certificateFile(code: string) {
  return `GCN-${code}.pdf`;
}

function dossierChecks(area: Area): boolean[] {
  if (area.dossierComplete) return DOSSIER_SECTIONS.map(() => true);
  const done = [area.plotIds.length > 0, area.docs.photos, area.docs.storage];
  return DOSSIER_SECTIONS.map((_, index) => done[index] ?? false);
}

function dossierProgress(area: Area) {
  const checks = dossierChecks(area);
  return `${checks.filter(Boolean).length}/${checks.length}`;
}

function replaceArea(areas: Area[], updated: Area) {
  return areas.map((a) => (a.id === updated.id ? updated : a));
}

function nextUnregisteredId(areas: Area[]) {
  return `CDK-${String(areas.filter((a) => a.id.startsWith('CDK-')).length + 2).padStart(2, '0')}`;
}

function statusBadge(area: Area) {
  return Badge(area.status, STATUS_TONE[area.status]);
}

function areaShell(ctx: Ctx, ...content: Child[]) {
  return adminShell(ctx, { active: 'vung-trong', user: PEOPLE.officer.name, routes: { 'vung-trong': 'areas' } }, ...content);
}

function notInJourney(ctx: Ctx) {
  ctx.toast(OUT_OF_JOURNEY);
}

function startWizard(ctx: Ctx, kind: Kind, close: () => void) {
  close();
  ctx.go('area-info', newFlow(kind));
}

function openKindModal(ctx: Ctx) {
  ctx.openModal((close) => kindModal(ctx, close));
}

function openArea(ctx: Ctx, area: Area) {
  ctx.go('area-detail', { currentId: area.id, tab: 'overview' });
}

function cancelWizard(ctx: Ctx) {
  ctx.go('areas', newFlow());
}

function submitInfo(ctx: Ctx, values: Values) {
  const draft = { ...ctx.state.draft, info: { ...ctx.state.draft.info, ...values } };
  const infoErrors = validateInfo(ctx.state.areas, draft);
  if (Object.keys(infoErrors).length > 0) ctx.set({ draft, infoErrors });
  else ctx.go('area-plots', { draft, infoErrors: {} });
}

function setPlotIds(ctx: Ctx, plotIds: string[]) {
  ctx.set({ draft: { ...ctx.state.draft, plotIds }, plotsError: false });
}

function togglePlot(ctx: Ctx, plot: Plot) {
  if (!plot.located) {
    ctx.toast('Thửa chưa có vị trí, không thể đưa vào vùng trồng');
    return;
  }
  const { plotIds } = ctx.state.draft;
  setPlotIds(ctx, plotIds.includes(plot.id) ? plotIds.filter((id) => id !== plot.id) : [...plotIds, plot.id]);
}

function continueToDocs(ctx: Ctx) {
  if (ctx.state.draft.plotIds.length === 0) ctx.set({ plotsError: true });
  else ctx.go('area-docs', { plotsError: false });
}

function upload(ctx: Ctx, key: DocKey) {
  ctx.set({ draft: { ...ctx.state.draft, docs: { ...ctx.state.draft.docs, [key]: true } }, docsError: false });
  ctx.toast('Đã tải lên');
}

function saveRegistered(ctx: Ctx) {
  const { draft } = ctx.state;
  if (!draft.docs.certificate) {
    ctx.set({ docsError: true });
    return;
  }
  const area: Area = { ...draft, id: draft.info.code, status: ACTIVE };
  ctx.go('area-detail', { ...newFlow(), areas: [...ctx.state.areas, area], currentId: area.id, tab: 'overview', listTab: 'active' });
  ctx.toast(`Đã thêm vùng trồng ${area.info.code}`, 'success');
}

function saveUnregistered(ctx: Ctx) {
  const area: Area = { ...ctx.state.draft, id: nextUnregisteredId(ctx.state.areas), status: DRAFT };
  ctx.go('area-detail', { ...newFlow(), areas: [...ctx.state.areas, area], currentId: area.id, tab: 'overview', listTab: 'unregistered' });
  ctx.toast('Đã lưu vùng trồng chưa đăng ký', 'success');
}

function markSubmitted(ctx: Ctx, close: () => void, values: Values) {
  const area = currentArea(ctx);
  ctx.set({ areas: replaceArea(ctx.state.areas, { ...area, status: PENDING, submittedOn: values.submittedOn, submittedTo: values.submittedTo }) });
  close();
  ctx.toast('Đã ghi nhận nộp hồ sơ', 'success');
}

function activateWithCode(ctx: Ctx, close: () => void, values: Values) {
  if (values.certificate !== 'on') {
    ctx.toast(CERTIFICATE_REQUIRED, 'danger');
    return;
  }
  const area = currentArea(ctx);
  const info = { ...area.info, code: values.code ?? '', issuedOn: values.issuedOn ?? '', validUntil: values.validUntil ?? '', issuer: values.issuer ?? '' };
  const activated: Area = { ...area, kind: 'registered', info, status: ACTIVE, docs: { ...area.docs, certificate: true } };
  ctx.set({ areas: replaceArea(ctx.state.areas, activated), listTab: 'active' });
  close();
  ctx.toast('Vùng trồng đã được kích hoạt', 'success');
}

function kindModal(ctx: Ctx, close: () => void) {
  return Modal({
    title: 'Thêm vùng trồng',
    onClose: close,
    body: List([
      { leading: Icon('file'), title: 'Vùng trồng đã được cấp mã', subtitle: 'Nhập mã số và giấy chứng nhận do Nhà nước cấp.', trailing: Icon('chevron-right'), onClick: () => startWizard(ctx, 'registered', close) },
      { leading: Icon('edit'), title: 'Vùng trồng chưa đăng ký', subtitle: 'Thu thập thông tin và chuẩn bị hồ sơ để đăng ký mã số.', trailing: Icon('chevron-right'), onClick: () => startWizard(ctx, 'unregistered', close) },
    ]),
  });
}

function wizardTop(ctx: Ctx, current: number): Child[] {
  const title = ctx.state.draft.kind === 'registered' ? 'Thêm vùng trồng đã được cấp mã' : 'Thêm vùng trồng chưa đăng ký';
  return [PageHeader({ title, breadcrumb: [{ label: 'Vùng trồng', onClick: () => cancelWizard(ctx) }, { label: 'Thêm' }] }), Stepper(WIZARD_STEPS, current)];
}

function wizardActions(...buttons: Child[]) {
  return HStack({ justify: 'end' }, ...buttons);
}

const ACTIVE_COLUMNS: Column<Area>[] = [
  { key: 'code', label: 'Mã số vùng trồng', render: (a) => a.info.code },
  { key: 'name', label: 'Tên vùng trồng', render: (a) => a.info.nameVi },
  { key: 'crop', label: 'Cây trồng', render: (a) => a.info.crop },
  { key: 'area', label: 'Diện tích (ha)', align: 'right', render: (a) => formatNumber(sumArea(areaPlots(a))) },
  { key: 'households', label: 'Số hộ', align: 'right', render: (a) => householdCount(areaPlots(a)) },
  { key: 'validUntil', label: 'Hiệu lực đến', render: (a) => a.info.validUntil },
  { key: 'status', label: 'Trạng thái', render: statusBadge },
];

const UNREGISTERED_COLUMNS: Column<Area>[] = [
  { key: 'name', label: 'Tên vùng trồng', render: (a) => a.info.nameVi },
  { key: 'crop', label: 'Cây trồng', render: (a) => a.info.crop },
  { key: 'area', label: 'Diện tích (ha)', align: 'right', render: (a) => formatNumber(sumArea(areaPlots(a))) },
  { key: 'households', label: 'Số hộ', align: 'right', render: (a) => householdCount(areaPlots(a)) },
  { key: 'dossier', label: 'Hồ sơ', render: dossierProgress },
  { key: 'submittedOn', label: 'Ngày nộp', render: (a) => a.submittedOn ?? '—' },
  { key: 'status', label: 'Trạng thái', render: statusBadge },
];

function areasTable(ctx: Ctx) {
  const showActive = ctx.state.listTab === 'active';
  return Table<Area>({
    columns: showActive ? ACTIVE_COLUMNS : UNREGISTERED_COLUMNS,
    rows: ctx.state.areas.filter((a) => isActive(a) === showActive),
    onRowClick: (a) => openArea(ctx, a),
    empty: EmptyState({
      title: showActive ? 'Chưa có vùng trồng đang hoạt động' : 'Chưa có vùng trồng chưa đăng ký',
      text: showActive ? 'Thêm vùng trồng đã được cấp mã để lập mùa vụ và nhật ký canh tác.' : 'Tạo vùng trồng nháp để chuẩn bị hồ sơ đăng ký mã số.',
      icon: 'map',
      action: Button('Thêm vùng trồng', { variant: 'primary', onClick: () => openKindModal(ctx) }),
    }),
  });
}

function areasScreen(ctx: Ctx): Child {
  const active = ctx.state.areas.filter(isActive).length;
  return areaShell(
    ctx,
    PageHeader({
      title: 'Vùng trồng',
      subtitle: 'Vùng trồng đã được cấp mã và vùng trồng đang chuẩn bị hồ sơ đăng ký',
      actions: Button('Thêm vùng trồng', { variant: 'primary', icon: 'plus', onClick: () => openKindModal(ctx) }),
    }),
    Tabs({
      tabs: [
        { id: 'active', label: `Đang hoạt động (${active})` },
        { id: 'unregistered', label: `Chưa đăng ký (${ctx.state.areas.length - active})` },
      ],
      active: ctx.state.listTab,
      onChange: (id) => ctx.set({ listTab: id as ListTab }),
    }),
    areasTable(ctx),
  );
}

function codeCard(ctx: Ctx) {
  const { info } = ctx.state.draft;
  const { infoErrors } = ctx.state;
  return Card(
    { title: 'Mã số vùng trồng' },
    VStack(
      {},
      Input({ label: 'Mã số vùng trồng', name: 'code', value: info.code, required: true, error: infoErrors.code, hint: `Nhập ${DUPLICATE_AREA_CODE} để xem lỗi trùng mã.` }),
      Grid(
        3,
        {},
        Input({ label: 'Ngày cấp', name: 'issuedOn', value: info.issuedOn, required: true }),
        Input({ label: 'Hiệu lực đến', name: 'validUntil', value: info.validUntil, required: true, error: infoErrors.validUntil }),
        Select({ label: 'Cơ quan cấp', name: 'issuer', options: GROWING_AREA.issuers, value: info.issuer }),
      ),
    ),
  );
}

function areaInfoCard(ctx: Ctx) {
  const { info } = ctx.state.draft;
  return Card(
    { title: 'Thông tin vùng trồng' },
    Grid(
      2,
      {},
      Input({ label: 'Tên vùng trồng', name: 'nameVi', value: info.nameVi, required: true }),
      Input({ label: 'Name of orchard', name: 'nameEn', value: info.nameEn, required: true }),
      Input({ label: 'Địa chỉ vùng trồng', name: 'addressVi', value: info.addressVi }),
      Input({ label: 'Orchard address', name: 'addressEn', value: info.addressEn }),
      Select({ label: 'Cây trồng', name: 'crop', options: [GROWING_AREA.crop], value: info.crop }),
      Input({ label: 'Giống xuất khẩu', name: 'exportVarieties', value: info.exportVarieties }),
      Select({ label: 'Thị trường', name: 'market', options: GROWING_AREA.markets, value: info.market }),
      Select({ label: 'Chủ vùng trồng / đại diện', name: 'owner', options: OWNERS, value: info.owner }),
    ),
  );
}

function linkedCard(ctx: Ctx) {
  const { info } = ctx.state.draft;
  return Card(
    { title: 'Cơ sở liên kết' },
    Grid(
      3,
      {},
      Select({ label: 'Cơ sở đóng gói', name: 'packing', options: GROWING_AREA.packingFacilities, value: info.packing }),
      Input({ label: 'Khoảng cách tới cơ sở đóng gói (km)', name: 'packingKm', type: 'number', value: info.packingKm }),
      Input({ label: 'Kho chứa vật tư', name: 'storage', value: info.storage }),
    ),
  );
}

function areaInfoScreen(ctx: Ctx): Child {
  const registered = ctx.state.draft.kind === 'registered';
  return areaShell(
    ctx,
    ...wizardTop(ctx, 0),
    Form(
      (values) => submitInfo(ctx, values),
      registered ? codeCard(ctx) : Alert('Mã số vùng trồng sẽ được nhập khi Nhà nước cấp mã.', { tone: 'info' }),
      areaInfoCard(ctx),
      linkedCard(ctx),
      wizardActions(Button('Hủy', { onClick: () => cancelWizard(ctx) }), Button('Tiếp tục', { type: 'submit', variant: 'primary' })),
    ),
  );
}

function plotCheckbox(ctx: Ctx, plot: Plot) {
  return h('input', { type: 'checkbox', checked: ctx.state.draft.plotIds.includes(plot.id), disabled: !plot.located, style: { pointerEvents: 'none' } });
}

function plotLocation(plot: Plot) {
  if (plot.located) return plot.gps ?? '✓';
  return VStack({ gap: 4, align: 'start' }, Badge('Chưa định vị', 'warning'), Text('Cần định vị ở Hộ trồng trọt', { size: 'xs', muted: true }));
}

function matchesFilter(plot: Plot, query: string) {
  return `${headName(plot.householdCode)} ${plot.name}`.toLowerCase().includes(query.trim().toLowerCase());
}

function rowNumber(plots: Plot[], plot: Plot) {
  return plots.indexOf(plot) + 1;
}

function plotsTable(ctx: Ctx) {
  const rows = PLOTS.filter((p) => matchesFilter(p, ctx.state.plotFilter));
  return Table<Plot>({
    columns: [
      { key: 'select', label: '', width: '40px', render: (p) => plotCheckbox(ctx, p) },
      { key: 'no', label: 'STT', width: '50px', render: (p) => rowNumber(rows, p) },
      { key: 'household', label: 'Họ và tên', render: (p) => headName(p.householdCode) },
      { key: 'name', label: 'Thửa' },
      { key: 'variety', label: 'Giống' },
      { key: 'areaHa', label: 'Diện tích (ha)', align: 'right', render: (p) => formatNumber(p.areaHa) },
      { key: 'gps', label: 'Định vị tọa độ', render: plotLocation },
    ],
    rows,
    onRowClick: (p) => togglePlot(ctx, p),
    empty: EmptyState({ title: 'Không tìm thấy thửa', icon: 'search' }),
  });
}

function plotsLeft(ctx: Ctx) {
  const allSelected = LOCATED_PLOT_IDS.every((id) => ctx.state.draft.plotIds.includes(id));
  return VStack(
    {},
    Form((values) => ctx.set({ plotFilter: values.q ?? '' }), SearchInput({ name: 'q', value: ctx.state.plotFilter, placeholder: 'Tìm hộ hoặc thửa' })),
    plotsTable(ctx),
    Checkbox('Chọn tất cả thửa đã định vị', { checked: allSelected, onChange: (checked) => setPlotIds(ctx, checked ? [...LOCATED_PLOT_IDS] : []) }),
  );
}

function plotsRight(ctx: Ctx) {
  const selected = areaPlots(ctx.state.draft);
  return VStack(
    {},
    Placeholder(`Định vị vùng trồng: ${selected.length} thửa đã chọn`, { icon: 'map', height: 360 }),
    Grid(2, {}, Stat('Tổng diện tích', formatHa(sumArea(selected))), Stat('Số hộ', householdCount(selected))),
  );
}

function areaPlotsScreen(ctx: Ctx): Child {
  return areaShell(
    ctx,
    ...wizardTop(ctx, 1),
    ctx.state.plotsError && Alert('Chọn ít nhất một thửa đã định vị.', { tone: 'danger' }),
    Grid('3fr 2fr', {}, plotsLeft(ctx), plotsRight(ctx)),
    wizardActions(
      Button('Quay lại', { onClick: () => ctx.go('area-info') }),
      Button('Hủy', { onClick: () => cancelWizard(ctx) }),
      Button('Tiếp tục', { variant: 'primary', onClick: () => continueToDocs(ctx) }),
    ),
  );
}

function uploadCard(ctx: Ctx, title: string, key: DocKey, files: string[], buttonLabel = 'Tải lên') {
  const uploaded = ctx.state.draft.docs[key];
  return Card(
    { title, actions: Button(buttonLabel, { icon: buttonLabel === 'Tải lên' ? 'upload' : 'camera', onClick: () => upload(ctx, key) }) },
    uploaded ? List(files.map((file) => ({ leading: Icon('file'), title: file }))) : Placeholder('Chưa có tệp', { icon: 'file', outlined: true, height: 80 }),
  );
}

function areaDocsScreen(ctx: Ctx): Child {
  const { draft } = ctx.state;
  const registered = draft.kind === 'registered';
  return areaShell(
    ctx,
    ...wizardTop(ctx, 2),
    ctx.state.docsError && Alert(CERTIFICATE_REQUIRED, { tone: 'danger' }),
    registered
      ? uploadCard(ctx, 'Giấy chứng nhận mã số vùng trồng', 'certificate', [`${certificateFile(draft.info.code)} · ${CERTIFICATE_SIZE}`])
      : uploadCard(ctx, 'Đơn đề nghị cấp mã số vùng trồng', 'application', [APPLICATION_FILE]),
    uploadCard(ctx, 'Ảnh flycam vùng trồng', 'photos', PHOTO_FILES, 'Thêm ảnh'),
    uploadCard(ctx, 'Kho chứa vật tư', 'storage', [STORAGE_FILE], 'Thêm ảnh'),
    wizardActions(
      Button('Quay lại', { onClick: () => ctx.go('area-plots') }),
      registered ? Button('Lưu vùng trồng', { variant: 'primary', onClick: () => saveRegistered(ctx) }) : Button('Lưu nháp', { variant: 'primary', onClick: () => saveUnregistered(ctx) }),
    ),
  );
}

function overviewRows(area: Area): [string, Child][] {
  const { info } = area;
  const rows: [string, Child][] = [
    ['Name of orchard', info.nameEn],
    ['Địa chỉ vùng trồng', info.addressVi],
    ['Orchard address', info.addressEn],
    ['Cây trồng', info.crop],
    ['Giống xuất khẩu', info.exportVarieties],
    ['Thị trường', info.market],
    ['Chủ vùng trồng', info.owner],
    ['Cơ sở đóng gói', info.packing],
    ['Khoảng cách tới cơ sở đóng gói', `${info.packingKm} km`],
    ['Kho chứa vật tư', info.storage],
  ];
  const issued: [string, Child][] = [
    ['Ngày cấp', info.issuedOn],
    ['Hiệu lực đến', info.validUntil],
    ['Cơ quan cấp', info.issuer],
  ];
  return isActive(area) ? [...issued, ...rows] : rows;
}

function overviewTab(area: Area) {
  return Grid(2, {}, KeyValue(overviewRows(area)), Placeholder('Định vị vùng trồng', { icon: 'map', height: 260 }));
}

function plotsTab(area: Area) {
  const plots = areaPlots(area);
  return Table<Plot>({
    columns: [
      { key: 'no', label: 'STT', width: '50px', render: (p) => rowNumber(plots, p) },
      { key: 'household', label: 'Họ và tên', render: (p) => headName(p.householdCode) },
      { key: 'name', label: 'Thửa' },
      { key: 'areaHa', label: 'Diện tích', align: 'right', render: (p) => formatHa(p.areaHa) },
      { key: 'gps', label: 'Định vị tọa độ', render: (p) => p.gps ?? '—' },
    ],
    rows: plots,
  });
}

function documentNames(area: Area) {
  return [
    ...(area.docs.certificate ? [certificateFile(area.info.code)] : []),
    ...(area.docs.application ? [APPLICATION_FILE] : []),
    ...(area.docs.photos ? PHOTO_FILES : []),
    ...(area.docs.storage ? [STORAGE_FILE] : []),
  ];
}

function docsTab(ctx: Ctx, area: Area) {
  const names = documentNames(area);
  if (names.length === 0) return EmptyState({ title: 'Chưa có tài liệu', icon: 'file' });
  return List(names.map((name) => ({ leading: Icon('file'), title: name, onClick: () => notInJourney(ctx) })));
}

function seasonsTab(ctx: Ctx, area: Area) {
  if (!isActive(area)) return EmptyState({ title: 'Chỉ vùng trồng đang hoạt động mới lập được mùa vụ.', icon: 'calendar' });
  return EmptyState({ title: 'Chưa có mùa vụ', icon: 'calendar', action: Button('Lập mùa vụ', { variant: 'primary', onClick: () => notInJourney(ctx) }) });
}

function tabContent(ctx: Ctx, area: Area) {
  if (ctx.state.tab === 'plots') return plotsTab(area);
  if (ctx.state.tab === 'docs') return docsTab(ctx, area);
  if (ctx.state.tab === 'seasons') return seasonsTab(ctx, area);
  return overviewTab(area);
}

function submitModal(ctx: Ctx, close: () => void) {
  return Modal({
    title: 'Đánh dấu đã nộp hồ sơ',
    onClose: close,
    body: Form(
      (values) => markSubmitted(ctx, close, values),
      Input({ label: 'Ngày nộp', name: 'submittedOn', value: TODAY, required: true }),
      Select({ label: 'Nơi nộp', name: 'submittedTo', options: GROWING_AREA.issuers, value: GROWING_AREA.issuer }),
      HStack({ justify: 'end' }, Button('Hủy', { onClick: close }), Button('Xác nhận', { type: 'submit', variant: 'primary' })),
    ),
  });
}

function activateModal(ctx: Ctx, close: () => void) {
  return Modal({
    title: 'Nhập mã được cấp',
    onClose: close,
    body: Form(
      (values) => activateWithCode(ctx, close, values),
      Input({ label: 'Mã số vùng trồng', name: 'code', value: ISSUED.code, required: true }),
      Grid(2, {}, Input({ label: 'Ngày cấp', name: 'issuedOn', value: ISSUED.issuedOn }), Input({ label: 'Hiệu lực đến', name: 'validUntil', value: ISSUED.validUntil })),
      Select({ label: 'Cơ quan cấp', name: 'issuer', options: GROWING_AREA.issuers, value: GROWING_AREA.issuer }),
      Checkbox(`Đính kèm giấy chứng nhận ${certificateFile(ISSUED.code)}`, { name: 'certificate', checked: true }),
      HStack({ justify: 'end' }, Button('Hủy', { onClick: close }), Button('Kích hoạt vùng trồng', { type: 'submit', variant: 'primary' })),
    ),
  });
}

function dossierAction(ctx: Ctx, area: Area) {
  if (area.status === DRAFT) return Button('Đánh dấu đã nộp hồ sơ', { variant: 'primary', onClick: () => ctx.openModal((close) => submitModal(ctx, close)) });
  return Button('Nhập mã được cấp', { variant: 'primary', onClick: () => ctx.openModal((close) => activateModal(ctx, close)) });
}

function dossierCard(ctx: Ctx, area: Area) {
  if (isActive(area)) return null;
  const checks = dossierChecks(area);
  return VStack(
    {},
    Alert('Vùng trồng chưa đăng ký: dùng để thu thập thông tin và chuẩn bị hồ sơ. Chưa thể lập mùa vụ.', { tone: 'info' }),
    Card(
      { title: `Hồ sơ đăng ký (${dossierProgress(area)})`, actions: dossierAction(ctx, area) },
      VStack(
        {},
        area.submittedOn && Text(`Đã nộp ${area.submittedOn} tại ${area.submittedTo}`, { muted: true }),
        List(DOSSIER_SECTIONS.map((section, index) => ({ title: `${index + 1}. ${section}`, trailing: checks[index] ? Badge('✓', 'success') : Badge('Còn thiếu', 'warning') }))),
      ),
    ),
  );
}

function areaStats(area: Area) {
  const plots = areaPlots(area);
  return Grid(
    4,
    {},
    Stat('Diện tích', formatHa(sumArea(plots))),
    Stat('Số hộ', householdCount(plots)),
    Stat('Số thửa', plots.length),
    Stat('Hiệu lực đến', isActive(area) ? area.info.validUntil : 'Chưa cấp mã'),
  );
}

function areaDetailScreen(ctx: Ctx): Child {
  const area = currentArea(ctx);
  return areaShell(
    ctx,
    PageHeader({
      title: area.info.nameVi,
      subtitle: area.info.code || 'Chưa có mã số',
      breadcrumb: [{ label: 'Vùng trồng', onClick: () => ctx.go('areas') }, { label: area.info.code || area.info.nameVi }],
      actions: [statusBadge(area), Button('Sửa', { icon: 'edit', onClick: () => notInJourney(ctx) })],
    }),
    dossierCard(ctx, area),
    areaStats(area),
    Tabs({ tabs: DETAIL_TABS, active: ctx.state.tab, onChange: (id) => ctx.set({ tab: id as TabId }) }),
    tabContent(ctx, area),
  );
}

const journey: Journey<State> = {
  id: 'TO-01',
  name: 'Register a growing area code',
  persona: 'Technical officer (Lê Văn Hùng)',
  goal: 'A growing area is recorded: active with its State-issued code, or unregistered while its dossier is prepared for approval.',
  device: 'desktop',
  initialState: { ...newFlow(), areas: [pendingArea()], tab: 'overview', listTab: 'active' },

  steps: [
    {
      screen: 'areas',
      label: 'Open growing areas',
      note: 'Opens Vùng trồng: tab Đang hoạt động is empty, tab Chưa đăng ký has MỸ PHÚ 02 (Chờ duyệt). Clicks Thêm vùng trồng → chooses Vùng trồng đã được cấp mã.\nA5: choose Vùng trồng chưa đăng ký instead. A6: tab Chưa đăng ký → MỸ PHÚ 02 → Nhập mã được cấp.',
    },
    {
      screen: 'area-info',
      label: 'Enter area information',
      note: 'Fills in the code, the bilingual names and addresses, export varieties, validity, owner, packing facility and distance, input storage; Tiếp tục → the code is checked, Hộ & định vị opens.\nA1: type 82-PUC-SR0001-00001.',
      state: newFlow('registered'),
    },
    {
      screen: 'area-plots',
      label: 'Select households and locations',
      note: 'Ticks the 6 located plots of 5 households and checks their GPS points; Tiếp tục → 5,1 ha, Tài liệu opens.\nA2: click Đặng Văn Út. A3: untick all, then Tiếp tục.',
    },
    {
      screen: 'area-docs',
      label: 'Upload documents',
      note: 'Uploads the code certificate, flycam photos and the storage photo; Lưu vùng trồng → the active area is created.\nA4: Lưu vùng trồng without the certificate.',
    },
    {
      screen: 'area-detail',
      label: 'Check the growing area',
      note: 'Reviews the summary, households with GPS and documents → Đang hoạt động, valid to 15/03/2029.',
      state: { areas: [pendingArea(), registeredArea()], currentId: GROWING_AREA.code, tab: 'overview', listTab: 'active' },
    },
  ],

  screens: {
    areas: areasScreen,
    'area-info': areaInfoScreen,
    'area-plots': areaPlotsScreen,
    'area-docs': areaDocsScreen,
    'area-detail': areaDetailScreen,
  },
};

const meta: Meta<{ step: number }> = {
  title: 'JOURNEYS/Growing Area Management/TO-01 Register a growing area code',
  args: { step: 1 },
  argTypes: { step: { control: { type: 'range', min: 1, max: journey.steps.length, step: 1 } } },
};
export default meta;

export const Prototype: StoryObj<{ step: number }> = {
  name: 'TO-01 Register a growing area code',
  render: (args) => createPrototype(journey, { step: args.step }),
};
