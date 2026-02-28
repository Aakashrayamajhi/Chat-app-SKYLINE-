import express from 'express';
import authRouter from './auth.js';
import cors from 'cors';
import userRouter from './user.js';
import messageRouter from './message.js';


const app = express();

app.use(cors(
    {
        origin: 'http://localhost:5173',
        methods: ['GET', 'POST', 'PUT', 'DELETE'],
        allowedHeaders: ['Content-Type', 'Authorization'],
        credentials: true

    }
));

app.use(express.json());


app.use(authRouter);
app.use(userRouter);
app.use(messageRouter);

export default app;