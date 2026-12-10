export const GROWING_AREA = {
  code: '82-PUC-SR0001-00714',
  nameVi: 'VÙNG TRỒNG SẦU RIÊNG MỸ PHÚ 01',
  nameEn: "MY PHU 01 DURIAN'S ORCHARD",
  addressVi: 'Ấp Mỹ Phú, xã Ngũ Hiệp, tỉnh Đồng Tháp',
  addressEn: 'My Phu Hamlet, Ngu Hiep Commune, Dong Thap Province',
  crop: 'Sầu riêng',
  varieties: 'Ri 6, Dona',
  exportVarieties: 'RI 6, DONA',
  owner: 'Nguyễn Thái Phong',
  storage: 'Kho vật tư HTX, ấp Mỹ Phú',
  packingDistanceKm: 12,
  issuedOn: '15/03/2026',
  validUntil: '15/03/2029',
  issuer: 'Chi cục Trồng trọt và BVTV tỉnh Đồng Tháp',
  markets: ['Xuất khẩu Trung Quốc', 'Nội địa', 'Xuất khẩu khác'],
  packingFacilities: ['Cơ sở đóng gói Hưng Thịnh – VN-DTPH-0215', 'Cơ sở đóng gói Tân Phát – VN-DTPH-0187'],
  issuers: ['Chi cục Trồng trọt và BVTV tỉnh Đồng Tháp', 'Cục Bảo vệ thực vật'],
  householdCount: 5,
  plotCount: 6,
  areaHa: 5.1,
};

export const DUPLICATE_AREA_CODE = '82-PUC-SR0001-00001';

export const PENDING_AREA = {
  nameVi: 'VÙNG TRỒNG SẦU RIÊNG MỸ PHÚ 02',
  nameEn: "MY PHU 02 DURIAN'S ORCHARD",
  submittedOn: '28/10/2026',
  householdCount: 3,
  areaHa: 2.4,
  issuedCode: '82-PUC-SR0001-00802',
};

export const DOSSIER_SECTIONS = [
  'Thông tin vùng trồng và định vị các hộ',
  'Ảnh flycam vùng trồng',
  'Kho chứa vật tư và danh sách ra vào kho',
  'Quy trình thu hoạch',
  'Sổ nhật ký canh tác của từng hộ',
  'Bẫy giám sát và sổ ghi chép sinh vật gây hại',
  'Đào tạo kiểm soát sâu bệnh',
  'Phiếu điều tra vùng trồng (种植场调查表)',
];

export interface GrowthStage extends Record<string, unknown> {
  no: number;
  name: string;
  start: string;
  end: string;
  work: string;
}

export const SEASON = {
  name: 'Niên vụ 2027',
  cropYear: '2027',
  start: '15/05/2026',
  expectedHarvest: '21/04/2027',
  procedure: 'Quy trình canh tác sầu riêng – VietGAP (7 giai đoạn)',
  yieldPerHa: 18,
};

export const PREVIOUS_SEASON = { name: 'Niên vụ 2026', start: '15/05/2025', expectedHarvest: '23/04/2026', stage: 'Thu hoạch' };

export const GROWTH_STAGES: GrowthStage[] = [
  { no: 1, name: 'Phục hồi sau thu hoạch', start: '15/05/2026', end: '14/06/2026', work: 'Tỉa cành, vệ sinh vườn, bón vôi, phòng xì mủ nứt thân' },
  { no: 2, name: 'Phát triển lá', start: '15/06/2026', end: '14/09/2026', work: 'Bón phân tạo cơi đọt, phòng rầy, bọ trĩ, thán thư' },
  { no: 3, name: 'Xử lý ra hoa', start: '15/09/2026', end: '28/09/2026', work: 'Bón lân tạo mầm hoa, xiết nước, phủ bạt, phun Paclobutrazol' },
  { no: 4, name: 'Mắt cua', start: '29/09/2026', end: '30/11/2026', work: 'Dở bạt, bón phân nuôi bông, tỉa bông, phòng thán thư' },
  { no: 5, name: 'Nở nhụy', start: '01/12/2026', end: '15/12/2026', work: 'Thụ phấn bổ sung, phun Canxi – Bo, phòng bọ trĩ' },
  { no: 6, name: 'Phát triển trái', start: '16/12/2026', end: '20/04/2027', work: 'Tỉa quả, bón phân nuôi trái, phòng sâu đục quả, rệp sáp, thối quả' },
  { no: 7, name: 'Thu hoạch', start: '21/04/2027', end: '15/05/2027', work: 'Kiểm tra thời gian cách ly, cắt trái, không để trái chạm đất' },
];
