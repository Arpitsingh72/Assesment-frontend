// src/api/tasks.js
export const getTasks = async (projectId, token) => {
  try{
    const res = await fetch(`http://localhost:5000/api/tasks/project/${projectId}`, {
      headers: { Authorization: `Bearer ${token}` }
    });
    return res.json();
  }catch(err){
  console.log(err)
  } 
  };
  
  export const changeStatus = async (taskId, status, token) => {
    await fetch(`http://localhost:5000/api/tasks/${taskId}/status`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify({ status })
    });
  };
  
  export const logTime = async (taskId, minutes, token) => {
    await fetch(`http://localhost:5000/api/tasks/${taskId}/time`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify({ minutes })
    });
  };
  