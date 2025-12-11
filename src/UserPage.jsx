import React, { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import apiService from "./services/api";

/**
 * User page:
 * - shows only tasks where assignee === user.email
 * - user can update status of their assigned tasks
 * - logout returns to user-login page
 */
export default function UserPage() {
  const navigate = useNavigate();
  const u = JSON.parse(localStorage.getItem("ctm_user") || "null");
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!u || u.role !== "user") {
      navigate("/user-login");
      return;
    }
    loadTasks();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function loadTasks() {
    try {
      setLoading(true);
      setError(null);
      const response = await apiService.getTasks();
      setTasks(response.tasks || []);
    } catch (error) {
      console.error('Failed to load tasks:', error);
      setError('Failed to load tasks. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  async function updateStatus(taskId, newStatus) {
    try {
      setError(null);
      await apiService.updateTaskStatus(taskId, newStatus);
      
      // Update the task in the local state
      setTasks(prevTasks => 
        prevTasks.map(t => 
          t.id === taskId ? { ...t, status: newStatus } : t
        )
      );
    } catch (error) {
      console.error('Failed to update task status:', error);
      setError('Failed to update task status. Please try again.');
    }
  }

  function logout() {
    apiService.logout();
    localStorage.removeItem("ctm_user");
    navigate("/user-login");
  }

  return (
    <div className="min-h-screen bg-gray-100 flex items-start justify-center p-6">
      <div className="w-full max-w-3xl">
        <div className="card p-6 bg-aqua rounded-lg shadow">
          <div className="flex justify-between items-center mb-4">
            <div>
              <h2 className="text-2xl font-bold">Your Tasks</h2>
              <div className="text-sm text-neutral-600">Logged in as <b>{u?.email}</b></div>
            </div>
            <div className="flex gap-2">
              <Link to="/manager-login" className="ghost px-3 py-2">Manager Login</Link>
              <button onClick={logout} className="danger px-3 py-2">Logout</button>
            </div>
          </div>

          {error && (
            <div className="mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded">
              {error}
            </div>
          )}

          {loading && <div className="text-center py-4">Loading tasks...</div>}

          <ul className="task-list">
            {!loading && tasks.length === 0 && (
              <li className="italic text-neutral-600 p-3">No tasks assigned to you.</li>
            )}
            {tasks.map(t => (
              <li key={t.id} className="flex justify-between items-center p-3 bg-white border rounded">
                <div>
                  <div className="font-semibold">{t.title}</div>
                  <div className="text-sm text-neutral-600">{t.description}</div>
                </div>
                <div className="flex items-center gap-3">
                  <select 
                    value={t.status} 
                    onChange={(e)=>updateStatus(t.id, e.target.value)} 
                    className="border px-2 py-1 rounded"
                    disabled={loading}
                  >
                    <option value="todo">To do</option>
                    <option value="in-progress">In progress</option>
                    <option value="completed">Completed</option>
                  </select>
                </div>
              </li>
            ))}
          </ul>

        </div>
      </div>
    </div>
  );
}
