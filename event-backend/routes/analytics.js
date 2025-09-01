import express from 'express';
import { verifyToken } from '../middleware/authMiddleware.js';
import Booking from '../models/booking.js';
import Event from '../models/event.js';
import sequelize from '../config/db.js'; // Ensure Sequelize instance is imported

const router = express.Router();

router.get('/', verifyToken, async (req, res) => {
  try {
    // Total number of events
    const totalEvents = await Event.count();

    // Most booked event using Sequelize aggregation
    const bookings = await Booking.findAll({
      attributes: [
        'eventId',
        [sequelize.fn('COUNT', sequelize.col('eventId')), 'count']
      ],
      group: ['eventId'],
      order: [[sequelize.literal('count'), 'DESC']],
      limit: 1
    });

    let topEvent = 'N/A';
    if (bookings.length > 0) {
      const eventId = bookings[0].eventId;
      const event = await Event.findByPk(eventId);
      topEvent = event?.title || 'Unknown Event';
    }

    res.json({ totalEvents, topEvent });
  } catch (err) {
    console.error('Analytics error:', err);
    res.status(500).json({ message: 'Failed to fetch analytics' });
  }
});

export default router;