import { AppShell, type NavItem } from '../components';
import type { Child } from '../runtime/h';
import type { ScreenContext } from '../runtime/prototype';
import { COOPERATIVE } from '../data/cooperative';

export type AdminNavId = 'tong-quan' | 'xa-vien' | 'ho' | 'vung-trong' | 'sau-benh' | 'mua-vu' | 'nhat-ky' | 'htx' | 'nguoi-dung';

export const ADMIN_NAV: NavItem[] = [
  { id: 'tong-quan', label: 'Tổng quan', icon: 'home' },
  { id: 'xa-vien', label: 'Xã viên', icon: 'users' },
  { id: 'ho', label: 'Hộ trồng trọt', icon: 'leaf' },
  { id: 'vung-trong', label: 'Vùng trồng', icon: 'map' },
  { id: 'sau-benh', label: 'Giám sát sâu bệnh', icon: 'alert' },
  { id: 'mua-vu', label: 'Mùa vụ', icon: 'calendar' },
  { id: 'nhat-ky', label: 'Duyệt nhật ký', icon: 'file' },
  { id: 'htx', label: 'Hợp tác xã', icon: 'settings', group: 'Quản trị' },
  { id: 'nguoi-dung', label: 'Người dùng', icon: 'user' },
];

export const ADMIN_BRAND = `Smartagri · ${COOPERATIVE.shortName}`;

export const OUT_OF_JOURNEY = 'Not part of this journey';

export interface AdminShellOptions {
  active: AdminNavId;
  user: string;
  routes?: Partial<Record<AdminNavId, string>>;
}

export function navigateAdmin<S>(ctx: ScreenContext<S>, routes: Partial<Record<AdminNavId, string>>, id: string) {
  const screen = routes[id as AdminNavId];
  if (screen) ctx.go(screen);
  else ctx.toast(OUT_OF_JOURNEY);
}

export function adminShell<S>(ctx: ScreenContext<S>, opts: AdminShellOptions, ...content: Child[]) {
  const routes = opts.routes ?? {};
  return AppShell(
    {
      brand: ADMIN_BRAND,
      nav: ADMIN_NAV,
      active: opts.active,
      user: opts.user,
      onNavigate: (id) => navigateAdmin(ctx, routes, id),
    },
    ...content,
  );
}
