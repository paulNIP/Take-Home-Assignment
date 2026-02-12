import { Router, Request, Response } from 'express';

const router = Router();

// GET /api/health - Health check
router.get('/', (req: Request, res: Response) => {
  res.status(200).json({
    success: true,
    message: 'API is healthy',
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
  });
});

export default router;
