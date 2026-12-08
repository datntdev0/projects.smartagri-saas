/// Static application configuration.
///
/// The gateway URL can be overridden at build/run time with
/// `--dart-define=GATEWAY_URL=...`.
abstract final class AppConfig {
  static const gatewayUrl = String.fromEnvironment(
    'GATEWAY_URL',
    defaultValue: 'http://localhost:5000',
  );

  /// Farm service base path behind the API gateway.
  static const farmApiBase = '$gatewayUrl/srv-farm/';

  /// Admin service base path behind the API gateway.
  static const adminApiBase = '$gatewayUrl/srv-admin/';

  static const oidc = OidcConfig();
}

/// OpenIddict IdP settings (authorization code + PKCE). Not used yet.
class OidcConfig {
  const OidcConfig();

  final String authority = 'http://localhost:5001/';
  final String clientId = 'app-farm';
  final String redirectUri = 'http://localhost:5174/auth/callback';
  final List<String> scopes = const [
    'openid',
    'profile',
    'email',
    'offline_access',
    'api',
  ];
}
