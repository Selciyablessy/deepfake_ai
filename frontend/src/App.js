import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Dashboard from "./components/common/Dashboard";
import Login from "./components/common/Login";
import Signup from "./components/common/Signup";
import UserDashboard from "./components/user/UserDashboard";
import Upload from "./components/user/Upload";
import History from "./components/user/History";
import Profile from "./components/user/Profile";
import CaseStudy from "./components/user/CaseStudy";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="upload" element={<Upload />} />
          <Route path="history" element={<History />} />
          <Route path="profile" element={<Profile />} />
        <Route path="/" element={<Dashboard />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/dashboard" element={<UserDashboard />} />
        <Route path="/casestudy" element={<CaseStudy />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
