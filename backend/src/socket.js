import express from "express";
import http from "http";
import { Server } from "socket.io";

const app = express();

const server = http.createServer(app)

const io = new Server(server, {
    cors: {
        origin: "http://localhost:5173",
        methods: ["GET", "POST"]
    }
});

io.on("connection", (socket) => {

    console.log(`User Connected: ${socket.id}`);

    socket.on("sendingmessage", (data) => {
        console.log("Message received on server:", data);
        const { msg, id } = data
        io.to(id).emit("receivingmessage", { msg, id: socket.id })
    })

})

export default server;
