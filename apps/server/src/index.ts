import express from "express";
import http from "http";
import { Server } from "socket.io";

const app = express();

const server = http.createServer(app);

// creating socket.io server
// it always needs http server not express app

const io = new Server(server, {
  cors: {
    origin: "http://localhost:3000",
    methods: ["GET", "POST"],
  },
});

io.on("connection", (socket) => {
  console.log("Client connected: ", socket.id);

  socket.on("join-session", (sessionId: string) => {
    socket.join(sessionId);

    console.log("Session joined!", sessionId);
  });

  socket.on("reaction", (data: { sessionId: string; emoji: string }) => {
    console.log("Emoji: ", data.emoji);

    io.to(data.sessionId).emit("reaction-update", data.emoji);
  });

  socket.on("disconnect", () => {
    console.log("Client disconnected: ", socket.id);
  });
});

app.get("/", (req, res) => {
  res.send("Socket.io server is running!");
});

const PORT = 5000;

server.listen(PORT, () => console.log("Server is running on PORT: ", PORT));
