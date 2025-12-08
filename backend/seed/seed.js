const dotenv = require('dotenv');
const db = require('../config/db');

dotenv.config();

const products = [
  {
    name: 'Green Detox',
    description: 'Cold-pressed kale, spinach, green apple, cucumber, lemon. Fresh & detox.',
    price_full: 65000,
    price_mix: 50000,
    ingredients: ['kale', 'spinach', 'green apple', 'cucumber', 'lemon'],
    benefits: 'Detox, rich in vitamins and minerals',
    image_url: 'https://example.com/images/green-glow.jpg',
    category: 'Detox',
    is_available: true
  },
  {
    name: 'Berry Boost',
    description: 'Blend of strawberry, blueberry, raspberry, apple. Antioxidant-rich.',
    price_full: 68000,
    price_mix: 52000,
    ingredients: ['strawberry', 'blueberry', 'raspberry', 'apple'],
    benefits: 'High in antioxidants and fiber',
    image_url: 'https://example.com/images/berry-boost.jpg',
    category: 'Berry',
    is_available: true
  },
  {
    name: 'Citrus Cleanse',
    description: 'Orange, grapefruit, lemon, ginger. Refreshing vitamin C boost.',
    price_full: 60000,
    price_mix: 47000,
    ingredients: ['orange', 'grapefruit', 'lemon', 'ginger'],
    benefits: 'Vitamin C boost and digestion aid',
    image_url: 'https://example.com/images/citrus-cleanse.jpg',
    category: 'Citrus',
    is_available: true
  }
];

const seed = async () => {
  try {
    console.log('Connecting to Postgres for seeding...');

    // ensure uuid support
    await db.query('CREATE EXTENSION IF NOT EXISTS pgcrypto');

    // create tables (safe if migration already ran)
    await db.query(`
      CREATE TABLE IF NOT EXISTS products (
        id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
        name text NOT NULL,
        description text,
        price_full integer,
        price_mix integer,
        ingredients text[],
        benefits text,
        image_url text,
        category text,
        is_available boolean DEFAULT true,
        created_at timestamptz DEFAULT NOW(),
        updated_at timestamptz DEFAULT NOW()
      );
    `);

    await db.query(`
      CREATE TABLE IF NOT EXISTS orders (
        id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
        name text NOT NULL,
        phone text NOT NULL,
        product_id uuid REFERENCES products(id),
        quantity integer NOT NULL,
        note text,
        created_at timestamptz DEFAULT NOW()
      );
    `);

    await db.query(`
      CREATE TABLE IF NOT EXISTS contacts (
        id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
        name text NOT NULL,
        email text NOT NULL,
        message text NOT NULL,
        created_at timestamptz DEFAULT NOW()
      );
    `);

    console.log('Seeding products...');
    await db.query('DELETE FROM products');

    for (const p of products) {
      await db.query(
        `INSERT INTO products (name, description, price_full, price_mix, ingredients, benefits, image_url, category, is_available)
         VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9)`,
        [p.name, p.description, p.price_full, p.price_mix, p.ingredients, p.benefits, p.image_url, p.category, p.is_available]
      );
    }

    console.log(`Inserted ${products.length} products`);
    process.exit(0);
  } catch (err) {
    console.error('Seeding error:', err);
    process.exit(1);
  }
};

seed();
