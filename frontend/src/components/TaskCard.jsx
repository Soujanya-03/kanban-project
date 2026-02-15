export default function TaskCard({ task, onMove, onDelete }) {
  return (
    <div style={{ background: "#eee", padding: 10, marginBottom: 10 }}>
      <h4>{task.title}</h4>
      <p>Priority: {task.priority}</p>
      <p>Category: {task.category}</p>

      {task.attachment && (
        <img src={task.attachment} width="100" />
      )}

      <div>
        {task.status !== "todo" &&
          <button onClick={() => onMove(task.id, "todo")}>To Do</button>}
        {task.status !== "inprogress" &&
          <button onClick={() => onMove(task.id, "inprogress")}>In Progress</button>}
        {task.status !== "done" &&
          <button onClick={() => onMove(task.id, "done")}>Done</button>}
        <button onClick={() => onDelete(task.id)}>Delete</button>
      </div>
    </div>
  );
}
