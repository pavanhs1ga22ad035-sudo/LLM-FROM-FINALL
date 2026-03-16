import { Request, Response } from 'express';
import { z } from 'zod';
import { progressService } from './progress.service.js';

const upsertSchema = z.object({
  last_position_seconds: z.number().min(0),
  is_completed: z.boolean().optional().default(false)
});

export const progressController = {
  getSubjectProgress(req: Request, res: Response) {
    res.json(progressService.getSubjectProgress(req.user!.id, Number(req.params.subjectId)));
  },
  getVideoProgress(req: Request, res: Response) {
    res.json(progressService.getVideoProgress(req.user!.id, Number(req.params.videoId)));
  },
  upsertVideoProgress(req: Request, res: Response) {
    const body = upsertSchema.parse(req.body);
    const row = progressService.upsertVideoProgress(
      req.user!.id,
      Number(req.params.videoId),
      body.last_position_seconds,
      body.is_completed
    );
    res.json(row);
  }
};
