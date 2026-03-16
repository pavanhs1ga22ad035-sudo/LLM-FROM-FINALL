import { Router } from 'express';
import { authMiddleware } from '../../middleware/authMiddleware.js';
import { videoController } from './video.controller.js';

export const videoRoutes = Router();

videoRoutes.get('/:videoId', authMiddleware, videoController.get);
