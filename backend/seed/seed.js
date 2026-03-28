import dotenv from 'dotenv';
import { connectDB } from '../config/db.js';
import User from '../models/User.js';
import Category from '../models/Category.js';
import Service from '../models/Service.js';

dotenv.config();
await connectDB();

await Promise.all([
  User.deleteMany(),
  Category.deleteMany(),
  Service.deleteMany()
]);

const admin = await User.create({
  fullName: 'Admin User',
  email: 'admin@servicehub.mk',
  password: 'Admin123!',
  role: 'admin',
  city: 'Ohrid'
});

const [cat1, cat2] = await Category.create([
  { name: 'Електричар', description: 'Електричарски услуги' },
  { name: 'Водоводџија', description: 'Водоводни услуги' }
]);

await Service.create([
  {
    title: 'Поправка на електрична инсталација',
    description: 'Брза и професионална услуга за дом и деловен простор.',
    price: 1500,
    city: 'Охрид',
    providerName: 'Kiril Services',
    category: cat1._id,
    createdBy: admin._id
  },
  {
    title: 'Монтажа на бојлер',
    description: 'Монтажа и сервисирање на бојлери.',
    price: 2000,
    city: 'Битола',
    providerName: 'MK Plumbing',
    category: cat2._id,
    createdBy: admin._id
  }
]);

console.log('Seed completed');
process.exit(0);
