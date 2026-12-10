import type { Meta, StoryObj } from '@storybook/html-vite';
import {
  createPrototype,
  h,
  type Child,
  type Journey,
  type ScreenContext,
  Alert,
  Badge,
  Button,
  Card,
  CenterLayout,
  Checkbox,
  Form,
  Grid,
  HStack,
  Heading,
  Icon,
  Input,
  Link,
  List,
  PageHeader,
  Placeholder,
  Select,
  Stat,
  Stepper,
  Table,
  Text,
  VStack,
} from '../src';
import { adminShell, OUT_OF_JOURNEY } from '../src/apps/admin';
import { COOPERATIVE, LEGAL, PEOPLE, REGIONAL, STAFF_ROLES, type StaffRole } from '../src/data/cooperative';

type WizardId = 'profile' | 'legal' | 'regional' | 'invite';

interface WizardStep {
  id: WizardId;
  screen: string;
  label: string;
}

interface Invite extends Record<string, unknown> {
  name: string;
  contact: string;
  role: StaffRole;
}

interface UserRow extends Record<string, unknown> {
  name: string;
  contact: string;
  role: StaffRole;
  pending: boolean;
  invitedAt: string;
}

interface State {
  signedUp: boolean;
  draft: Record<string, string>;
  registerError: string;
  signInError: string;
  inviteError: string;
  logoUploaded: boolean;
  skipped: WizardId[];
  resuming: boolean;
  invites: Invite[];
  invitesSent: Invite[];
}

type Ctx = ScreenContext<State>;

const WIZARD: WizardStep[] = [
  { id: 'profile', screen: 'wizard-profile', label: 'Hồ sơ HTX' },
  { id: 'legal', screen: 'wizard-legal', label: 'Pháp lý' },
  { id: 'regional', screen: 'wizard-regional', label: 'Logo & khu vực' },
  { id: 'invite', screen: 'wizard-invite', label: 'Mời nhân sự' },
];

const WIZARD_LABELS = WIZARD.map((s) => s.label);
const INVITE_INDEX = WIZARD.findIndex((s) => s.id === 'invite');
const DUPLICATE_TAX_CODE = '1200000001';
const WRONG_PASSWORD = 'sai';
const PASSWORD_SAMPLE = '••••••••';
const INVITE_DATE = '09/12/2026';
const ADMIN = PEOPLE.admin;

const DEFAULT_INVITES: Invite[] = [
  { name: PEOPLE.officer.name, contact: PEOPLE.officer.contact, role: PEOPLE.officer.role },
  { name: PEOPLE.accountant.name, contact: PEOPLE.accountant.contact, role: PEOPLE.accountant.role },
];

const EMAIL_PATTERN = /^\S+@\S+\.\S+$/;
const PHONE_PATTERN = /^\d{10}$/;

const isValidContact = (contact: string) => EMAIL_PATTERN.test(contact) || PHONE_PATTERN.test(contact.replace(/\s/g, ''));

const draftValue = (ctx: Ctx, key: string, fallback: string) => ctx.state.draft[key] ?? fallback;

const notInJourney = (ctx: Ctx) => ctx.toast(OUT_OF_JOURNEY);

function wideLayout(...content: Child[]) {
  return h('div', { class: 'wf-center' }, h('div', { class: 'wf-stack', style: { gap: 16, maxWidth: 720 } }, ...content));
}

function wizardFrame(index: number, ...content: Child[]) {
  return wideLayout(
    Heading('Thiết lập hợp tác xã', 1),
    Text('Bạn có thể bỏ qua và quay lại bất cứ lúc nào.', { muted: true }),
    Stepper(WIZARD_LABELS, index),
    ...content,
  );
}

function nextWizardScreen(index: number, skipped: WizardId[], resuming: boolean) {
  if (resuming) return WIZARD.find((s, i) => i > index && skipped.includes(s.id))?.screen ?? 'dashboard';
  return WIZARD[index + 1]?.screen ?? 'dashboard';
}

