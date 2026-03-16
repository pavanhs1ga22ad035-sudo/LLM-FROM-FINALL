export type AuthState = {
  user: { id: number; email: string } | null;
  accessToken: string | null;
  isAuthenticated: boolean;
};
