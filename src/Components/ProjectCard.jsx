

import { Link } from "react-router-dom";

function ProjectCard({ project }) {
  return (
    <Link
      to={`/projects/${project._id}`}
      style={{ textDecoration: "none" }}
    >
      <div
        style={{
          padding: "16px",
          background: "#fff",
          borderRadius: "10px",
          boxShadow: "0 6px 16px rgba(0,0,0,0.08)",
          cursor: "pointer"
        }}
      >
        <h3
          style={{
            marginBottom: "8px",
            color: "#333",
            fontSize: "16px",
            wordBreak: "break-word"
          }}
        >
          {project.name}
        </h3>

        <p
          style={{
            marginBottom: "8px",
            color: "#555",
            fontSize: "14px"
          }}
        >
          {project.description}
        </p>

        <p style={{ fontSize: "12px", color: "#888" }}>
          Created on {new Date(project.createdAt).toLocaleDateString()}
        </p>
      </div>
    </Link>
  );
}

export default ProjectCard;




