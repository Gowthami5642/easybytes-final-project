// routes/notificationRoutes.js
import express from 'express';
import { verifyToken} from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/', verifyToken, (req, res) => {
  res.json([
    { message: 'Your booking is confirmed!' },
    { message: 'New event added!' }
  ]);
});

export default router;