import express from 'express';
import authRouter from './auth.js';
import cors from 'cors';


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

export default app;