function finishStep(ctx: Ctx, index: number, skip: boolean) {
  const id = WIZARD[index]!.id;
  const skipped = skip ? [...ctx.state.skipped.filter((s) => s !== id), id] : ctx.state.skipped.filter((s) => s !== id);
  const destination = nextWizardScreen(index, skipped, ctx.state.resuming);
  const sendsInvites = index === INVITE_INDEX && !skip;
  ctx.go(destination, {
    skipped,
    resuming: destination === 'dashboard' ? false : ctx.state.resuming,
    invitesSent: sendsInvites ? ctx.state.invites : ctx.state.invitesSent,
  });
  if (sendsInvites) ctx.toast(`Đã gửi ${ctx.state.invites.length} lời mời`, 'success');
}

function wizardActions(ctx: Ctx, index: number, skipLabel: string, nextLabel: string) {
  return HStack(
    { justify: 'between' },
    index > 0 ? Button('Quay lại', { onClick: () => ctx.go(WIZARD[index - 1]!.screen) }) : h('span'),
    HStack(
      {},
      Button(skipLabel, { variant: 'ghost', onClick: () => finishStep(ctx, index, true) }),
      Button(nextLabel, { variant: 'primary', onClick: () => finishStep(ctx, index, false) }),
    ),
  );
}

function submitRegister(ctx: Ctx, values: Record<string, string>) {
  if (values.taxCode === DUPLICATE_TAX_CODE) {
    ctx.set({
      draft: values,
      registerError: 'Mã số thuế này đã được đăng ký. Liên hệ hỗ trợ nếu đây là HTX của bạn.',
    });
    return;
  }
  ctx.go('sign-in', { signedUp: true, draft: {}, registerError: '' });
}

function submitSignIn(ctx: Ctx, values: Record<string, string>) {
  if (values.password === WRONG_PASSWORD) {
    ctx.set({ draft: values, signInError: 'Email hoặc mật khẩu không đúng.' });
    return;
  }
  ctx.go('wizard-profile', { draft: {}, signInError: '' });
}

function uploadLogo(ctx: Ctx) {
  ctx.set({ logoUploaded: true });
  ctx.toast('Đã tải logo lên', 'success');
}

function addInvite(ctx: Ctx, values: Record<string, string>) {
  const contact = (values.contact ?? '').trim();
  if (!isValidContact(contact)) {
    ctx.set({ draft: values, inviteError: 'Nhập email hoặc số điện thoại 10 số.' });
    return;
  }
  const invite: Invite = { name: (values.name ?? '').trim() || contact, contact, role: values.role as StaffRole };
  ctx.set({ invites: [...ctx.state.invites, invite], draft: {}, inviteError: '' });
}

function removeInvite(ctx: Ctx, index: number) {
  ctx.set({ invites: ctx.state.invites.filter((_, i) => i !== index) });
}

function changeInviteRole(ctx: Ctx, index: number, role: string) {
  ctx.set({ invites: ctx.state.invites.map((invite, i) => (i === index ? { ...invite, role: role as StaffRole } : invite)) });
}

function resumeSetup(ctx: Ctx) {
  const first = WIZARD.find((s) => ctx.state.skipped.includes(s.id));
  ctx.go(first ? first.screen : 'dashboard', { resuming: true });
}

function resendInvite(ctx: Ctx, name: string, event: MouseEvent) {
  event.stopPropagation();
  ctx.toast(`Đã gửi lại lời mời cho ${name}`);
}

function userRows(ctx: Ctx): UserRow[] {
  const admin: UserRow = { name: ADMIN.name, contact: ADMIN.email, role: ADMIN.role, pending: false, invitedAt: '—' };
  const invited = ctx.state.invitesSent.map((i): UserRow => ({ name: i.name, contact: i.contact, role: i.role, pending: true, invitedAt: INVITE_DATE }));
  return [admin, ...invited];
}

