import { useContext } from "react";
import { TaskContext } from "../store/taskContext";
import { Link } from "react-router-dom";

function Stats() {
  const { tasks, darkMode } = useContext(TaskContext);

  const total = tasks.length;
  const completed = tasks.filter((t) => t.completed).length;
  const remaining = total - completed;

  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: darkMode ? "#222" : "#fff",
        color: darkMode ? "#f5f5f5" : "#333",
        transition: "all 0.3s",
        padding: "2rem",
        textAlign: "center",
      }}
    >
      <h1>Task Statistics</h1>
      <p>Total Tasks: {total}</p>
      <p>Completed Tasks: {completed}</p>
      <p>Remaining Tasks: {remaining}</p>

      <Link
        to="/"
        style={{
          display: "inline-block",
          marginTop: "1rem",
          padding: "0.5rem 1rem",
          backgroundColor: darkMode ? "#444" : "#ddd",
          color: darkMode ? "#f5f5f5" : "#333",
          textDecoration: "none",
          borderRadius: "5px",
        }}
      >
        Go Back
      </Link>
    </div>
  );
}

export default Stats;
