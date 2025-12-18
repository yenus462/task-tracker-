import { useContext } from "react";
import { TaskContext } from "../store/taskContext";

function TaskItem({ task }) {
  const { tasks, setTasks } = useContext(TaskContext);

  const toggleCompleted = () => {
    const updated = tasks.map(t =>
      t.id === task.id ? { ...t, completed: !t.completed } : t
    );
    setTasks(updated);
  };

  const deleteTask = () => {
    setTasks(tasks.filter(t => t.id !== task.id));
  };

  return (
    <li className={task.completed ? "completed" : ""}>
      <span>
        <input
          type="checkbox"
          checked={task.completed}
          onChange={toggleCompleted}
          style={{ marginRight: "0.5rem" }}
        />
        {task.text}
      </span>
      <button onClick={deleteTask}>Delete</button>
    </li>
  );
}

export default TaskItem;
