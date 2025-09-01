import Event from '../models/event.js';

// 🗂️ Get all events, sorted by date
export const getAllEvents = async (req, res) => {
  try {
    const events = await Event.findAll({ order: [['date', 'ASC']] });
    return res.status(200).json(events);
  } catch (error) {
    console.error('🔴 Error fetching events:', error.message);
    return res.status(500).json({ message: 'Unable to retrieve events. Please try again later.' });
  }
};

// 🆕 Create a new event
export const createEvent = async (req, res) => {
  const { title, date, location, description, image } = req.body;

  // Optional: Validate required fields
  if (!title || !date || !location || !description) {
    return res.status(400).json({ message: 'All fields are required to create an event.' });
  }

  try {
    const newEvent = await Event.create({ title, date, location, description, image });
    return res.status(201).json(newEvent);
  } catch (error) {
    console.error('🔴 Error creating event:', error.message);
    return res.status(500).json({ message: 'Unable to create event. Please check your input and try again.' });
  }
};