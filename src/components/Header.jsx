import React, { useContext } from "react";
import { TaskContext } from "../store/taskContext";

const Header = () => {
  const { darkMode, setDarkMode } = useContext(TaskContext);

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
  };

  return (
    <header
      style={{
        padding: "20px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        backgroundColor: darkMode ? "#333" : "#f5f5f5",
        color: darkMode ? "#fff" : "#000",
      }}
    >
      <h1>Task Tracker</h1>
      <button
        onClick={toggleDarkMode}
        style={{
          padding: "8px 16px",
          cursor: "pointer",
          backgroundColor: darkMode ? "#555" : "#ddd",
          color: darkMode ? "#fff" : "#000",
          border: "none",
          borderRadius: "4px",
        }}
      >
        {darkMode ? "Light Mode" : "Dark Mode"}
      </button>
    </header>
  );
};

export default Header;
