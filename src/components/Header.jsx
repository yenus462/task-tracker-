import { useContext } from "react";
import { TaskContext } from "../store/taskContext";

function Header() {
  const { darkMode, setDarkMode } = useContext(TaskContext);

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
  };

  return (
    <header
      style={{
        padding: "1rem",
        textAlign: "center",
        backgroundColor: darkMode ? "#333" : "#f5f5f5",
        color: darkMode ? "#f5f5f5" : "#333",
      }}
    >
      <h1>Task Tracker</h1>
      <button
        onClick={toggleDarkMode}
        style={{
          marginTop: "0.5rem",
          padding: "0.5rem 1rem",
          cursor: "pointer",
        }}
      >
        {darkMode ? "Light Mode" : "Dark Mode"}
      </button>
    </header>
  );
}

export default Header;
