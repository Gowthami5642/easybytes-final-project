import express from 'express';
import {
  bookEvent,
  cancelBooking,
  getUserBookings,
} from '../controllers/bookingController.js';
import { verifyToken } from '../middleware/authMiddleware.js';

const router = express.Router();

router.post('/', verifyToken, bookEvent);
router.delete('/:id', verifyToken, cancelBooking);
router.get('/my-bookings', verifyToken, getUserBookings);
//router.post('/book-event', verifyToken, bookEvent);
export default router;