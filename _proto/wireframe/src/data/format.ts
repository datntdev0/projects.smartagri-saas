const NUMBER = new Intl.NumberFormat('vi-VN', { maximumFractionDigits: 2 });

export function formatNumber(value: number) {
  return NUMBER.format(value);
}

export function formatHa(value: number) {
  return `${formatNumber(value)} ha`;
}

export function formatKg(value: number) {
  return `${formatNumber(value)} kg`;
}

export function formatVnd(value: number) {
  return `${formatNumber(value)} đ`;
}

export function parseNumber(value: string | undefined) {
  const normalized = (value ?? '').replace(/\./g, '').replace(',', '.').trim();
  const parsed = Number(normalized);
  return Number.isFinite(parsed) ? parsed : 0;
}
