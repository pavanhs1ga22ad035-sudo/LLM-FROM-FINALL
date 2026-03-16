import dotenv from 'dotenv';

dotenv.config();

export const env = {
  nodeEnv: process.env.NODE_ENV ?? 'development',
  port: Number(process.env.PORT ?? 4000),
  jwtAccessSecret: process.env.JWT_ACCESS_SECRET ?? 'dev_access_secret',
  jwtRefreshSecret: process.env.JWT_REFRESH_SECRET ?? 'dev_refresh_secret',
  corsOrigin: process.env.CORS_ORIGIN ?? 'http://localhost:3000',
  cookieDomain: process.env.COOKIE_DOMAIN ?? 'localhost'
};
