import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import apiService from "./services/api";

export default function Register() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [role, setRole] = useState("user");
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
      setError("Please enter your email.");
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

    if (trimmedPassword !== confirmPassword) {
      setError("Passwords do not match.");
      setLoading(false);
      return;
    }

    try {
      const response = await apiService.register(trimmedEmail, trimmedPassword, role);
      
      // Store user info in localStorage for compatibility
      localStorage.setItem("ctm_user", JSON.stringify(response.user));
      
      // Navigate based on role
      if (role === 'manager') {
        navigate("/manager");
      } else {
        navigate("/user");
      }
      
    } catch (error) {
      console.error('Registration failed:', error);
      setError(error.message || 'Registration failed. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-green-100 flex items-center justify-center p-6">
      <div className="card p-6 bg-white rounded-lg w-full max-w-md shadow">
        <h2 className="text-2xl font-bold mb-4">Register</h2>

        <form onSubmit={submit} className="flex flex-col gap-3">
          <label className="small">Email</label>
          <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="your email"
            className="border px-3 py-2 rounded"
            type="email"
            required
            disabled={loading}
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
            disabled={loading}
          />

          <label className="small">Confirm Password</label>
          <input
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            placeholder="confirm password"
            className="border px-3 py-2 rounded"
            type="password"
            required
            minLength={4}
            disabled={loading}
          />

          <label className="small">Role</label>
          <select
            value={role}
            onChange={(e) => setRole(e.target.value)}
            className="border px-3 py-2 rounded"
            disabled={loading}
          >
            <option value="user">User</option>
            <option value="manager">Manager</option>
          </select>

          {error && <div className="text-red-600 text-sm">{error}</div>}

          <button type="submit" className="primary" disabled={loading}>
            {loading ? 'Creating Account...' : 'Register'}
          </button>
        </form>

        <div className="small mt-3">
          Already have an account?{" "}
          <Link to="/manager-login" className="text-blue-600">Manager Login</Link> or{" "}
          <Link to="/user-login" className="text-blue-600">User Login</Link>
        </div>
      </div>
    </div>
  );
}