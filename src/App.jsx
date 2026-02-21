import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";

import UnifiedLogin from "./UnifiedLogin.jsx";
import ManagerPage from "./ManagerPage.jsx";
import UserPage from "./UserPage.jsx";
import Register from "./Register.jsx";
import TestAPI from "./TestAPI.jsx";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" replace />} />
      <Route path="/login" element={<UnifiedLogin />} />
      <Route path="/register" element={<Register />} />
      <Route path="/test-api" element={<TestAPI />} />

      <Route path="/manager" element={<ManagerPage />} />
      <Route path="/user" element={<UserPage />} />

      {/* Legacy routes - redirect to unified login */}
      <Route path="/manager-login" element={<Navigate to="/login" replace />} />
      <Route path="/user-login" element={<Navigate to="/login" replace />} />

      {/* fallback */}
      <Route path="*" element={<div style={{padding:20}}>Not found — <a href="/login">Login</a></div>} />
    </Routes>
  );
}

export default App;
