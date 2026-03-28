import User from '../models/User.js';
import Service from '../models/Service.js';
import Booking from '../models/Booking.js';
import Category from '../models/Category.js';

export const getDashboardStats = async (req, res) => {
  const [users, services, bookings, categories] = await Promise.all([
    User.countDocuments(),
    Service.countDocuments(),
    Booking.countDocuments(),
    Category.countDocuments()
  ]);

  const bookingsByStatus = await Booking.aggregate([
    { $group: { _id: '$status', total: { $sum: 1 } } }
  ]);

  res.json({ users, services, bookings, categories, bookingsByStatus });
};
