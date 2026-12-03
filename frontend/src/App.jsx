
import { useEffect, useState } from "react";
import {
  getTasks,
  createTask,
  updateTask,
  deleteTask
} from "./services/taskService";

import "./App.css";

function App() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [editTitle, setEditTitle] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch tasks when application loads
  const loadTasks = async () => {
    try {
      setError("");
      const data = await getTasks();
      setTasks(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTasks();
  }, []);

  // Add task
  const handleAddTask = async (e) => {
    e.preventDefault();

    if (!title.trim()) return;

    try {
      setError("");
      const newTask = await createTask(title.trim());

      setTasks((prev) => [newTask, ...prev]);
      setTitle("");
    } catch (err) {
      setError(err.message);
    }
  };

  // Complete / uncomplete task
  const handleToggle = async (task) => {
    try {
      setError("");

      const updatedTask = await updateTask(task.id, {
        completed: !task.completed
      });

      setTasks((prev) =>
        prev.map((t) =>
          t.id === task.id ? updatedTask : t
        )
      );
    } catch (err) {
      setError(err.message);
    }
  };

  // Delete task
  const handleDelete = async (id) => {
    try {
      setError("");
      await deleteTask(id);

      setTasks((prev) =>
        prev.filter((task) => task.id !== id)
      );
    } catch (err) {
      setError(err.message);
    }
  };

  // Start editing
  const startEditing = (task) => {
    setEditingId(task.id);
    setEditTitle(task.title);
  };

  // Save edited task
  const handleEdit = async (id) => {
    if (!editTitle.trim()) return;

    try {
      setError("");

      const updatedTask = await updateTask(id, {
        title: editTitle.trim()
      });

      setTasks((prev) =>
        prev.map((task) =>
          task.id === id ? updatedTask : task
        )
      );

      setEditingId(null);
      setEditTitle("");
    } catch (err) {
      setError(err.message);
    }
  };

  const completedCount = tasks.filter(
    (task) => task.completed
  ).length;

  return (
    <main className="container">
      <header className="header">
        <p className="subtitle">YOUR PERSONAL PRODUCTIVITY SPACE</p>
        <h1>TaskFlow</h1>
        <p>Organize your day, one task at a time.</p>
      </header>

      <section className="task-card">
        <form onSubmit={handleAddTask} className="add-form">
          <input
            type="text"
            placeholder="What needs to be done?"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />

          <button type="submit">Add Task</button>
        </form>

        {error && <p className="error">{error}</p>}

        <div className="task-summary">
          <span>{tasks.length} Total Tasks</span>
          <span>{completedCount} Completed</span>
        </div>

        {loading ? (
          <p className="message">Loading tasks...</p>
        ) : tasks.length === 0 ? (
          <p className="message">
            No tasks yet. Add your first task!
          </p>
        ) : (
          <div className="task-list">
            {tasks.map((task) => (
              <div className="task-item" key={task.id}>
                <input
                  type="checkbox"
                  checked={task.completed}
                  onChange={() => handleToggle(task)}
                />

                {editingId === task.id ? (
                  <div className="edit-area">
                    <input
                      value={editTitle}
                      onChange={(e) =>
                        setEditTitle(e.target.value)
                      }
                    />

                    <button
  type="button"
  onClick={() => handleEdit(task.id)}
>
  Save
</button>

<button
  type="button"
  className="secondary"
  onClick={() => setEditingId(null)}
>
  Cancel
</button>
                  </div>
                ) : (
                  <>
                    <span
                      className={
                        task.completed
                          ? "task-title completed"
                          : "task-title"
                      }
                    >
                      {task.title}
                    </span>

                    <div className="actions">
                      <button
                        type="button"
                        className="secondary"
                        onClick={() => startEditing(task)}
                      >
                        Edit
                      </button>

                      <button
                        type="button"
                        className="delete"
                        onClick={() => handleDelete(task.id)}
                      >
                        Delete
                      </button>
                    </div>
                  </>
                )}
              </div>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}

export default App;
