import { useState } from "react";

export default function TaskForm({ onCreate }) {
  const [title, setTitle] = useState("");
  const [priority, setPriority] = useState("Low");
  const [category, setCategory] = useState("Bug");
  const [file, setFile] = useState(null);

  const handleSubmit = () => {
    if (!title) return;

    onCreate({
      id: Date.now(),
      title,
      priority,
      category,
      attachment: file ? URL.createObjectURL(file) : null,
      status: "todo"
    });

    setTitle("");
  };

  return (
    <div>
      <input
        placeholder="Task title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <select onChange={(e) => setPriority(e.target.value)}>
        <option>Low</option>
        <option>Medium</option>
        <option>High</option>
      </select>

      <select onChange={(e) => setCategory(e.target.value)}>
        <option>Bug</option>
        <option>Feature</option>
        <option>Enhancement</option>
      </select>

      <input
        type="file"
        onChange={(e) => setFile(e.target.files[0])}
      />

      <button onClick={handleSubmit}>Add Task</button>
    </div>
  );
}