function setupCard(ctx: Ctx) {
  const skipped = WIZARD.filter((s) => ctx.state.skipped.includes(s.id));
  if (skipped.length === 0) {
    return Alert('Hợp tác xã đã sẵn sàng. Bước tiếp theo: thêm xã viên, nông hộ và thửa vườn.', {
      tone: 'success',
      title: 'Thiết lập hoàn tất',
      action: Button('Xem người dùng', { onClick: () => ctx.go('users') }),
    });
  }
  return Alert(`Chưa hoàn tất: ${skipped.map((s) => s.label).join(', ')}.`, {
    tone: 'warning',
    title: `Hoàn tất thiết lập (${WIZARD.length - skipped.length}/${WIZARD.length})`,
    action: Button('Tiếp tục thiết lập', { onClick: () => resumeSetup(ctx) }),
  });
}

function nextStepItem(ctx: Ctx, title: string, icon: 'users' | 'map' | 'calendar') {
  return { title, leading: Icon(icon), trailing: Icon('chevron-right'), onClick: () => notInJourney(ctx) };
}

function registerCoopFields(ctx: Ctx) {
  return VStack(
    { gap: 16 },
    Text('Thông tin hợp tác xã', { muted: true, strong: true }),
    Input({ label: 'Tên hợp tác xã', name: 'name', value: draftValue(ctx, 'name', COOPERATIVE.name), required: true }),
    Input({
      label: 'Mã số thuế',
      name: 'taxCode',
      value: draftValue(ctx, 'taxCode', COOPERATIVE.taxCode),
      required: true,
      error: ctx.state.registerError,
      hint: `Nhập ${DUPLICATE_TAX_CODE} để xem lỗi trùng mã số thuế.`,
    }),
    Input({ label: 'Số điện thoại HTX', name: 'phone', type: 'tel', value: draftValue(ctx, 'phone', COOPERATIVE.phone), required: true }),
  );
}

function registerAdminFields(ctx: Ctx) {
  return VStack(
    { gap: 16 },
    Text('Quản trị viên đầu tiên', { muted: true, strong: true }),
    Input({ label: 'Họ và tên', name: 'adminName', value: draftValue(ctx, 'adminName', ADMIN.name), required: true }),
    Input({ label: 'Email', name: 'email', type: 'email', value: draftValue(ctx, 'email', ADMIN.email), required: true, hint: 'Dùng để đăng nhập.' }),
    Input({ label: 'Số điện thoại di động', name: 'mobile', type: 'tel', value: draftValue(ctx, 'mobile', ADMIN.phone), required: true }),
    Input({ label: 'Mật khẩu', name: 'password', type: 'password', value: draftValue(ctx, 'password', PASSWORD_SAMPLE), required: true, hint: 'Ít nhất 8 ký tự.' }),
  );
}

function registerScreen(ctx: Ctx): Child {
  return wideLayout(
    Heading('Đăng ký hợp tác xã', 1),
    Text('Dùng thử Smartagri miễn phí 30 ngày.', { muted: true }),
    Form(
      (v) => submitRegister(ctx, v),
      Grid(2, { gap: 24 }, registerCoopFields(ctx), registerAdminFields(ctx)),
      Checkbox(['Tôi đồng ý với ', Link('Điều khoản sử dụng', () => notInJourney(ctx))], { name: 'terms', checked: true }),
      HStack({ justify: 'end' }, Button('Đăng ký', { type: 'submit', variant: 'primary' })),
    ),
    HStack({ justify: 'center' }, Link('Đã có tài khoản? Đăng nhập', () => ctx.go('sign-in'))),
  );
}

