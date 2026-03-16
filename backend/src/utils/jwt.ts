import jwt from 'jsonwebtoken';
import { env } from '../config/env.js';
import { securityConfig } from '../config/security.js';

export type JwtPayload = { userId: number; email: string };

export function signAccessToken(payload: JwtPayload): string {
  return jwt.sign(payload, env.jwtAccessSecret, { expiresIn: securityConfig.accessTokenTtlSec });
}

export function signRefreshToken(payload: JwtPayload): string {
  return jwt.sign(payload, env.jwtRefreshSecret, { expiresIn: securityConfig.refreshTokenTtlSec });
}

export function verifyAccessToken(token: string): JwtPayload {
  return jwt.verify(token, env.jwtAccessSecret) as JwtPayload;
}

export function verifyRefreshToken(token: string): JwtPayload {
  return jwt.verify(token, env.jwtRefreshSecret) as JwtPayload;
}
