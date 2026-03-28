import express from "express";
import http from "http";
import { Server } from "socket.io";
import { createTopics } from "./kafka/kafka.admin";
import { connectProducer } from "./kafka/kafka.producer";
import { connectConsumer } from "./kafka/kafka.consumer";

const app = express();
const server = http.createServer(app);

const io = new Server(server, {
    cors: {
        origin: "http://localhost:5173",
        methods: ["GET", "POST"]
    }
});


const users = {};

io.on("connection", (socket) => {

    console.log(`User Connected: ${socket.id}`);

    socket.on("register", (data) => {
        users[data.userId] = socket.id;
        console.log(`User registered: ${data.userId}`);
    });

   
    socket.on("sendingmessage", async (data) => {
        console.log(" Sending to Kafka:", data);
        await sendMessageToKafka(data);
    });

    socket.on("disconnect", () => {
        console.log(`User Disconnected: ${socket.id}`);

        for (let userId in users) {
            if (users[userId] === socket.id) {
                delete users[userId];
                break;
            }
        }
    });
});


const start = async () => {
    await createTopics(); // admin
    await connectProducer(); // producer
    await connectConsumer(io, users); // consumer

    server.listen(3000, () => {
        console.log(" Server running on port 3000");
    });
};

start();

export default server;