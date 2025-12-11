import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import apiService from "./services/api";

export default function ManagerLogin() {
  const [email, setEmail] = useState("manager@example.com");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  async function submit(e) {
    e.preventDefault();
    setError(null);
    setLoading(true);

    const trimmedEmail = (email || "").trim().toLowerCase();
    const trimmedPassword = (password || "").trim();

    if (!trimmedEmail) {
      setError("Please enter manager email.");
      setLoading(false);
      return;
    }
    
    if (!trimmedPassword) {
      setError("Password is required.");
      setLoading(false);
      return;
    }
    
    if (trimmedPassword.length < 4) {
      setError("Password must be at least 4 characters.");
      setLoading(false);
      return;
    }

    try {
      const response = await apiService.login(trimmedEmail, trimmedPassword);
      
      if (response.user.role !== 'manager') {
        setError("This login is for managers only.");
        return;
      }

      // Store user info in localStorage for compatibility
      localStorage.setItem("ctm_user", JSON.stringify(response.user));
      navigate("/manager");
      
    } catch (error) {
      console.error('Login failed:', error);
      setError(error.message || 'Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-blue-100 flex items-center justify-center p-6">
      <div className="card p-6 bg-white rounded-lg w-full max-w-md shadow">
        <h2 className="text-2xl font-bold mb-4">Manager Login</h2>

        <form onSubmit={submit} className="flex flex-col gap-3">
          <label className="small">Email</label>
          <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="manager email"
            className="border px-3 py-2 rounded"
            type="email"
            required
          />

          <label className="small">Password</label>
          <input
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="password"
            className="border px-3 py-2 rounded"
            type="password"
            required
            minLength={4}
          />

          {error && <div className="text-red-600 text-sm">{error}</div>}

          <button type="submit" className="primary" disabled={loading}>
            {loading ? 'Logging in...' : 'Login as Manager'}
          </button>
        </form>

        <div className="small mt-3">
          If you want to test as a user, go to{" "}
          <Link to="/user-login" className="text-blue-600">User Login</Link>.
        </div>
        
        <div className="small mt-2 text-gray-600">
          Don't have an account? <Link to="/register" className="text-blue-600">Register here</Link>
        </div>
      </div>
    </div>
  );
}
