// src/components/TaskItem.jsx
import { changeStatus, logTime } from "../api/task.js";
import { useAuth } from "../context/AuthContext.js";

function TaskItem({ task }) {
  const { user } = useAuth();

  return (
    <div
    style={{
      background: "#fff",
      padding: "14px 16px",
      borderRadius: "10px",
      boxShadow: "0 6px 16px rgba(0,0,0,0.08)",
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      gap: "12px"
    }}
  >
    {/* Task Title */}
    <div style={{ flex: 1 }}>
      <div
        style={{
          fontSize: "15px",
          fontWeight: "600",
          color: "#333",
          marginBottom: "4px",

          /* 🔥 handle long titles */
          wordBreak: "break-word",
          overflowWrap: "break-word"
        }}
      >
        {task.title}
      </div>

      <div
        style={{
          fontSize: "12px",
          color: "#777"
        }}
      >
        Status: {task.status}
      </div>
    </div>

    {/* Status Dropdown */}
    <select
      defaultValue={task.status}
      onChange={(e) =>
        changeStatus(task._id, e.target.value, user.token)
      }
      style={{
        padding: "6px 8px",
        borderRadius: "6px",
        border: "1px solid #ccc",
        fontSize: "13px",
        cursor: "pointer"
      }}
    >
      <option value="todo">Todo</option>
      <option value="in_progress">In Progress</option>
      <option value="done">Done</option>
    </select>

    {/* Log Time Button */}
    <button
      onClick={() => logTime(task._id, 30, user.token)}
      style={{
        padding: "6px 10px",
        fontSize: "13px",
        borderRadius: "6px",
        border: "none",
        background: "#4f46e5",
        color: "#fff",
        cursor: "pointer",
        whiteSpace: "nowrap"
      }}
    >
      +30 min
    </button>
  </div>
  );
}

export default TaskItem;
