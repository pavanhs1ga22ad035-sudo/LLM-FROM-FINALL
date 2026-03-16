import { Request, Response } from 'express';
import { subjectService } from './subject.service.js';

export const subjectController = {
  list(_req: Request, res: Response) {
    res.json(subjectService.listSubjects());
  },
  get(req: Request, res: Response) {
    res.json(subjectService.getSubject(Number(req.params.subjectId)));
  },
  tree(req: Request, res: Response) {
    res.json(subjectService.getSubjectTree(Number(req.params.subjectId), req.user!.id));
  },
  firstVideo(req: Request, res: Response) {
    res.json(subjectService.getFirstUnlockedVideo(Number(req.params.subjectId), req.user!.id));
  }
};
