// src/App.js
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import ProjectDetails from "./pages/ProjectDetails";
import { useAuth } from "./context/AuthContext";
import Signup from "./pages/Signup";

function App() {
  const { user } = useAuth();

  console.log(user, "user-->")

  return (
    // <BrowserRouter>
    //   <Routes>
    //     {!user && <Route path="*" element={<Login />} />}
    //     {user && (
    //       <>
    //         <Route path="/dashboard" element={<Dashboard />} />
    //         <Route path="/projects/:id" element={<ProjectDetails />} />
    //       </>
    //     )}
    //   </Routes>
    // </BrowserRouter>

    // user ? <Dashboard/> : <Login/>
    // <BrowserRouter>
    <Routes>
      {!user && (
        <>
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="*" element={<Navigate to="/login" />} />
        </>
      )}

      {user && (
        <>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/projects/:id" element={<ProjectDetails />} />
          <Route path="*" element={<Navigate to="/dashboard" />} />
        </>
      )}
    </Routes>
  // </BrowserRouter>

  );
}

export default App;
