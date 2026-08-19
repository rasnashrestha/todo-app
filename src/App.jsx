import { useEffect, useState } from "react";
import "./index.css";

function App() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState(() => {
    const savedTasks = localStorage.getItem("tasks");
    return savedTasks ? JSON.parse(savedTasks) : [];
  });

  const [editingIndex, setEditingIndex] = useState(null);
  const [editText, setEditText] = useState("");

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const addTask = () => {
    if (task.trim() === "") return;

    setTasks([...tasks, { text: task, completed: false }]);
    setTask("");
  };

  const toggleTask = (index) => {
    const updatedTasks = [...tasks];
    updatedTasks[index].completed = !updatedTasks[index].completed;
    setTasks(updatedTasks);
  };

  const deleteTask = (index) => {
    setTasks(tasks.filter((_, i) => i !== index));
  };

  const startEditing = (index) => {
    setEditingIndex(index);
    setEditText(tasks[index].text);
  };

  const saveEdit = (index) => {
    if (editText.trim() === "") return;

    const updatedTasks = [...tasks];
    updatedTasks[index].text = editText;
    setTasks(updatedTasks);
    setEditingIndex(null);
    setEditText("");
  };

  return (
    <div className="app">
      <div className="todo-card">
        <h1>🌷 My To-Do List</h1>
        <p>Little things, one at a time ♡</p>

        <div className="input-area">
          <input
            type="text"
            placeholder="What do you need to do?"
            value={task}
            onChange={(e) => setTask(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") addTask();
            }}
          />

          <button onClick={addTask}>Add ♡</button>
        </div>

        <div className="task-list">
          {tasks.map((item, index) => (
            <div className="task" key={index}>
              {editingIndex === index ? (
                <>
                  <input
                    value={editText}
                    onChange={(e) => setEditText(e.target.value)}
                  />

                  <button onClick={() => saveEdit(index)}>✓</button>
                </>
              ) : (
                <>
                  <span
                    className={item.completed ? "completed" : ""}
                    onClick={() => toggleTask(index)}
                  >
                    {item.completed ? "♡" : "○"} {item.text}
                  </span>

                  <div>
                    <button onClick={() => startEditing(index)}>✏️</button>
                    <button onClick={() => deleteTask(index)}>×</button>
                  </div>
                </>
              )}
            </div>
          ))}
        </div>

        <div className="counter">
  {tasks.length === 0
    ? "No tasks yet ✨"
    : `${tasks.filter((task) => !task.completed).length} task(s) left`}

  {tasks.some((task) => task.completed) && (
    <button
      className="clear-button"
      onClick={() => setTasks(tasks.filter((task) => !task.completed))}
    >
      Clear Completed ♡
    </button>
  )}
</div>
      </div>
    </div>
  );
}

export default App;