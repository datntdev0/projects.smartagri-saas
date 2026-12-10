import type { IconName } from '../components';

export type InputKind = 'Thuốc BVTV' | 'Phân bón';

export interface ApprovedInput {
  name: string;
  kind: InputKind;
  activeIngredient: string;
  dose: string;
  phiDays: number;
  target?: string;
}

export const APPROVED_INPUTS: ApprovedInput[] = [
  { name: 'Movento 150 OD', kind: 'Thuốc BVTV', activeIngredient: 'Spirotetramat (min 96%)', dose: '16ml/16 lít', phiDays: 7, target: 'Bọ trĩ, rệp sáp' },
  { name: 'Spinki 25SC', kind: 'Thuốc BVTV', activeIngredient: 'Spinosad (min 85%)', dose: '16ml/16 lít', phiDays: 7, target: 'Bọ trĩ' },
  { name: 'Bamectin 5.55EC', kind: 'Thuốc BVTV', activeIngredient: 'Abamectin', dose: '3-5ml/16 lít', phiDays: 7, target: 'Sâu ăn lá, sâu ăn quả' },
  { name: 'Bamectin 22.2WG', kind: 'Thuốc BVTV', activeIngredient: 'Abamectin', dose: '2-3g/16 lít', phiDays: 7, target: 'Sâu hại' },
  { name: 'Atdiphen 20SC', kind: 'Thuốc BVTV', activeIngredient: 'Dinotefuran 10% + Spirotetramat 10%', dose: '50ml/100 lít', phiDays: 7, target: 'Rầy' },
  { name: 'Amistar 250SC', kind: 'Thuốc BVTV', activeIngredient: 'Azoxystrobin 250 g/L', dose: '100ml/100 lít', phiDays: 7, target: 'Thán thư' },
  { name: 'Orande 280SC', kind: 'Thuốc BVTV', activeIngredient: 'Mandipropamid 250 g/L + Oxathiapiprolin 30 g/L', dose: '80ml/100 lít', phiDays: 7, target: 'Thối quả' },
  { name: 'Agri-Fos 400SL', kind: 'Thuốc BVTV', activeIngredient: 'Phosphorous acid', dose: '40ml/80 lít', phiDays: 1, target: 'Phòng nấm' },
  { name: 'Actinovate 1SP', kind: 'Thuốc BVTV', activeIngredient: 'Streptomyces lydicus', dose: '5g/8 lít', phiDays: 1, target: 'Xì mủ nứt thân' },
  { name: 'NPK 12-12-17 + TE', kind: 'Phân bón', activeIngredient: '', dose: '2 kg/gốc', phiDays: 0 },
  { name: 'NPK 13-13-21', kind: 'Phân bón', activeIngredient: '', dose: '2-5 kg/gốc', phiDays: 0 },
  { name: 'NPK 16-16-8 + 13S', kind: 'Phân bón', activeIngredient: '', dose: '2 kg/gốc', phiDays: 0 },
  { name: 'NPK 10-60-10', kind: 'Phân bón', activeIngredient: '', dose: '20-35g/25 lít', phiDays: 0 },
  { name: 'NPK 30-10-10 + TE', kind: 'Phân bón', activeIngredient: '', dose: '5-10g/8 lít', phiDays: 0 },
];

export const PESTICIDES = APPROVED_INPUTS.filter((input) => input.kind === 'Thuốc BVTV');

export const FERTILIZERS = APPROVED_INPUTS.filter((input) => input.kind === 'Phân bón');

export const OTHER_INPUT = 'Thuốc khác (không có trong danh mục)';

export const INPUT_OPTIONS = [...PESTICIDES.map((input) => input.name), OTHER_INPUT];

export const FERTILIZER_OPTIONS = FERTILIZERS.map((input) => input.name);

export function findApprovedInput(name: string | undefined) {
  return APPROVED_INPUTS.find((input) => input.name === name);
}

