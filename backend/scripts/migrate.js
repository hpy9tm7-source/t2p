import dotenv from 'dotenv';
import mongoose from 'mongoose';

import { Item } from '../src/models/item.js';

dotenv.config();

const MONGO_URI = process.env.MONGO_URI || 'mongodb://mongo:27017/app';

async function migrate() {
  try {
    await mongoose.connect(MONGO_URI, {
      serverSelectionTimeoutMS: 5000,
    });
    await Item.init();
    console.log('Migration complete: item indexes ensured.');
  } catch (error) {
    console.error('Migration failed', error);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
}

migrate();
