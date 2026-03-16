import { env } from './env.js';

export const securityConfig = {
  accessTokenTtlSec: 15 * 60,
  refreshTokenTtlSec: 30 * 24 * 60 * 60,
  cookieName: 'refresh_token',
  cookieOptions: {
    httpOnly: true,
    secure: env.nodeEnv === 'production',
    sameSite: 'lax' as const,
    domain: env.cookieDomain,
    path: '/api/auth'
  }
};