export function phiLabel(input: ApprovedInput | undefined) {
  return input && input.phiDays > 0 ? `${input.phiDays} ngày` : '';
}

export const ACTIVITY_TYPES = [
  { id: 'kiem-tra-vuon', label: 'Kiểm tra vườn', icon: 'search', needsInput: false },
  { id: 'phun-thuoc', label: 'Phun thuốc BVTV', icon: 'pipette', needsInput: true },
  { id: 'bon-phan', label: 'Bón phân', icon: 'leaf', needsInput: true },
  { id: 'phun-phan-bon-la', label: 'Phun phân bón lá', icon: 'droplet', needsInput: true },
  { id: 'tuoi-nuoc', label: 'Tưới nước', icon: 'droplet', needsInput: false },
  { id: 'thu-phan', label: 'Thụ phấn', icon: 'flower', needsInput: false },
  { id: 'tia-qua', label: 'Tỉa quả', icon: 'scissors', needsInput: false },
  { id: 'lam-co', label: 'Làm cỏ', icon: 'leaf', needsInput: false },
  { id: 'bon-voi', label: 'Bón vôi', icon: 'upload', needsInput: false },
  { id: 'xiet-nuoc', label: 'Xiết nước', icon: 'minus', needsInput: false },
  { id: 'thu-gom-vo-thuoc', label: 'Thu gom vỏ thuốc BVTV', icon: 'trash', needsInput: false },
  { id: 'khac', label: 'Khác', icon: 'more', needsInput: false },
] as const satisfies readonly { id: string; label: string; icon: IconName; needsInput: boolean }[];

export const PESTS = ['Bọ trĩ', 'Rệp sáp', 'Rầy xanh', 'Sâu ăn lá', 'Sâu đục quả', 'Nhện đỏ', 'Thán thư', 'Xì mủ nứt thân', 'Thối quả', 'Không phát hiện'];

export type LogStatus = 'Chưa đồng bộ' | 'Chờ duyệt' | 'Đã duyệt' | 'Bị trả lại';

export interface FarmLog extends Record<string, unknown> {
  id: string;
  date: string;
  stage: string;
  householdCode: string;
  household: string;
  garden: string;
  activity: string;
  pests?: string;
  input?: string;
  activeIngredient?: string;
  dose?: string;
  amount?: string;
  phi?: string;
  inApprovedList?: boolean;
  photos: string[];
  note?: string;
  syncedAt: string;
  flags: string[];
  status: LogStatus;
}

export const REVIEW_QUEUE: FarmLog[] = [
  {
    id: 'NK-0912-001',
    date: '09/12/2026',
    stage: 'Nở nhụy',
    householdCode: 'HO-001',
    household: 'Nguyễn Thái Phong',
    garden: 'Vườn 1',
    activity: 'Phun thuốc BVTV',
    pests: 'Bọ trĩ',
    input: 'Movento 150 OD',
    activeIngredient: 'Spirotetramat (min 96%)',
    dose: '16ml/16 lít',
    amount: '2 bình (32 lít)',
    phi: '7 ngày',
    inApprovedList: true,
    photos: ['IMG_0912_01.jpg', 'IMG_0912_02.jpg'],
    note: 'Kiểm tra vườn thấy bọ trĩ trên hoa, phun toàn tán.',
    syncedAt: '09/12/2026 09:42',
    flags: [],
    status: 'Chờ duyệt',
  },
  {
    id: 'NK-0912-002',
    date: '09/12/2026',
    stage: 'Nở nhụy',
    householdCode: 'HO-002',
    household: 'Võ Văn Tâm',
    garden: 'Vườn 1',
    activity: 'Phun thuốc BVTV',
    pests: 'Bọ trĩ',
    input: 'Regent 800WG',
    activeIngredient: 'Fipronil 800 g/kg',
    dose: '1 gói/16 lít',
    amount: '3 bình (48 lít)',
    phi: '',
    inApprovedList: false,
    photos: ['IMG_0912_05.jpg'],
    syncedAt: '09/12/2026 10:05',
    flags: ['Thuốc không có trong danh mục được phép: Regent 800WG', 'Thiếu thời gian cách ly'],
    status: 'Chờ duyệt',
  },
  {
    id: 'NK-0908-003',
    date: '08/12/2026',
    stage: 'Nở nhụy',
    householdCode: 'HO-003',
    household: 'Trần Văn Lợi',
    garden: 'Vườn 1',
    activity: 'Phun phân bón lá',
    input: 'NPK 10-60-10',
    dose: '20-35g/25 lít',
    amount: '4 bình (100 lít)',
    inApprovedList: true,
    photos: ['IMG_0812_01.jpg', 'IMG_0812_02.jpg'],
    syncedAt: '08/12/2026 17:20',
    flags: [],
    status: 'Chờ duyệt',
  },
  {
    id: 'NK-0907-004',
    date: '07/12/2026',
    stage: 'Nở nhụy',
    householdCode: 'HO-005',
    household: 'Lê Minh Trí',
    garden: 'Vườn 1',
    activity: 'Thụ phấn',
    photos: ['IMG_0712_01.jpg'],
    note: 'Thụ phấn bổ sung lúc 19–21 giờ.',
    syncedAt: '07/12/2026 21:30',
    flags: [],
    status: 'Chờ duyệt',
  },
];

