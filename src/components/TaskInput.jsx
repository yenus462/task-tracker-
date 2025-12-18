import { useState, useContext } from "react";
import { TaskContext } from "../store/taskContext";

function TaskInput() {
  const { tasks, setTasks } = useContext(TaskContext);
  const [text, setText] = useState("");

  const addTask = () => {
    if (text.trim() === "") return;

    const newTask = {
      id: Date.now(),
      text: text.trim(),
      completed: false,
    };

    setTasks([newTask, ...tasks]);
    setText("");
  };

  return (
    <div style={{ textAlign: "center", margin: "1rem 0" }}>
      <input
        type="text"
        value={text}
        placeholder="Enter a task..."
        onChange={(e) => setText(e.target.value)}
        style={{ padding: "0.5rem", width: "250px" }}
      />
      <button
        onClick={addTask}
        style={{ padding: "0.5rem 1rem", marginLeft: "0.5rem", cursor: "pointer" }}
      >
        Add Task
      </button>
    </div>
  );
}

export default TaskInput;