function signInScreen(ctx: Ctx): Child {
  return CenterLayout(
    ctx.state.signedUp && Alert(`Đã tạo ${COOPERATIVE.name}. Đăng nhập để bắt đầu thiết lập.`, { tone: 'success' }),
    Heading('Đăng nhập Smartagri', 1),
    Form(
      (v) => submitSignIn(ctx, v),
      Input({ label: 'Email', name: 'email', type: 'email', value: draftValue(ctx, 'email', ctx.state.signedUp ? ADMIN.email : ''), required: true }),
      Input({
        label: 'Mật khẩu',
        name: 'password',
        type: 'password',
        value: draftValue(ctx, 'password', PASSWORD_SAMPLE),
        required: true,
        error: ctx.state.signInError,
        hint: `Nhập "${WRONG_PASSWORD}" để xem lỗi mật khẩu sai.`,
      }),
      Button('Đăng nhập', { type: 'submit', variant: 'primary', block: true }),
    ),
    HStack({ justify: 'center' }, Link('Quên mật khẩu?', () => notInJourney(ctx))),
  );
}

function wizardProfileScreen(ctx: Ctx): Child {
  return wizardFrame(
    0,
    Grid(
      2,
      {},
      Input({ label: 'Tên hợp tác xã', value: COOPERATIVE.name, required: true }),
      Input({ label: 'Tên viết tắt', value: COOPERATIVE.shortName }),
    ),
    Input({ label: 'Địa chỉ', value: COOPERATIVE.address, required: true }),
    Grid(
      2,
      {},
      Input({ label: 'Số điện thoại', type: 'tel', value: COOPERATIVE.phone }),
      Input({ label: 'Email', type: 'email', value: COOPERATIVE.email }),
      Input({ label: 'Cây trồng chính', value: COOPERATIVE.crops }),
      Input({ label: 'Số xã viên (ước tính)', type: 'number', value: COOPERATIVE.memberCount }),
    ),
    wizardActions(ctx, 0, 'Bỏ qua', 'Tiếp tục'),
  );
}

function wizardLegalScreen(ctx: Ctx): Child {
  return wizardFrame(
    1,
    Grid(
      2,
      {},
      Input({ label: 'Số giấy chứng nhận đăng ký HTX', value: LEGAL.registrationNo, hint: 'Giấy chứng nhận đăng ký HTX' }),
      Input({ label: 'Ngày đăng ký', value: LEGAL.registrationDate, hint: 'dd/MM/yyyy' }),
      Input({ label: 'Người đại diện pháp luật', value: LEGAL.representative }),
      Input({ label: 'Chức vụ', value: LEGAL.position }),
      Select({ label: 'Chế độ kế toán', options: LEGAL.regimes, value: LEGAL.regimes[0] }),
      Select({ label: 'Năm tài chính bắt đầu từ', options: LEGAL.fiscalYearStarts, value: LEGAL.fiscalYearStarts[0] }),
    ),
    wizardActions(ctx, 1, 'Bỏ qua', 'Tiếp tục'),
  );
}

function wizardRegionalScreen(ctx: Ctx): Child {
  return wizardFrame(
    2,
    HStack(
      { gap: 16 },
      Placeholder(ctx.state.logoUploaded ? REGIONAL.logoFile : 'Logo', { width: 96, height: 96, icon: 'image' }),
      Button('Tải logo lên', { icon: 'upload', onClick: () => uploadLogo(ctx) }),
    ),
    Grid(
      2,
      {},
      Select({ label: 'Ngôn ngữ', options: REGIONAL.languages, value: REGIONAL.languages[0] }),
      Select({ label: 'Múi giờ', options: REGIONAL.timeZones, value: REGIONAL.timeZones[0] }),
      Select({ label: 'Tiền tệ', options: REGIONAL.currencies, value: REGIONAL.currencies[0] }),
      Select({ label: 'Định dạng ngày', options: REGIONAL.dateFormats, value: REGIONAL.dateFormats[0] }),
    ),
    wizardActions(ctx, 2, 'Bỏ qua', 'Tiếp tục'),
  );
}

