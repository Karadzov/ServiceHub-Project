import Booking from '../models/Booking.js';
import Service from '../models/Service.js';

export const createBooking = async (req, res) => {
  try {
    const { service } = req.body;

    if (!service) {
      return res.status(400).json({ message: 'Service is required' });
    }

    if (!req.user?._id) {
      return res.status(401).json({ message: 'Not authorized' });
    }

    const existingService = await Service.findById(service);

    if (!existingService) {
      return res.status(404).json({ message: 'Service not found' });
    }

    const alreadyBooked = await Booking.findOne({
      service,
      user: req.user._id,
    });

    if (alreadyBooked) {
      return res.status(400).json({ message: 'Веќе имаш направено резервација за оваа услуга.' });
    }

    const booking = await Booking.create({
      service,
      user: req.user._id,
    });

    return res.status(201).json(booking);
  } catch (error) {
    console.error('CREATE BOOKING ERROR:', error);
    return res.status(500).json({ message: error.message || 'Server error' });
  }
};

export const getMyBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({ user: req.user._id })
      .populate('service')
      .sort({ createdAt: -1 });

    return res.status(200).json(bookings);
  } catch (error) {
    console.error('GET MY BOOKINGS ERROR:', error);
    return res.status(500).json({ message: error.message || 'Server error' });
  }
};

export const getAllBookings = async (req, res) => {
  try {
    const bookings = await Booking.find()
      .populate('service')
      .populate('user', 'fullName email role')
      .sort({ createdAt: -1 });

    return res.status(200).json(bookings);
  } catch (error) {
    console.error('GET ALL BOOKINGS ERROR:', error);
    return res.status(500).json({ message: error.message || 'Server error' });
  }
};