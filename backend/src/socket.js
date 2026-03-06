import express from "express";
import http from "http";
import { Server } from "socket.io";
import Message from "./model/messagemodel.js";

const app = express();

const server = http.createServer(app)

const io = new Server(server, {
    cors: {
        origin: "http://localhost:5173",
        methods: ["GET", "POST"]
    }
});

// Map to store userId -> socketId
const users = {};

io.on("connection", (socket) => {

    console.log(`User Connected: ${socket.id}`);

    socket.on("register", (data) => {
        console.log(`User registered: ${data.userId} with socket ${socket.id}`);
        users[data.userId] = socket.id;
    });

    socket.on("sendingmessage", async (data) => {
        console.log("Message received on server:", data);
        const { msg, to, senderId } = data;
        
        // Save message to database
        try {
            await Message.create({
                sender: senderId,
                receiver: to,
                content: msg,
            });
            console.log(`Message saved to database`);
        } catch (err) {
            console.error("Error saving message:", err);
        }
        
        // Send to recipient if online
        const recipientSocketId = users[to];
        
        if (recipientSocketId) {
            io.to(recipientSocketId).emit("receivingmessage", { msg, senderId });
            console.log(`Message sent to ${to}`);
        } else {
            console.log(`User ${to} is not online`);
        }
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

})

export default server;
