import 'dotenv/config';
import DBConnect from './db/DBConnect.js';
import { app } from './app.js';

(async () => {
  try {
    await DBConnect();
    console.log('Database connected successfully!!!');

    const port = process.env.PORT || 3000;

    app.listen(port, () => {
      console.log(`Express server is running on port ${port}`);
    });
  } catch (error) {
    console.error('Failed database connection!!!', error);
  }
})();
