// src/api/projects.js
export const getProjects = async (token) => {
  try{
    const res = await fetch("http://localhost:5000/api/projects", {
      headers: { Authorization: `Bearer ${token}` }
    });
    return res.json();
  }catch(err){
    console.log("Some error found")
  }
};
  
export const createProject = async (Description, name, token) => {
    const res = await fetch("http://localhost:5000/api/projects", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify({ name, Description })
    });
  
    return res.json();
  };
  