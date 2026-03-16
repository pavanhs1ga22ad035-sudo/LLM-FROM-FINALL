import { Request, Response } from 'express';
import { securityConfig } from '../../config/security.js';
import { authService } from './auth.service.js';
import { loginSchema, registerSchema } from './auth.validator.js';

export const authController = {
  register(req: Request, res: Response) {
    const parsed = registerSchema.parse(req.body);
    const tokens = authService.register(parsed.email, parsed.password, parsed.name);
    res.cookie(securityConfig.cookieName, tokens.refreshToken, securityConfig.cookieOptions);
    res.status(201).json({ accessToken: tokens.accessToken });
  },

  login(req: Request, res: Response) {
    const parsed = loginSchema.parse(req.body);
    const tokens = authService.login(parsed.email, parsed.password);
    res.cookie(securityConfig.cookieName, tokens.refreshToken, securityConfig.cookieOptions);
    res.json({ accessToken: tokens.accessToken });
  },

  refresh(req: Request, res: Response) {
    const refreshToken = req.cookies[securityConfig.cookieName] as string | undefined;
    if (!refreshToken) return res.status(401).json({ message: 'Missing refresh token' });

    const accessToken = authService.refresh(refreshToken);
    return res.json({ accessToken });
  },

  logout(req: Request, res: Response) {
    const refreshToken = req.cookies[securityConfig.cookieName] as string | undefined;
    if (refreshToken) authService.logout(refreshToken);
    res.clearCookie(securityConfig.cookieName, securityConfig.cookieOptions);
    res.status(204).send();
  }
};
