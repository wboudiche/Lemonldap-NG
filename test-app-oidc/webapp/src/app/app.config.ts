import { APP_INITIALIZER, ApplicationConfig } from '@angular/core';
import { provideRouter } from '@angular/router';
import { RuntimeEnvService } from './runtime-env.service';

import { routes } from './app.routes';
import { provideHttpClient } from '@angular/common/http';
import { AuthConfig, OAuthService, provideOAuthClient } from 'angular-oauth2-oidc';


function initializeOAuth(oauthService: OAuthService, env: RuntimeEnvService): Promise<void> {
  return new Promise((resolve) => {
    oauthService.configure({
      issuer: env.getEnv('ISSUER', 'http://auth-01.cnam.tn/'),
      tokenEndpoint: env.getEnv('TOKEN_ENDPOINT', 'http://auth-01.cnam.tn/oauth2/token'),
      redirectUri: env.getEnv('REDIRECT_URI', 'http://10.1.10.32:4300'),
      clientId: env.getEnv('CLIENT_ID', 'webapp'),
      responseType: 'code',
      scope: env.getEnv('SCOPE', 'openid profile'),
      requireHttps: false
    });
    oauthService.setupAutomaticSilentRefresh();
    oauthService.loadDiscoveryDocument().then(() => resolve());
  });
}

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes),
    provideHttpClient(),
    provideOAuthClient(),
    {
      provide: APP_INITIALIZER,
      useFactory: (oauthService: OAuthService, env: RuntimeEnvService) => () => initializeOAuth(oauthService, env),
      multi: true,
      deps: [OAuthService, RuntimeEnvService]
    }
  ]
};
