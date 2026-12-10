export type TrapType = 'Bẫy dính' | 'Bẫy dẫn dụ';

export interface Trap extends Record<string, unknown> {
  name: string;
  householdCode: string;
  type: TrapType;
  location: string;
  gps: string;
  placedOn: string;
}

export interface SurveyPoint extends Record<string, unknown> {
  id: string;
  householdCode: string;
  gps: string;
}

export interface SurveyRound extends Record<string, unknown> {
  date: string;
  investigator: string;
  fruitFlies: number;
  mealybugs: number;
  trapsDone: number;
  pointsDone: number;
  finding?: string;
}

const LOCATION = 'Ấp Mỹ Phú, xã Ngũ Hiệp, tỉnh Đồng Tháp';

export const TRAP_TYPES: { type: TrapType; code: string }[] = [
  { type: 'Bẫy dính', code: 'BD' },
  { type: 'Bẫy dẫn dụ', code: 'BDD' },
];

export function trapName(head: string, number: number, type: TrapType) {
  const code = TRAP_TYPES.find((t) => t.type === type)!.code;
  return `${head} - ${String(number).padStart(2, '0')} - ${code}`;
}

export const TRAPS: Trap[] = [
  { name: 'Nguyễn Thái Phong - 01 - BD', householdCode: 'HO-001', type: 'Bẫy dính', location: LOCATION, gps: '10.38455, 106.05912', placedOn: '20/03/2026' },
  { name: 'Nguyễn Thái Phong - 02 - BD', householdCode: 'HO-001', type: 'Bẫy dính', location: LOCATION, gps: '10.38472, 106.05935', placedOn: '20/03/2026' },
  { name: 'Nguyễn Thái Phong - 03 - BDD', householdCode: 'HO-001', type: 'Bẫy dẫn dụ', location: LOCATION, gps: '10.38510, 106.06008', placedOn: '20/03/2026' },
  { name: 'Võ Văn Tâm - 01 - BD', householdCode: 'HO-002', type: 'Bẫy dính', location: LOCATION, gps: '10.38376, 106.05768', placedOn: '20/03/2026' },
  { name: 'Võ Văn Tâm - 02 - BDD', householdCode: 'HO-002', type: 'Bẫy dẫn dụ', location: LOCATION, gps: '10.38391, 106.05784', placedOn: '20/03/2026' },
  { name: 'Trần Văn Lợi - 01 - BD', householdCode: 'HO-003', type: 'Bẫy dính', location: LOCATION, gps: '10.38615, 106.06142', placedOn: '21/03/2026' },
  { name: 'Trần Văn Lợi - 02 - BD', householdCode: 'HO-003', type: 'Bẫy dính', location: LOCATION, gps: '10.38633, 106.06167', placedOn: '21/03/2026' },
  { name: 'Huỳnh Thị Bé - 01 - BD', householdCode: 'HO-004', type: 'Bẫy dính', location: LOCATION, gps: '10.38288, 106.05686', placedOn: '21/03/2026' },
  { name: 'Lê Minh Trí - 01 - BD', householdCode: 'HO-005', type: 'Bẫy dính', location: LOCATION, gps: '10.38697, 106.05873', placedOn: '21/03/2026' },
];

export const SURVEY_POINTS: SurveyPoint[] = TRAPS.map((trap, index) => ({ id: `DT-${String(index + 1).padStart(2, '0')}`, householdCode: trap.householdCode, gps: trap.gps }));

export const NEW_TRAP = { householdCode: 'HO-005', number: 2, type: 'Bẫy dẫn dụ' as TrapType, gps: '10.38712, 106.05891', placedOn: '23/12/2026' };

export const ROUND_HISTORY: SurveyRound[] = [
  { date: '25/11/2026', investigator: 'Lê Văn Hùng', fruitFlies: 0, mealybugs: 0, trapsDone: 9, pointsDone: 9 },
  { date: '09/12/2026', investigator: 'Lê Văn Hùng', fruitFlies: 2, mealybugs: 0, trapsDone: 9, pointsDone: 9 },
];

export const NEXT_ROUND_DATE = '23/12/2026';

export const SURVEY_INTERVAL = '2 tuần/lần';

export const FRUIT_FLY_THRESHOLD = 5;

export const MEALYBUG_DENSITIES = ['Không có', 'Nhẹ', 'Trung bình', 'Nặng'];

export const MONITORED_PESTS = [
  { name: 'Ruồi đục quả', scientific: 'Bactrocera correcta', method: 'Treo bẫy dẫn dụ và bẫy dính màu vàng; đếm số ruồi trên bẫy; thay mồi sau mỗi lần ghi kết quả.', requirement: '6 bẫy/ha' },
  { name: 'Rệp sáp', scientific: 'Dysmicoccus neobrevipes, Planococcus minor, Pseudococcus jackbeardsleyi, Planococcus lilacinus, Exallomochlus hispidus', method: 'Điều tra 5 điểm ngẫu nhiên trên vườn (gốc cây, trái, nách lá, cành gần thân); ghi số rệp trung bình.', requirement: '5 bẫy/ha' },
];

export const TRAINING_TOPICS = [
  'Nhận diện sâu bệnh chính',
  'Quản lý dịch hại tổng hợp (IPM)',
  'Ghi chép nhật ký canh tác',
  'Kỹ thuật kiểm tra vườn',
];

export const INVESTIGATORS = ['Lê Văn Hùng', 'Nguyễn Thái Phong', 'Trần Văn Lợi'];
