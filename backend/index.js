import express from "express";
import http from "http";
import { Server } from "socket.io";
import cors from "cors";
import app from "./src/app.js";
import dbconnection from "./src/model/connection.js";
import Message from './src/model/messagemodel.js';

const PORT = 3000;
dbconnection();

app.use(cors({
    origin: "http://localhost:5173",
    credentials: true
}));
app.use(express.json());

const server = http.createServer(app);
const io = new Server(server, {
    cors: {
        origin: "http://localhost:5173",
        methods: ["GET", "POST"],
        credentials: true
    }
});

// Map userId -> socketId
const users = new Map();
// also keep socketId -> userId mapping
const sockets = new Map();

io.on("connection", (socket) => {
    console.log("User Connected:", socket.id);

    // Register user with their userId
    socket.on("register", ({ userId }) => {
        if (userId) {
            users.set(userId, socket.id);
            sockets.set(socket.id, userId);
            console.log("Registered user:", userId, socket.id);
        }
    });

    // Send message
    socket.on("sendingmessage", async ({ msg, to, senderId }) => {
        // save message to database
        try {
            await Message.create({ sender: senderId, receiver: to, content: msg });
        } catch (err) {
            console.error('failed to save message', err);
        }

        // send it back to the sender immediately
        socket.emit("receivingmessage", { msg, senderId });

        const receiverSocketId = users.get(to);
        if (receiverSocketId) {
            io.to(receiverSocketId).emit("receivingmessage", { msg, senderId });
        }
    });

    // Disconnect
    socket.on("disconnect", () => {
        const userId = sockets.get(socket.id);
        if (userId) {
            users.delete(userId);
            sockets.delete(socket.id);
        }
        console.log("User Disconnected:", socket.id);
    });
});

server.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
