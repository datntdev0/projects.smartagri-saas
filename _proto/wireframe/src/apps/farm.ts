import { Button, MobileShell, type NavItem } from '../components';
import type { Child } from '../runtime/h';
import type { ScreenContext } from '../runtime/prototype';
import { OUT_OF_JOURNEY } from './admin';

export type FarmTabId = 'vuon' | 'nhat-ky' | 'thu-hoach' | 'thong-bao' | 'tai-khoan';

export const FARM_TABS: NavItem[] = [
  { id: 'vuon', label: 'Vườn', icon: 'home' },
  { id: 'nhat-ky', label: 'Nhật ký', icon: 'file' },
  { id: 'thong-bao', label: 'Thông báo', icon: 'bell' },
  { id: 'tai-khoan', label: 'Tài khoản', icon: 'user' },
];

export const FARM_TABS_HARVEST: NavItem[] = [
  { id: 'vuon', label: 'Vườn', icon: 'home' },
  { id: 'thu-hoach', label: 'Thu hoạch', icon: 'cart' },
  { id: 'thong-bao', label: 'Thông báo', icon: 'bell' },
  { id: 'tai-khoan', label: 'Tài khoản', icon: 'user' },
];

export const ONLINE_LABEL = 'Trực tuyến';
export const OFFLINE_LABEL = 'Ngoại tuyến';
export const OFFLINE_BANNER = 'Đang ngoại tuyến. Nhật ký sẽ được lưu trên máy và tự đồng bộ khi có mạng.';

export interface ConnectionState {
  online: boolean;
}

export interface FarmShellOptions {
  title: Child;
  onBack?: () => void;
  tabs?: NavItem[];
  activeTab?: FarmTabId;
  routes?: Partial<Record<FarmTabId, string>>;
  onToggleOnline?: (online: boolean) => void;
}

export function ConnectionToggle(online: boolean, onToggle: (online: boolean) => void) {
  return Button(online ? ONLINE_LABEL : OFFLINE_LABEL, {
    variant: 'ghost',
    size: 'sm',
    icon: online ? 'wifi' : 'wifi-off',
    title: 'Bật / tắt kết nối (mô phỏng)',
    onClick: () => onToggle(!online),
  });
}

export function navigateFarm<S>(ctx: ScreenContext<S>, routes: Partial<Record<FarmTabId, string>>, id: string) {
  const screen = routes[id as FarmTabId];
  if (screen) ctx.go(screen);
  else ctx.toast(OUT_OF_JOURNEY);
}

export function toggleOnline<S extends ConnectionState>(ctx: ScreenContext<S>, online: boolean) {
  ctx.set({ online } as Partial<S>);
}

export function farmShell<S extends ConnectionState>(ctx: ScreenContext<S>, opts: FarmShellOptions, ...content: Child[]) {
  const routes = opts.routes ?? {};
  const onToggle = opts.onToggleOnline ?? ((online: boolean) => toggleOnline(ctx, online));
  return MobileShell(
    {
      title: opts.title,
      onBack: opts.onBack,
      actions: ConnectionToggle(ctx.state.online, onToggle),
      tabs: opts.activeTab ? (opts.tabs ?? FARM_TABS) : undefined,
      activeTab: opts.activeTab,
      onTab: (id) => navigateFarm(ctx, routes, id),
    },
    ...content,
  );
}
