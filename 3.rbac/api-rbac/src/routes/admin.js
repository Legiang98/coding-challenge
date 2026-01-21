import express from 'express';
import { authenticate, requireRole } from '../middleware/auth.js';

const router = express.Router();

/**
 * @swagger
 * /admin:
 *   get:
 *     summary: Admin endpoint (requires admin role)
 *     tags: [Protected]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Success
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                 admin:
 *                   type: object
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Forbidden - Admin role required
 */
router.get('/', authenticate, requireRole('admin'), (req, res) => {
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
