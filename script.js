
const express = require("express");
const http = require("http");
const socketIO = require("socket.io");

const app = express();
const server = http.createServer(app);
const io = socketIO(server);

app.use(express.static("public"));

let sharedText = "";

io.on("connection", (socket) => {
  console.log("User connected");

  // Send existing text to new user
  socket.emit("updateText", sharedText);

  // Receive text changes
  socket.on("textChange", (text) => {
    sharedText = text;
    socket.broadcast.emit("updateText", sharedText);
  });

  socket.on("disconnect", () => {
    console.log("User disconnected");
  });
});

server.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});