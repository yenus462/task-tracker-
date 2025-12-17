import React, { useContext } from "react";
import Header from "../components/Header";
import TaskInput from "../components/TaskInput";
import TaskList from "../components/TaskList";
import { TaskContext } from "../store/taskContext";

const Home = () => {
  const { darkMode } = useContext(TaskContext);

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
      <TaskInput />
      <TaskList />
    </div>
  );
};

export default Home;
