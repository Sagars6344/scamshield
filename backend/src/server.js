import 'dotenv/config';
import mongoose from 'mongoose';
import app from './app.js';

const PORT = process.env.PORT || 5000;

async function start() {
  if (process.env.MONGO_URI) {
    try {
      await mongoose.connect(process.env.MONGO_URI);
      console.log('MongoDB connected');
    } catch (err) {
      console.warn('MongoDB connection failed, running without history:', err.message);
    }
  } else {
    console.warn('MONGO_URI not set, running without history');
  }

  app.listen(PORT, () => console.log(`ScamShield API running on port ${PORT}`));
}

start();
