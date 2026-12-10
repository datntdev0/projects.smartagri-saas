export interface Citizen extends Record<string, unknown> {
  id: string;
  name: string;
  idNo: string;
  birthDate: string;
  phone: string;
  address: string;
}

const MY_PHU = 'Ấp Mỹ Phú, xã Ngũ Hiệp, tỉnh Đồng Tháp';

export const CITIZENS: Citizen[] = [
  { id: 'CD-0001', name: 'Lê Thị Thu', idNo: '082182006731', birthDate: '04/09/1982', phone: '0907 334 120', address: MY_PHU },
  { id: 'CD-0002', name: 'Võ Văn Tâm', idNo: '082075003318', birthDate: '17/02/1975', phone: '0919 274 530', address: MY_PHU },
  { id: 'CD-0003', name: 'Trần Văn Lợi', idNo: '082068001942', birthDate: '23/11/1968', phone: '0977 108 662', address: MY_PHU },
  { id: 'CD-0004', name: 'Huỳnh Thị Bé', idNo: '082185007205', birthDate: '08/05/1985', phone: '0868 451 297', address: MY_PHU },
  { id: 'CD-0005', name: 'Lê Minh Trí', idNo: '082090002864', birthDate: '30/07/1990', phone: '0903 662 815', address: MY_PHU },
];

export const NEW_CITIZEN = { name: 'Nguyễn Thái Phong', idNo: '082079004512', birthDate: '12/03/1979', phone: '0938 517 264', address: MY_PHU };

export function nextCitizenId(citizens: Citizen[]) {
  return `CD-${String(citizens.length + 1).padStart(4, '0')}`;
}

export function searchCitizens(citizens: Citizen[], query: string) {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  return citizens.filter((c) => [c.name, c.idNo, c.phone.replace(/\s/g, '')].some((field) => field.toLowerCase().includes(q.replace(/\s/g, ''))) || c.name.toLowerCase().includes(q));
}

export function findCitizenByIdNo(citizens: Citizen[], idNo: string) {
  return citizens.find((c) => c.idNo === idNo.trim());
}
