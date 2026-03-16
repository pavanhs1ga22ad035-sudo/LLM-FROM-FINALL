import { createHash } from 'node:crypto';
import { securityConfig } from '../../config/security.js';
import { hashPassword, verifyPassword } from '../../utils/password.js';
import { signAccessToken, signRefreshToken, verifyRefreshToken } from '../../utils/jwt.js';
import { authStore } from './auth.store.js';

function hashToken(token: string): string {
  return createHash('sha256').update(token).digest('hex');
}

export const authService = {
  register(email: string, password: string, name: string) {
    const exists = authStore.findUserByEmail(email);
    if (exists) throw new Error('Email already exists');

    const user = authStore.createUser({
      email,
      name,
      password_hash: hashPassword(password)
    });

    return this.issueTokens(user.id, user.email);
  },

  login(email: string, password: string) {
    const user = authStore.findUserByEmail(email);
    if (!user || !verifyPassword(password, user.password_hash)) {
      throw new Error('Invalid credentials');
    }
    return this.issueTokens(user.id, user.email);
  },

  issueTokens(userId: number, email: string) {
    const accessToken = signAccessToken({ userId, email });
    const refreshToken = signRefreshToken({ userId, email });
    authStore.saveRefreshToken({
      user_id: userId,
      token_hash: hashToken(refreshToken),
      expires_at: Date.now() + securityConfig.refreshTokenTtlSec * 1000,
      revoked: false
    });

    return { accessToken, refreshToken };
  },

  refresh(refreshToken: string): string {
    const payload = verifyRefreshToken(refreshToken);
    const tokenRow = authStore.getRefreshToken(payload.userId, hashToken(refreshToken));
    if (!tokenRow || tokenRow.revoked || tokenRow.expires_at < Date.now()) {
      throw new Error('Refresh token invalid');
    }

    return signAccessToken({ userId: payload.userId, email: payload.email });
  },

  logout(refreshToken: string): void {
    const payload = verifyRefreshToken(refreshToken);
    authStore.revokeRefreshToken(payload.userId, hashToken(refreshToken));
  }
};
