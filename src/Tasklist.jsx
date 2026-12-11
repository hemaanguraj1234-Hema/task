import { useState } from "react";
import Tasks from "./Tasks";

function Tasklist() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);

  function addTask() {
    if (task.trim() !== "") {
      setTasks([...tasks, {
        name: task,
        completed: false
      }]);

      setTask("");
    }
  }

  function completeTask(index) {
    const newTasks = tasks.map((item, i) => {
      if (i === index) {
        return {
          ...item,
          completed: !item.completed
        };
      }

      return item;
    });

    setTasks(newTasks);
  }

  function deleteTask(index) {
    setTasks(tasks.filter((item, i) => i !== index));
  }

  return (
    <div className="container">
      <h1>My To-Do List</h1>

      <div className="input-box">
        <input
          type="text"
          placeholder="Enter your task"
          value={task}
          onChange={(e) => setTask(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") addTask();
          }}
        />

        <button className="add-btn" onClick={addTask}>
          Add Task
        </button>
      </div>

      <div className="task-list">
        {tasks.map((item, index) => (
          <Tasks
            key={index}
            task={item.name}
            completed={item.completed}
            onComplete={() => completeTask(index)}
            onDelete={() => deleteTask(index)}
          />
        ))}
      </div>
    </div>
  );
}

export default Tasklist;
