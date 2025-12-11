import React, { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import apiService from "./services/api";

/**
 * Manager page:
 * - shows all tasks
 * - manager can add task (title, assignee email, description)
 * - manager can logout (navigates to manager-login)
 * - after adding a task, the task is persisted and will be visible to matching user when they login
 */
export default function ManagerPage() {
  const navigate = useNavigate();
  const u = JSON.parse(localStorage.getItem("ctm_user") || "null");
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [assignee, setAssignee] = useState("");
  const [desc, setDesc] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!u || u.role !== "manager") {
      navigate("/manager-login");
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

  async function addTask() {
    if (!title.trim() || !assignee.trim()) {
      return alert("Title and assignee required");
    }

    try {
      setLoading(true);
      setError(null);
      
      await apiService.createTask(
        title.trim(),
        desc.trim(),
        assignee.trim().toLowerCase()
      );

      // Clear form
      setTitle("");
      setAssignee("");
      setDesc("");
      
      // Reload tasks
      await loadTasks();
      
      alert("Task created successfully!");
    } catch (error) {
      console.error('Failed to create task:', error);
      alert(`Failed to create task: ${error.message}`);
    } finally {
      setLoading(false);
    }
  }

  function logout() {
    apiService.logout();
    localStorage.removeItem("ctm_user");
    navigate("/manager-login");
  }

  async function deleteTask(id) {
    if (!confirm("Delete task?")) return;
    
    try {
      setLoading(true);
      setError(null);
      
      await apiService.deleteTask(id);
      await loadTasks(); // Reload tasks after deletion
      
    } catch (error) {
      console.error('Failed to delete task:', error);
      alert(`Failed to delete task: ${error.message}`);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-purple-100 flex items-start justify-center p-6">
      <div className="w-full max-w-3xl">
        <div className="card p-6 bg-white rounded-lg shadow">
          <div className="flex justify-between items-center mb-4">
            <div>
              <h2 className="text-2xl font-bold">Manager Dashboard</h2>
              <div className="text-sm text-neutral-600">Logged in as <b>{u?.email}</b></div>
            </div>
            <div className="flex gap-2">
              <Link to="/user-login" className="ghost px-3 py-2">User Login</Link>
              <button onClick={logout} className="danger px-3 py-2">Logout</button>
            </div>
          </div>

          {error && (
            <div className="mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded">
              {error}
            </div>
          )}

          <div className="mb-4 p-4 bg-lime-50 rounded">
            <h3 className="font-medium mb-2">Add Task</h3>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
              <input 
                value={title} 
                onChange={e=>setTitle(e.target.value)} 
                placeholder="Title" 
                className="border px-3 py-2 rounded col-span-2"
                disabled={loading}
              />
              <input 
                value={assignee} 
                onChange={e=>setAssignee(e.target.value)} 
                placeholder="Assignee email" 
                className="border px-3 py-2 rounded"
                disabled={loading}
              />
              <textarea 
                value={desc} 
                onChange={e=>setDesc(e.target.value)} 
                placeholder="Description" 
                className="border px-3 py-2 rounded sm:col-span-3"
                disabled={loading}
              ></textarea>
              <div className="sm:col-span-3 flex gap-2">
                <button 
                  onClick={addTask} 
                  className="primary"
                  disabled={loading}
                >
                  {loading ? 'Creating...' : 'Create Task'}
                </button>
                <button 
                  onClick={()=>{ setTitle(''); setAssignee(''); setDesc(''); }} 
                  className="ghost"
                  disabled={loading}
                >
                  Clear
                </button>
              </div>
            </div>
          </div>

          <h3 className="font-semibold mb-2">All tasks</h3>
          {loading && <div className="text-center py-4">Loading tasks...</div>}
          
          <ul className="task-list bg-pink-100">
            {tasks.map(t => (
              <li key={t.id} className="flex justify-between items-center p-3 bg-white border rounded">
                <div>
                  <div className="font-semibold">{t.title}</div>
                  <div className="text-sm text-neutral-600">{t.description}</div>
                  <div className="text-xs mt-1">Assignee: <b>{t.assignee}</b> · Creator: <b>{t.creator}</b></div>
                </div>
                <div className="flex items-center gap-2">
                  <div className="text-sm capitalize">{t.status}</div>
                  <button 
                    onClick={()=>deleteTask(t.id)} 
                    className="text-red-600 hover:text-red-800"
                    disabled={loading}
                  >
                    Delete
                  </button>
                </div>
              </li>
            ))}
            {!loading && tasks.length === 0 && (
              <li className="italic text-neutral-600 p-3">No tasks yet.</li>
            )}
          </ul>
        </div>
      </div>
    </div>
  );
}
