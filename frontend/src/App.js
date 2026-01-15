import { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";
import TaskList from "./components/TaskList";

function App() {
  const [tasks, setTasks] = useState([]);
  const [text, setText] = useState("");

  // Fetch all tasks
  const fetchTasks = async () => {
    try {
      const res = await axios.get("http://localhost:5000/tasks");
      setTasks(res.data);
    } catch (error) {
      console.error("Failed to load tasks", error);
    }
  };

  // Add task
  const addTask = async () => {
  if (!text.trim()) return;

  try {
    await axios.post("http://localhost:5000/tasks", {
      text: text,
    });
    setText("");
    fetchTasks();
  } catch (error) {
    console.error("Add task failed", error);
  }
};

  // Load tasks on page load
  useEffect(() => {
    fetchTasks();
  }, []);

  return (
    <div className="container">
      <h1>Todo App</h1>

      <div className="input-group">
        <input
          type="text"
          placeholder="Add a task..."
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <button onClick={addTask}>Add</button>
      </div>

      <TaskList tasks={tasks} fetchTasks={fetchTasks} />
    </div>
  );
}

export default App;
