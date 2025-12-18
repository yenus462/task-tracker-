import Header from "../components/Header";
import TaskInput from "../components/TaskInput";
import TaskList from "../components/TaskList";
import { useContext } from "react";
import { TaskContext } from "../store/taskContext";

function Home() {
  const { darkMode } = useContext(TaskContext);

  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: darkMode ? "#222" : "#fff",
        color: darkMode ? "#f5f5f5" : "#333",
        transition: "all 0.3s",
      }}
    >
      <Header />
      <TaskInput />
      <TaskList />
    </div>
  );
}

export default Home;
