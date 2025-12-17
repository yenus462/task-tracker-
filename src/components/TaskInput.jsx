import React, { useState, useContext } from "react";
import { TaskContext } from "../store/taskContext";

const TaskInput = () => {
  const { tasks, setTasks } = useContext(TaskContext);
  const [taskText, setTaskText] = useState("");

  const handleAddTask = () => {
    if (taskText.trim() === "") return; // Prevent empty tasks

    const newTask = {
      id: Date.now(),
      text: taskText,
      completed: false,
    };

    setTasks([...tasks, newTask]); // Add task to global state
    setTaskText(""); // Clear input
  };

  return (
    <div style={{ margin: "20px 0", display: "flex", gap: "10px" }}>
      <input
        type="text"
        value={taskText}
        onChange={(e) => setTaskText(e.target.value)}
        placeholder="Enter a task"
        style={{ flex: 1, padding: "8px", borderRadius: "4px", border: "1px solid #ccc" }}
      />
      <button
        onClick={handleAddTask}
        style={{
          padding: "8px 16px",
          cursor: "pointer",
          backgroundColor: "#007bff",
          color: "#fff",
          border: "none",
          borderRadius: "4px",
        }}
      >
        Add Task
      </button>
    </div>
  );
};

export default TaskInput;
