export interface Plot extends Record<string, unknown> {
  id: string;
  householdCode: string;
  name: string;
  areaHa: number;
  crop: string;
  variety: string;
  trees: number;
  located: boolean;
  gps?: string;
}

export interface Household extends Record<string, unknown> {
  code: string;
  head: string;
  phone: string;
  memberCode?: string;
}

export const HOUSEHOLDS: Household[] = [
  { code: 'HO-001', head: 'Nguyễn Thái Phong', phone: '0938 517 264', memberCode: 'XV-018' },
  { code: 'HO-002', head: 'Võ Văn Tâm', phone: '0919 274 530', memberCode: 'XV-021' },
  { code: 'HO-003', head: 'Trần Văn Lợi', phone: '0977 108 662', memberCode: 'XV-007' },
  { code: 'HO-004', head: 'Huỳnh Thị Bé', phone: '0868 451 297', memberCode: 'XV-030' },
  { code: 'HO-005', head: 'Lê Minh Trí', phone: '0903 662 815', memberCode: 'XV-012' },
  { code: 'HO-006', head: 'Đặng Văn Út', phone: '0945 120 778', memberCode: 'XV-035' },
];

export const PLOTS: Plot[] = [
  { id: 'HO-001-1', householdCode: 'HO-001', name: 'Vườn 1', areaHa: 0.7, crop: 'Sầu riêng', variety: 'Ri 6', trees: 140, located: true, gps: '10.3846, 106.0592' },
  { id: 'HO-001-2', householdCode: 'HO-001', name: 'Vườn 2', areaHa: 0.5, crop: 'Sầu riêng', variety: 'Ri 6', trees: 95, located: true, gps: '10.3851, 106.0601' },
  { id: 'HO-002-1', householdCode: 'HO-002', name: 'Vườn 1', areaHa: 0.8, crop: 'Sầu riêng', variety: 'Ri 6', trees: 160, located: true, gps: '10.3838, 106.0577' },
  { id: 'HO-003-1', householdCode: 'HO-003', name: 'Vườn 1', areaHa: 1.5, crop: 'Sầu riêng', variety: 'Dona', trees: 280, located: true, gps: '10.3862, 106.0615' },
  { id: 'HO-004-1', householdCode: 'HO-004', name: 'Vườn 1', areaHa: 0.6, crop: 'Sầu riêng', variety: 'Ri 6', trees: 120, located: true, gps: '10.3829, 106.0569' },
  { id: 'HO-005-1', householdCode: 'HO-005', name: 'Vườn 1', areaHa: 1.0, crop: 'Sầu riêng', variety: 'Dona', trees: 190, located: true, gps: '10.3870, 106.0588' },
  { id: 'HO-006-1', householdCode: 'HO-006', name: 'Vườn 1', areaHa: 0.9, crop: 'Sầu riêng', variety: 'Ri 6', trees: 170, located: false },
];

export const HOUSEHOLD_HEAD_BY_CODE: Record<string, string> = Object.fromEntries(HOUSEHOLDS.map((h) => [h.code, h.head]));

export function householdHead(code: string) {
  return HOUSEHOLD_HEAD_BY_CODE[code] ?? code;
}

export function sumArea(plots: Plot[]) {
  return plots.reduce((total, plot) => total + plot.areaHa, 0);
}
