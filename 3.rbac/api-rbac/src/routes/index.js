import express from 'express';
import publicRouter from './public.js';
import userRouter from './user.js';
import adminRouter from './admin.js';
import dashboardRouter from './dashboard.js';

const router = express.Router();

router.use('/public', publicRouter);
router.use('/user', userRouter);
router.use('/admin', adminRouter);
router.use('/dashboard', dashboardRouter);

router.get('/health', (req, res) => {
  res.json({
    status: 'healthy',
    timestamp: new Date().toISOString()
  });
});

export default router;
