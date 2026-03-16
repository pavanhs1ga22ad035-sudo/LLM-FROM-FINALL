import { Request, Response } from 'express';
import { videoService } from './video.service.js';

export const videoController = {
  get(req: Request, res: Response) {
    res.json(videoService.getVideo(Number(req.params.videoId), req.user!.id));
  }
};
