import express from "express";
import http from "http";
import { Server } from "socket.io";
import cors from "cors";

const app = express();
app.use(cors());

const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: "http://localhost:5173"
  }
});

let tasks = [];

io.on("connection", (socket) => {
  socket.emit("sync:tasks", tasks);

  socket.on("task:create", (task) => {
    tasks.push(task);
    io.emit("sync:tasks", tasks);
  });

  socket.on("task:update", (updatedTask) => {
    tasks = tasks.map(t =>
      t.id === updatedTask.id ? updatedTask : t
    );
    io.emit("sync:tasks", tasks);
  });

  socket.on("task:move", ({ id, status }) => {
    tasks = tasks.map(t =>
      t.id === id ? { ...t, status } : t
    );
    io.emit("sync:tasks", tasks);
  });

  socket.on("task:delete", (id) => {
    tasks = tasks.filter(t => t.id !== id);
    io.emit("sync:tasks", tasks);
  });
});

server.listen(5000, () =>
  console.log("🚀 Backend running on 5000")
);
