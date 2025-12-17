import React, { useContext } from "react";
import { TaskContext } from "../store/taskContext";
import Header from "../components/Header";

const Stats = () => {
  const { tasks, darkMode } = useContext(TaskContext);

  const totalTasks = tasks.length;
  const completedTasks = tasks.filter((task) => task.completed).length;
  const remainingTasks = totalTasks - completedTasks;

  return (
    <div
      style={{
        minHeight: "100vh",
        padding: "20px",
        backgroundColor: darkMode ? "#121212" : "#f0f0f0",
        color: darkMode ? "#fff" : "#000",
      }}
    >
      <Header />
      <h2>Task Statistics</h2>
      <p>Total tasks: {totalTasks}</p>
      <p>Completed tasks: {completedTasks}</p>
      <p>Remaining tasks: {remainingTasks}</p>
    </div>
  );
};

export default Stats;
