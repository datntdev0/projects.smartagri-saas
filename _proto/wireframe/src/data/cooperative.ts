export const COOPERATIVE = {
  name: 'HTX Sầu riêng Mỹ Phú',
  shortName: 'HTX Mỹ Phú',
  taxCode: '1201634587',
  phone: '0273 3851 246',
  email: 'lienhe@htxmyphu.vn',
  address: 'Ấp Mỹ Phú, xã Ngũ Hiệp, tỉnh Đồng Tháp',
  crops: 'Sầu riêng (Ri 6, Dona)',
  memberCount: 42,
};

export const LEGAL = {
  registrationNo: '53.07.G.000318',
  registrationDate: '14/05/2019',
  representative: 'Trần Thị Mai',
  position: 'Giám đốc',
  regimes: ['Thông tư 71/2019/TT-BTC (chế độ kế toán HTX)', 'Thông tư 133/2016/TT-BTC'],
  fiscalYearStarts: ['01/01', '01/04', '01/07'],
};

export const REGIONAL = {
  languages: ['Tiếng Việt', 'English'],
  timeZones: ['(UTC+07:00) Hà Nội, TP. Hồ Chí Minh'],
  currencies: ['VND – Việt Nam đồng'],
  dateFormats: ['dd/MM/yyyy', 'yyyy-MM-dd'],
  logoFile: 'logo-htx-my-phu.png',
};

export type StaffRole = 'Quản trị viên' | 'Cán bộ kỹ thuật' | 'Kế toán' | 'Nông dân';

export const STAFF_ROLES: StaffRole[] = ['Quản trị viên', 'Cán bộ kỹ thuật', 'Kế toán'];

export const PEOPLE = {
  admin: { name: 'Trần Thị Mai', email: 'mai.tran@htxmyphu.vn', phone: '0909 412 785', role: 'Quản trị viên' as StaffRole },
  officer: { name: 'Lê Văn Hùng', contact: '0918 226 431', role: 'Cán bộ kỹ thuật' as StaffRole },
  accountant: { name: 'Phạm Ngọc Hân', contact: 'han.pham@htxmyphu.vn', role: 'Kế toán' as StaffRole },
};
