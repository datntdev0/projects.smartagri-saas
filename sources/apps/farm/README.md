# Smartagri Farm (Flutter, web-first)

Offline-first farming logs for farmers. Scaffold only; no business screens yet.
Not part of the pnpm workspace. Pinned toolchain: Flutter 3.50.2 / Dart 3.14.2
(see `.fvmrc`).

- Gateway: `http://localhost:5000` (Farm `/srv-farm/`, Admin `/srv-admin/`)
- IdP: `http://localhost:5001/`, client `app-farm`, redirect
  `http://localhost:5174/auth/callback` (code + PKCE; not wired yet)

## Run locally

```sh
flutter pub get
flutter run -d web-server --web-port 5174 --dart-define=GATEWAY_URL=http://localhost:5000
```

## Build

```sh
flutter build web --dart-define=GATEWAY_URL=http://localhost:5000
```

Output is in `build/web` (served as static files by the `app-farm` container).
The server must fall back to `index.html` for unknown paths (path URL
strategy, e.g. `/auth/callback`).

## Checks

```sh
flutter analyze
flutter test
```

## Layout

- `lib/core/config/app_config.dart` - gateway URL (`GATEWAY_URL`) and OIDC constants
- `lib/core/storage/local_store.dart` - `LocalStore` interface + sembast (web) impl, not opened at startup
- `lib/features/<feature>/{data,domain,presentation}`
