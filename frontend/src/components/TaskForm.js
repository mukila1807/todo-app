import { useState } from "react";
import axios from "axios";

function TaskForm({ fetchTasks }) {
  const [text, setText] = useState("");

  const addTask = async () => {
    if (!text.trim()) return;

    await axios.post("http://localhost:5000/tasks", {
      text: text
    });

    setText("");
    fetchTasks();
  };

  return (
    <div>
      <input
        type="text"
        placeholder="Add task"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <button onClick={addTask}>Add</button>
    </div>
  );
}

export default TaskForm;
