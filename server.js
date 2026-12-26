import express from "express";
import http from "node:http";
import { Server } from "socket.io";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const httpServer = http.createServer(app);
const io = new Server(httpServer);

const PORT = process.env.PORT || 3000;

app.use(express.static("public"));

io.on("connection", (socket) => {
  console.log("Client connected: ", socket.id);

  socket.on("disconnect", (reason) => {
    console.log("Client disconnected: ", socket.id, reason);
  });

  socket.on("ping-server", (data) => {
    console.log("Received:", data);

    socket.emit("pong-server", {
      message: "Hello from server",
      receivedAt: new Date().toISOString(),
    });
  });
});

httpServer.listen(PORT, () => {
  console.log(`Server is running on port: ${PORT}`);
});
