import express from 'express';
import { getAllEvents, createEvent } from '../controllers/eventController.js';
import{ verifyToken} from '../middleware/authMiddleware.js';

const router = express.Router();

// Public route to fetch all events
router.get('/', getAllEvents);

// Protected route to create a new event (admin only, optional)
router.post('/',verifyToken, createEvent);

export default router;
//You can expand this later with update/delete routes if needed.