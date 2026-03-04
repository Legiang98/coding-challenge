import express from 'express';
import { authMiddleware } from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/', authMiddleware.isAuthorized, authMiddleware.requireRole('admin'), (req, res) => {
  res.json({
    message: 'Welcome to the admin area!',
    admin: {
      id: req.user.sub,
      name: req.user.name,
      email: req.user.email,
      roles: req.user.roles
    },
    timestamp: new Date().toISOString()
  });
});

export default router;
