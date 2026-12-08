import { Request } from 'express';

export const withImageUrl = <T extends { image: string }>(req: Request, record: T): T => ({
  ...record,
  image: new URL(record.image, `${req.protocol}://${req.get('host')}/`).href,
});
