import { useContext } from "react";
import { TaskContext } from "../store/taskContext";
import TaskItem from "./TaskItem";

function TaskList() {
  const { tasks } = useContext(TaskContext);

  if (tasks.length === 0) {
    return <p style={{ textAlign: "center" }}>No tasks added yet.</p>;
  }

  return (
    <ul style={{ listStyle: "none", padding: 0, maxWidth: "400px", margin: "0 auto" }}>
      {tasks.map((task) => (
        <TaskItem key={task.id} task={task} />
      ))}
    </ul>
  );
}

export default TaskList;
