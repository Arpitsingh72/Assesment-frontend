// src/api/analytics.js
export const getProjectAnalytics = async (projectId, token) => {
  try{
    const res = await fetch(`http://localhost:5000/api/analytics/projects/${projectId}`, {
      headers: { Authorization: `Bearer ${token}` }
    });
    return res.json();
  }catch(err){
    console.log(err)
  }
  
  };
  
  export const getTeamAnalytics = async (token) => {
    const res = await fetch(`http://localhost:5000/api/analytics/team`, {
      headers: { Authorization: `Bearer ${token}` }
    });
    return res.json();
  };
  
  export const getTagAnalytics = async (token) => {
    const res = await fetch(`http://localhost:5000/api/analytics/tags`, {
      headers: { Authorization: `Bearer ${token}` }
    });
    return res.json();
  };
  