import dotenv from 'dotenv';
import mongoose from 'mongoose';

import { Item } from '../src/models/item.js';

dotenv.config();

const MONGO_URI = process.env.MONGO_URI || 'mongodb://mongo:27017/app';

const seedItems = [
  {
    name: 'Starter Plan',
    description: 'Great for experimenting with the stack.',
    price: 0,
  },
  {
    name: 'Pro Plan',
    description: 'Adds collaboration and observability features.',
    price: 49,
  },
  {
    name: 'Enterprise Plan',
    description: 'Tailored support, SSO, and premium SLAs.',
    price: 199,
  },
];

async function seed() {
  try {
    await mongoose.connect(MONGO_URI, {
      serverSelectionTimeoutMS: 5000,
    });

    await Item.deleteMany({});
    await Item.insertMany(seedItems);

    console.log(`Seeded ${seedItems.length} items.`);
  } catch (error) {
    console.error('Seeding failed', error);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
}

seed();
