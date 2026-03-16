import { User } from '../users/user.model.js';

type RefreshRow = {
  user_id: number;
  token_hash: string;
  expires_at: number;
  revoked: boolean;
};

let userSeq = 1;
const users: User[] = [];
const refreshTokens: RefreshRow[] = [];

export const authStore = {
  createUser(input: Omit<User, 'id' | 'created_at' | 'updated_at'>): User {
    const now = new Date().toISOString();
    const user = { ...input, id: userSeq++, created_at: now, updated_at: now };
    users.push(user);
    return user;
  },
  findUserByEmail(email: string): User | undefined {
    return users.find((u) => u.email === email);
  },
  findUserById(id: number): User | undefined {
    return users.find((u) => u.id === id);
  },
  saveRefreshToken(row: RefreshRow): void {
    refreshTokens.push(row);
  },
  getRefreshToken(userId: number, tokenHash: string): RefreshRow | undefined {
    return refreshTokens.find((t) => t.user_id === userId && t.token_hash === tokenHash);
  },
  revokeRefreshToken(userId: number, tokenHash: string): void {
    const token = refreshTokens.find((t) => t.user_id === userId && t.token_hash === tokenHash);
    if (token) token.revoked = true;
  }
};
