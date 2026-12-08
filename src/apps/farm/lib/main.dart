import 'package:flutter_web_plugins/url_strategy.dart';
import 'package:material_ui/material_ui.dart';

import 'app.dart';

void main() {
  // Path URLs (no '#') so the OIDC redirect /auth/callback resolves.
  usePathUrlStrategy();
  runApp(const FarmApp());
}
