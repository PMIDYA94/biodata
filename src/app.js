import express from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';
//Routes import
import userRouter from './routes/user.routs.js';

const app = express();
const limit = '16kb';

app.use(
  cors({
    origin: process.env.CORS_ORIGIN,
    credentials: true,
  }),
);

app.use(express.json({ limit }));

app.use(express.urlencoded({ extended: true, limit }));

app.use(express.static('public'));

app.use(cookieParser());


//Routes declearation
app.use('/api/v1/users', userRouter);

export { app };
