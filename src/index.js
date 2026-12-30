import 'dotenv/config';
import DBConnect from './db/dbConnect.js';

(async () => {
  await DBConnect()
    .then((connect) => {
      console.log('Database connected successfully!!!');
    })
    .catch((error) => {
      console.log('Failed database conection!!!', error);
    });
})();
