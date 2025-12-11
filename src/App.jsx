import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";

import ManagerLogin from "./ManagerLogin.jsx";
import UserLogin from "./UserLogin.jsx";
import ManagerPage from "./ManagerPage.jsx";
import UserPage from "./UserPage.jsx";
import Register from "./Register.jsx";
import TestAPI from "./TestAPI.jsx";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/manager-login" replace />} />
      <Route path="/manager-login" element={<ManagerLogin />} />
      <Route path="/user-login" element={<UserLogin />} />
      <Route path="/register" element={<Register />} />
      <Route path="/test-api" element={<TestAPI />} />

      <Route path="/manager" element={<ManagerPage />} />
      <Route path="/user" element={<UserPage />} />

      {/* fallback */}
      <Route path="*" element={<div style={{padding:20}}>Not found — <a href="/manager-login">Manager Login</a></div>} />
    </Routes>
  );
}

export default App;
