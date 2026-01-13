import axios from "axios";

function TaskList({ tasks, fetchTasks }) {

  // DELETE TASK
  const deleteTask = async (id) => {
    await axios.delete(`http://localhost:5000/tasks/${id}`);
    fetchTasks();
  };

  // TOGGLE COMPLETED
  const toggleTask = async (id, completed) => {
    await axios.put(`http://localhost:5000/tasks/${id}`, {
      completed: !completed
    });
    fetchTasks();
  };

  return (
    <ul>
      {tasks
        .filter(task => task.text && task.text.trim() !== "")
        .map(task => (
          <li key={task._id}>
            <input
              type="checkbox"
              checked={task.completed}
              onChange={() => toggleTask(task._id, task.completed)}
            />

            <span
              style={{
                textDecoration: task.completed ? "line-through" : "none",
                marginLeft: "8px"
              }}
            >
              {task.text}
            </span>

            <button
              onClick={() => deleteTask(task._id)}
              style={{ marginLeft: "10px" }}
            >
              Delete
            </button>
          </li>
        ))}
    </ul>
  );
}

export default TaskList;
