// // src/pages/Dashboard.jsx
// import { useEffect, useState } from "react";
// import { getProjects } from "../api/projects";
// import { useAuth } from "../context/AuthContext";
// import ProjectCard from "../Components/ProjectCard.jsx";

// function Dashboard() {
//   const { user } = useAuth();
//   const [projects, setProjects] = useState([]);

//   console.log(projects, "project")

//   useEffect(() => {
//     getProjects(user.token).then(setProjects);
//   }, [user]);

//   return (
//     <>
//       <h2>My Projects</h2>
//       {projects.map(p => (
//         <ProjectCard key={p._id} project={p} />
//       ))}
//     </>
//   );
// }

// export default Dashboard;


import { useEffect, useState } from "react";
import { getProjects, createProject } from "../api/projects";
import { useAuth } from "../context/AuthContext";
import ProjectCard from "../Components/ProjectCard.jsx";

function Dashboard() {
  const { user } = useAuth();
  const [projects, setProjects] = useState([]);
  const [name, setName] = useState("");
  const [Description, setDescription] = useState("")

  useEffect(() => {
    if (!user?.token) return;
    getProjects(user.token).then(setProjects);
  }, [user]);

  const submit = async () => {
    const project = await createProject(Description, name, user.token);
    setProjects(prev => [...prev, project]);
    setName("");
    setDescription("")
  };

  return (
    <div
    style={{
      minHeight: "100vh",
      background: "#f4f6f8",
      padding: "30px"
    }}
  >

    <h2
      style={{
        fontSize: "24px",
        marginBottom: "20px",
        color: "#333"
      }}
    >
      My Projects
    </h2>

    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "10px",
        marginBottom: "25px",
        maxWidth: "500px"
      }}
    >
      <input
        placeholder="Enter project name"
        value={name}
        onChange={e => setName(e.target.value)}
        style={{
          flex: 1,
          padding: "10px 12px",
          borderRadius: "6px",
          border: "1px solid #ccc",
          fontSize: "14px",
          outline: "none"
        }}
      />
       <input
        placeholder="Enter project Description"
        value={Description}
        onChange={e => setDescription(e.target.value)}
        style={{
          flex: 1,
          padding: "10px 12px",
          borderRadius: "6px",
          border: "1px solid #ccc",
          fontSize: "14px",
          outline: "none"
        }}
      />

      <button
        onClick={submit}
        style={{
          padding: "10px 16px",
          background: "#4f46e5",
          color: "#fff",
          border: "none",
          borderRadius: "6px",
          cursor: "pointer",
          fontWeight: "500"
        }}
      >
        Create
      </button>
    </div>

    {/* Project Grid */}
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))",
        gap: "20px"
      }}
    >
      {projects.map(p => (
        <ProjectCard key={p._id} project={p} />
      ))}
    </div>
  </div>
  );
}

export default Dashboard;
