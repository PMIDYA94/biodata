import mongoose from 'mongoose';
import express from 'express';
import { DB_NAME } from '../constants.js';

const app = express();

const DBConnect = async () => {
  try {
    const serverUri = process.env.SERVER_URI;

    if (!serverUri) {
      throw new Error('SERVER_URI is missing from environment variables');
    }

    const connectionInstance = await mongoose.connect(`${serverUri}/${DB_NAME}`);

    app.on('error', (err) => {
      console.error('Express server error:', err);
      throw err;
    });

    app.listen(process.env.PORT || 3000, () => {
      console.log(`Express server is running on port ${process.env.PORT || 3000}`);
    });

    // console.log(`MongoDB connected: ${connectionInstance.connection.host}/${DB_NAME}`);

    return connectionInstance;
  } catch (error) {
    console.error('MongoDB connection failed:', error.message);
    // throw error;
    process.exit(1); // Exit the process with a failure code
  }
};

export default DBConnect;
