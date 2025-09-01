import Booking from '../models/booking.js';
import Event from '../models/event.js';

export const bookEvent = async (req, res) => {
  try {
    const { eventId, qty = 1 } = req.body;

    const event = await Event.findByPk(eventId);
    if (!event) return res.status(404).json({ message: 'Event not found' });

    const amount = event.price * qty;

    const booking = await Booking.create({
      userId: req.user.id,
      eventId,
      qty,
      amount,
      status: 'confirmed',
    });

    res.status(201).json({
      message: `Booking confirmed for ${event.title}`,
      booking,
    });
  } catch (err) {
    res.status(500).json({ message: 'Booking failed', error: err.message });
  }
};

export const cancelBooking = async (req, res) => {
  try {
    const booking = await Booking.findByPk(req.params.id);

    if (!booking || booking.userId !== req.user.id) {
      return res.status(404).json({ message: 'Booking not found or unauthorized' });
    }

    // Soft cancel instead of destroy
    booking.status = 'cancelled';
    await booking.save();

    res.status(200).json({ message: 'Booking cancelled successfully' });
  } catch (err) {
    res.status(500).json({ message: 'Cancel failed', error: err.message });
  }
};

export const getUserBookings = async (req, res) => {
  try {
    const bookings = await Booking.findAll({
      where: { userId: req.user.id },
      include: [{
        model: Event,
        attributes: ['id', 'title', 'date', 'location', 'imageUrl', 'price'],
      }],
      order: [['createdAt', 'DESC']],
    });

    res.status(200).json(bookings);
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch bookings', error: err.message });
  }
};