export interface JournalEntry extends Record<string, unknown> {
  date: string;
  stage: string;
  activity: string;
  pest: string;
  treatment: string;
  activeIngredient: string;
  dose: string;
  phi: string;
}

export const PHONG_JOURNAL: JournalEntry[] = [
  { date: '31/05/2026', stage: 'Phục hồi sau thu hoạch', activity: 'Kiểm tra vườn', pest: 'Xì mủ nứt thân', treatment: 'Actinovate 1SP', activeIngredient: 'Streptomyces lydicus', dose: '5g/8 lít', phi: '1 ngày' },
  { date: '21/06/2026', stage: 'Phát triển lá', activity: 'Bón phân', pest: '', treatment: 'NPK 16-16-8 + 13S', activeIngredient: '', dose: '2 kg/gốc', phi: '' },
  { date: '27/07/2026', stage: 'Phát triển lá', activity: 'Kiểm tra vườn', pest: 'Bọ trĩ', treatment: 'Spinki 25SC', activeIngredient: 'Spinosad (min 85%)', dose: '16ml/16 lít', phi: '7 ngày' },
  { date: '18/08/2026', stage: 'Phát triển lá', activity: 'Thu gom vỏ thuốc BVTV', pest: '', treatment: 'Gom về thùng chứa', activeIngredient: '', dose: '', phi: '' },
  { date: '25/09/2026', stage: 'Xử lý ra hoa', activity: 'Kiểm tra vườn', pest: 'Thán thư', treatment: 'Amistar 250SC', activeIngredient: 'Azoxystrobin 250 g/L', dose: '100ml/100 lít', phi: '7 ngày' },
  { date: '18/10/2026', stage: 'Mắt cua', activity: 'Kiểm tra vườn', pest: 'Sâu hại', treatment: 'Bamectin 22.2WG', activeIngredient: 'Abamectin', dose: '2-3g/16 lít', phi: '7 ngày' },
  { date: '03/12/2026', stage: 'Nở nhụy', activity: 'Thụ phấn', pest: '', treatment: '', activeIngredient: '', dose: '', phi: '' },
  { date: '09/12/2026', stage: 'Nở nhụy', activity: 'Phun thuốc BVTV', pest: 'Bọ trĩ', treatment: 'Movento 150 OD', activeIngredient: 'Spirotetramat (min 96%)', dose: '16ml/16 lít', phi: '7 ngày' },
];

export const REJECTION_REASON =
  'Thuốc Regent 800WG (Fipronil) không có trong danh mục được phép. Kiểm tra lại tên thuốc đã dùng và chụp ảnh nhãn chai thuốc.';
