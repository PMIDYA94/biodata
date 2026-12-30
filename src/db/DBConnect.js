import mongoose from 'mongoose';
import { DB_NAME } from '../constants.js';

const DBConnect = async () => {
  try {
    const serverUri = process.env.SERVER_URI;

    if (!serverUri) {
      throw new Error('SERVER_URI is missing from environment variables');
    }

    const connectionInstance = await mongoose.connect(`${serverUri}/${DB_NAME}`);

    return connectionInstance;
  } catch (error) {
    console.error('MongoDB connection failed:', error.message);
    // throw error;
    process.exit(1); // Exit the process with a failure code
  }
};

export default DBConnect;
