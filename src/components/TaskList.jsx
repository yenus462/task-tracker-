import React, { useContext } from "react";
import { TaskContext } from "../store/taskContext";
import TaskItem from "./TaskItem";

const TaskList = () => {
  const { tasks } = useContext(TaskContext);

  if (tasks.length === 0) {
    return <p style={{ marginTop: "20px" }}>No tasks added yet.</p>;
  }

  return (
    <div style={{ marginTop: "20px" }}>
      {tasks.map((task) => (
        <TaskItem key={task.id} task={task} />
      ))}
    </div>
  );
};

export default TaskList;