function inviteTable(ctx: Ctx) {
  return Table<Invite>({
    columns: [
      { key: 'name', label: 'Họ tên' },
      { key: 'contact', label: 'Email hoặc SĐT' },
      {
        key: 'role',
        label: 'Vai trò',
        render: (row) => Select({ options: STAFF_ROLES, value: row.role, onChange: (role) => changeInviteRole(ctx, ctx.state.invites.indexOf(row), role) }),
      },
      {
        key: 'remove',
        label: '',
        width: '48px',
        render: (row) => Button('', { variant: 'ghost', size: 'sm', icon: 'x', title: 'Xóa', onClick: () => removeInvite(ctx, ctx.state.invites.indexOf(row)) }),
      },
    ],
    rows: ctx.state.invites,
  });
}

function inviteForm(ctx: Ctx) {
  return Form(
    (v) => addInvite(ctx, v),
    Grid(
      '1fr 1fr 1fr auto',
      { gap: 8 },
      Input({ label: 'Họ tên', name: 'name', value: draftValue(ctx, 'name', '') }),
      Input({
        label: 'Email hoặc SĐT',
        name: 'contact',
        value: draftValue(ctx, 'contact', ''),
        error: ctx.state.inviteError,
        hint: 'Ví dụ: hung@ để xem lỗi định dạng.',
      }),
      Select({ label: 'Vai trò', name: 'role', options: STAFF_ROLES, value: draftValue(ctx, 'role', STAFF_ROLES[1]!) }),
      VStack({ justify: 'end' }, Button('Thêm', { type: 'submit', icon: 'plus' })),
    ),
  );
}

function wizardInviteScreen(ctx: Ctx): Child {
  return wizardFrame(
    INVITE_INDEX,
    Text('Nhân sự nhận lời mời qua email hoặc Zalo/SMS. Xã viên và hộ trồng trọt được mời ở mục Xã viên và Hộ trồng trọt.', { muted: true }),
    inviteTable(ctx),
    inviteForm(ctx),
    wizardActions(ctx, INVITE_INDEX, 'Bỏ qua, làm sau', 'Gửi lời mời & hoàn tất'),
  );
}

function dashboardScreen(ctx: Ctx): Child {
  const pending = ctx.state.invitesSent.length;
  return adminShell(
    ctx,
    { active: 'tong-quan', user: ADMIN.name, routes: { 'tong-quan': 'dashboard', 'nguoi-dung': 'users' } },
    PageHeader({ title: `Xin chào, ${ADMIN.name}`, subtitle: COOPERATIVE.name }),
    setupCard(ctx),
    Grid(
      4,
      {},
      Stat('Xã viên', 0),
      Stat('Nông hộ', 0),
      Stat('Vùng trồng', 0),
      Stat('Nhân sự', 1 + pending, pending > 0 && `${pending} đang chờ`),
    ),
    Card(
      { title: 'Bước tiếp theo' },
      List([
        nextStepItem(ctx, 'Thêm xã viên và nông hộ', 'users'),
        nextStepItem(ctx, 'Đăng ký mã vùng trồng', 'map'),
        nextStepItem(ctx, 'Lập mùa vụ', 'calendar'),
      ]),
    ),
  );
}

function usersScreen(ctx: Ctx): Child {
  return adminShell(
    ctx,
    { active: 'nguoi-dung', user: ADMIN.name, routes: { 'tong-quan': 'dashboard', 'nguoi-dung': 'users' } },
    PageHeader({
      title: 'Người dùng',
      subtitle: 'Nhân sự của HTX và vai trò',
      actions: Button('Mời người dùng', { variant: 'primary', icon: 'plus', onClick: () => notInJourney(ctx) }),
    }),
    Table<UserRow>({
      columns: [
        { key: 'name', label: 'Họ tên' },
        { key: 'contact', label: 'Email / SĐT' },
        { key: 'role', label: 'Vai trò' },
        { key: 'pending', label: 'Trạng thái', render: (u) => (u.pending ? Badge('Đang chờ', 'warning') : Badge('Đã tham gia', 'success')) },
        { key: 'invitedAt', label: 'Ngày mời' },
        {
          key: 'action',
          label: '',
          render: (u) => u.pending && Button('Gửi lại', { variant: 'ghost', size: 'sm', onClick: (e) => resendInvite(ctx, u.name, e) }),
        },
      ],
      rows: userRows(ctx),
      onRowClick: () => notInJourney(ctx),
    }),
  );
}

