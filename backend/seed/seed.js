const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Product = require('../models/Product');

dotenv.config();

const products = [
  {
    name: 'Green Glow (Best Seller)',
    description: 'Cold-pressed kale, spinach, green apple, cucumber, lemon. Fresh & detox.',
    price: 65000,
    image: 'https://example.com/images/green-glow.jpg',
    category: 'green'
  },
  {
    name: 'Berry Boost (Best Seller)',
    description: 'Blend of strawberry, blueberry, raspberry, apple. Antioxidant-rich.',
    price: 68000,
    image: 'https://example.com/images/berry-boost.jpg',
    category: 'berry'
  },
  {
    name: 'Citrus Cleanse (Best Seller)',
    description: 'Orange, grapefruit, lemon, ginger. Refreshing vitamin C boost.',
    price: 60000,
    image: 'https://example.com/images/citrus-cleanse.jpg',
    category: 'citrus'
  }
];

const seed = async () => {
  try {
    const uri = process.env.MONGO_URI;
    if (!uri) throw new Error('MONGO_URI not set');
    await mongoose.connect(uri);
    console.log('Connected to MongoDB, seeding products...');

    await Product.deleteMany({});
    const created = await Product.insertMany(products);
    console.log(`Inserted ${created.length} products`);
    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

seed();
