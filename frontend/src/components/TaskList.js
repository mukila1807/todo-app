import axios from "axios";

function TaskList({ tasks, fetchTasks }) {
  // Delete task
  const deleteTask = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/tasks/${id}`);
      fetchTasks();
    } catch (error) {
      console.error("Delete failed", error);
    }
  };

  // Toggle completed checkbox
  const toggleTask = async (id, completed) => {
    try {
      await axios.put(`http://localhost:5000/tasks/${id}`, {
        completed: !completed,
      });
      fetchTasks();
    } catch (error) {
      console.error("Update failed", error);
    }
  };

  return (
    <ul>
      {tasks.length === 0 && <p>No tasks yet</p>}

      {tasks.map((task) => (
        <li key={task._id}>
          <input
            type="checkbox"
            checked={task.completed}
            onChange={() => toggleTask(task._id, task.completed)}
          />

          <span className={task.completed ? "completed" : ""}>
            {task.text}
          </span>

          <button
            className="delete-btn"
            onClick={() => deleteTask(task._id)}
          >
            Delete
          </button>
        </li>
      ))}
    </ul>
  );
}

export default TaskList;
