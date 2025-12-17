import React, { useContext } from "react";
import { TaskContext } from "../store/taskContext";

const TaskItem = ({ task }) => {
  const { tasks, setTasks } = useContext(TaskContext);

  // Toggle task completion
  const toggleComplete = () => {
    const updatedTasks = tasks.map((t) =>
      t.id === task.id ? { ...t, completed: !t.completed } : t
    );
    setTasks(updatedTasks);
  };

  // Delete task
  const deleteTask = () => {
    const updatedTasks = tasks.filter((t) => t.id !== task.id);
    setTasks(updatedTasks);
  };

  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "8px 12px",
        border: "1px solid #ccc",
        borderRadius: "4px",
        marginBottom: "8px",
        backgroundColor: task.completed ? "#d4edda" : "#f9f9f9",
        textDecoration: task.completed ? "line-through" : "none",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
        <input type="checkbox" checked={task.completed} onChange={toggleComplete} />
        <span>{task.text}</span>
      </div>
      <button
        onClick={deleteTask}
        style={{
          backgroundColor: "#dc3545",
          color: "#fff",
          border: "none",
          padding: "4px 8px",
          borderRadius: "4px",
          cursor: "pointer",
        }}
      >
        Delete
      </button>
    </div>
  );
};

export default TaskItem;
