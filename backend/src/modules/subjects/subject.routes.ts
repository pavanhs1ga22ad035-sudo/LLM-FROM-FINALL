import { Router } from 'express';
import { authMiddleware } from '../../middleware/authMiddleware.js';
import { subjectController } from './subject.controller.js';

export const subjectRoutes = Router();

subjectRoutes.get('/', subjectController.list);
subjectRoutes.get('/:subjectId', subjectController.get);
subjectRoutes.get('/:subjectId/tree', authMiddleware, subjectController.tree);
subjectRoutes.get('/:subjectId/first-video', authMiddleware, subjectController.firstVideo);
