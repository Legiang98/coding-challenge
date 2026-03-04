import express from 'express';
import { authMiddleware } from '../middleware/authMiddleware.js';
import { dashboardController } from '../controllers/dashboardController.js';

const router = express.Router();

router.get('/', authMiddleware.isAuthorized, dashboardController.access);

export default router;