import { createContext, useState, useEffect } from "react";

// Create the context
export const TaskContext = createContext();

export function TaskProvider({ children }) {
  const [tasks, setTasks] = useState([]);
  const [darkMode, setDarkMode] = useState(false);

  // Load tasks and darkMode from localStorage on first render
  useEffect(() => {
    const storedTasks = localStorage.getItem("tasks");
    const storedDarkMode = localStorage.getItem("darkMode");

    if (storedTasks) setTasks(JSON.parse(storedTasks));
    if (storedDarkMode) setDarkMode(JSON.parse(storedDarkMode));
  }, []);

  // Save tasks to localStorage whenever tasks change
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  // Save darkMode to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem("darkMode", JSON.stringify(darkMode));
  }, [darkMode]);

  return (
    <TaskContext.Provider value={{ tasks, setTasks, darkMode, setDarkMode }}>
      {children}
    </TaskContext.Provider>
  );
}
