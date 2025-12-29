// src/pages/ProjectDetails.jsx
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getTasks } from "../api/task.js";
import { useAuth } from "../context/AuthContext.js";
import TaskItem from "../Components/TaskItem.jsx";
import Analytics from "./Analytics.jsx";

function ProjectDetails() {
  const { id } = useParams();
  const { user } = useAuth();
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    getTasks(id, user.token).then(setTasks);
  }, [id]);

  console.log(tasks, "tasks")

  return (
    <div
    style={{
      minHeight: "100vh",
      background: "#f4f6f8",
      padding: "30px"
    }}
  >
    <Analytics/>

    <h3
      style={{
        fontSize: "22px",
        marginBottom: "20px",
        color: "#333"
      }}
    >
      Tasks
    </h3>

    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "12px",
        maxWidth: "700px"
      }}
    >
      {tasks.map(t => (
        <TaskItem key={t._id} task={t} />
      ))}
    </div>
  </div>
  );
}

export default ProjectDetails;
