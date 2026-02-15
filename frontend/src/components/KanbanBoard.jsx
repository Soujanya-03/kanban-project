import { useEffect, useState } from "react";
import { io } from "socket.io-client";
import Column from "./Column";
import TaskForm from "./TaskForm";
import TaskChart from "./TaskChart";

const socket = io("http://localhost:5000");

export default function KanbanBoard() {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    socket.on("sync:tasks", setTasks);
    return () => socket.off("sync:tasks");
  }, []);

  const createTask = (task) => {
    socket.emit("task:create", task);
  };

  const moveTask = (id, status) => {
    socket.emit("task:move", { id, status });
  };

  const deleteTask = (id) => {
    socket.emit("task:delete", id);
  };

  return (
    <div style={{ padding: 20 }}>
      <h1>WebSocket Kanban Board</h1>

      <TaskForm onCreate={createTask} />

      <div style={{ display: "flex", marginTop: 30 }}>
        <Column title="To Do" status="todo" tasks={tasks} onMove={moveTask} onDelete={deleteTask} />
        <Column title="In Progress" status="inprogress" tasks={tasks} onMove={moveTask} onDelete={deleteTask} />
        <Column title="Done" status="done" tasks={tasks} onMove={moveTask} onDelete={deleteTask} />
      </div>

      <h2>Task Progress</h2>
      <TaskChart tasks={tasks} />
    </div>
  );
}
