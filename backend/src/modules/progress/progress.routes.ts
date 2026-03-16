import { Router } from 'express';
import { authMiddleware } from '../../middleware/authMiddleware.js';
import { progressController } from './progress.controller.js';

export const progressRoutes = Router();

progressRoutes.get('/subjects/:subjectId', authMiddleware, progressController.getSubjectProgress);
progressRoutes.get('/videos/:videoId', authMiddleware, progressController.getVideoProgress);
progressRoutes.post('/videos/:videoId', authMiddleware, progressController.upsertVideoProgress);
