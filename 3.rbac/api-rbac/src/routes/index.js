import express from 'express';
import publicRouter from './public.js';
import userRouter from './user.js';
import adminRouter from './admin.js';

const router = express.Router();

// Mount route handlers
router.use('/public', publicRouter);
router.use('/user', userRouter);
router.use('/admin', adminRouter);

// Health check endpoint
router.get('/health', (req, res) => {
  res.json({
    status: 'healthy',
    timestamp: new Date().toISOString()
  });
});

export default router;
