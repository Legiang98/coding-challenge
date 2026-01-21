import express from 'express';

const router = express.Router();

/**
 * @swagger
 * /public:
 *   get:
 *     summary: Public endpoint (no authentication required)
 *     tags: [Public]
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
 *                 timestamp:
 *                   type: string
 */
router.get('/', (req, res) => {
  res.json({
    message: 'This is a public endpoint. No authentication required.',
    timestamp: new Date().toISOString()
  });
});

export default router;