const journey: Journey<State> = {
  id: 'CA-01',
  name: 'Onboard the cooperative',
  persona: 'Cooperative administrator: the cooperative\'s director, Trần Thị Mai. Sets up the cooperative and its staff.',
  goal: 'The cooperative has a working tenant with its profile filled in and its staff invited.',
  device: 'desktop',
  initialState: {
    signedUp: false,
    draft: {},
    registerError: '',
    signInError: '',
    inviteError: '',
    logoUploaded: false,
    skipped: [],
    resuming: false,
    invites: DEFAULT_INVITES,
    invitesSent: [],
  },

  steps: [
    {
      screen: 'register',
      label: 'Register',
      note: 'Fills in the cooperative name, tax code, contact and the first administrator\'s details; clicks Đăng ký → creates the tenant and the administrator account; opens sign-in with a success message.\nAlternate: type 1200000001 as tax code → duplicate error, stays here.',
    },
    {
      screen: 'sign-in',
      label: 'Sign in',
      note: 'Enters email and password; clicks Đăng nhập → opens the onboarding wizard at step 1.\nAlternate: type "sai" as password → inline error, stays here.',
      state: { signedUp: true },
    },
    {
      screen: 'wizard-profile',
      label: 'Fill in profile',
      note: 'Checks the prefilled name, adds short name, address, phone, email, crops; clicks Tiếp tục → saves the profile; moves to Pháp lý.',
    },
    {
      screen: 'wizard-legal',
      label: 'Legal information',
      note: 'Enters business registration number and date, legal representative, accounting regime; clicks Tiếp tục → saves; moves to Logo & khu vực.',
    },
    {
      screen: 'wizard-regional',
      label: 'Logo and regional settings',
      note: 'Uploads the logo, checks language, time zone, currency, date format; clicks Tiếp tục → saves; moves to Mời nhân sự.\nAlternate: click Bỏ qua, finish the wizard → dashboard shows setup incomplete (3/4).',
    },
    {
      screen: 'wizard-invite',
      label: 'Invite staff',
      note: 'Adds 2 staff rows (technical officer, accountant) with email or phone and role; clicks Gửi lời mời & hoàn tất → sends invitations; marks onboarding complete; opens the dashboard.\nAlternates: contact "hung@" → format error, row not added; Bỏ qua, làm sau → dashboard incomplete, Users lists only the administrator.',
    },
    {
      screen: 'dashboard',
      label: 'See dashboard',
      note: 'Reads the "Thiết lập hoàn tất" card; clicks Xem người dùng → opens Người dùng.\nWhen a step was skipped the card is "Hoàn tất thiết lập (3/4)" and Tiếp tục thiết lập reopens the first skipped step.',
      state: { skipped: [], resuming: false, invitesSent: DEFAULT_INVITES },
    },
    {
      screen: 'users',
      label: 'Check invitations',
      note: 'Checks the staff list → shows the administrator Đã tham gia and 2 invitations Đang chờ.',
    },
  ],

  screens: {
    register: registerScreen,
    'sign-in': signInScreen,
    'wizard-profile': wizardProfileScreen,
    'wizard-legal': wizardLegalScreen,
    'wizard-regional': wizardRegionalScreen,
    'wizard-invite': wizardInviteScreen,
    dashboard: dashboardScreen,
    users: usersScreen,
  },
};

const meta: Meta<{ step: number }> = {
  title: 'JOURNEYS/Cooperative Onboarding/CA-01 Onboard the cooperative',
  args: { step: 1 },
  argTypes: { step: { control: { type: 'range', min: 1, max: journey.steps.length, step: 1 } } },
};
export default meta;

export const Prototype: StoryObj<{ step: number }> = {
  name: 'CA-01 Onboard the cooperative',
  render: (args) => createPrototype(journey, { step: args.step }),
};
