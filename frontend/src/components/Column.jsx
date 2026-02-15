import TaskCard from "./TaskCard";

export default function Column({ title, status, tasks, onMove, onDelete }) {
  return (
    <div style={{ flex: 1, padding: 20 }}>
      <h2>{title}</h2>
      {tasks
        .filter(t => t.status === status)
        .map(task => (
          <TaskCard
            key={task.id}
            task={task}
            onMove={onMove}
            onDelete={onDelete}
          />
        ))}
    </div>
  );
}
