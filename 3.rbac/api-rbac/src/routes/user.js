import express from 'express';
import { authenticate } from '../middleware/auth.js';

const router = express.Router();

/**
 * @swagger
 * /user:
 *   get:
 *     summary: User endpoint (requires authentication)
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
 *                 user:
 *                   type: object
 *       401:
 *         description: Unauthorized
 */
router.get('/', authenticate, (req, res) => {
  res.json({
    message: 'Welcome! You are authenticated.',
    user: {
      id: req.user.sub,
      name: req.user.name,
      email: req.user.email,
      roles: req.user.roles
    },
    timestamp: new Date().toISOString()
  });
});

export default router;
