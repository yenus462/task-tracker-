import { createContext, useState, useEffect } from "react";

// Create the context
export const TaskContext = createContext();

// Create the provider
export const TaskProvider = ({ children }) => {
  // State for tasks, load from localStorage if available
  const [tasks, setTasks] = useState(() => {
    const storedTasks = localStorage.getItem("tasks");
    return storedTasks ? JSON.parse(storedTasks) : [];
  });

  // Save tasks to localStorage whenever tasks change
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  // Dark mode state, load from localStorage if available
  const [darkMode, setDarkMode] = useState(() => {
    const storedMode = localStorage.getItem("darkMode");
    return storedMode ? JSON.parse(storedMode) : false;
  });

  // Save dark mode preference to localStorage
  useEffect(() => {
    localStorage.setItem("darkMode", JSON.stringify(darkMode));
  }, [darkMode]);

  return (
    <TaskContext.Provider value={{ tasks, setTasks, darkMode, setDarkMode }}>
      {children}
    </TaskContext.Provider>
  );
};
