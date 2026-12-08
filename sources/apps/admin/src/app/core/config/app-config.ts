import { InjectionToken } from '@angular/core';

export interface OidcConfig {
  authority: string;
  clientId: string;
  redirectUri: string;
  postLogoutRedirectUri: string;
  scope: string;
  responseType: 'code';
}

export interface AppConfig {
  gatewayUrl: string;
  oidc: OidcConfig;
}

/** Environment-driven defaults (local development). Override per environment at build/deploy time. */
export const appConfig: AppConfig = {
  gatewayUrl: 'http://localhost:5000',
  oidc: {
    authority: 'http://localhost:5001/',
    clientId: 'app-admin',
    redirectUri: 'http://localhost:4200/auth/callback',
    postLogoutRedirectUri: 'http://localhost:4200/',
    scope: 'openid profile email offline_access api',
    responseType: 'code', // Authorization Code + PKCE
  },
};

export const APP_CONFIG = new InjectionToken<AppConfig>('APP_CONFIG');
