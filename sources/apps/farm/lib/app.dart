import 'package:material_ui/material_ui.dart';

import 'features/auth/presentation/auth_callback_page.dart';
import 'features/home/presentation/home_page.dart';

/// Route paths used by the app.
abstract final class AppRoutes {
  static const home = '/';
  static const authCallback = '/auth/callback';
}

class FarmApp extends StatelessWidget {
  const FarmApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'Smartagri Farm',
      theme: ThemeData(
        colorScheme: ColorScheme.fromSeed(seedColor: Colors.green),
        useMaterial3: true,
      ),
      initialRoute: AppRoutes.home,
      onGenerateRoute: _onGenerateRoute,
    );
  }

  static Route<void> _onGenerateRoute(RouteSettings settings) {
    final path = Uri.tryParse(settings.name ?? '')?.path ?? AppRoutes.home;
    final Widget page = switch (path) {
      AppRoutes.authCallback => const AuthCallbackPage(),
      _ => const HomePage(),
    };
    return MaterialPageRoute<void>(settings: settings, builder: (_) => page);
  }
}
