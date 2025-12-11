import React, { useState } from 'react';
import apiService from './services/api';

export default function TestAPI() {
  const [result, setResult] = useState('');
  const [loading, setLoading] = useState(false);

  const testHealthCheck = async () => {
    setLoading(true);
    try {
      const response = await apiService.healthCheck();
      setResult(`Health Check Success: ${JSON.stringify(response)}`);
    } catch (error) {
      setResult(`Health Check Error: ${error.message}`);
    }
    setLoading(false);
  };

  const testRegister = async () => {
    setLoading(true);
    try {
      const response = await apiService.register('testuser@example.com', 'test123', 'manager');
      setResult(`Register Success: ${JSON.stringify(response)}`);
    } catch (error) {
      setResult(`Register Error: ${error.message}`);
    }
    setLoading(false);
  };

  const testDirectFetch = async () => {
    setLoading(true);
    try {
      const response = await fetch('http://localhost:5000/api/health');
      const data = await response.json();
      setResult(`Direct Fetch Success: ${JSON.stringify(data)}`);
    } catch (error) {
      setResult(`Direct Fetch Error: ${error.message}`);
    }
    setLoading(false);
  };

  return (
    <div className="p-6 max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">API Connection Test</h1>
      
      <div className="space-y-4">
        <button 
          onClick={testHealthCheck}
          disabled={loading}
          className="bg-blue-500 text-white px-4 py-2 rounded mr-2"
        >
          Test Health Check
        </button>
        
        <button 
          onClick={testDirectFetch}
          disabled={loading}
          className="bg-green-500 text-white px-4 py-2 rounded mr-2"
        >
          Test Direct Fetch
        </button>
        
        <button 
          onClick={testRegister}
          disabled={loading}
          className="bg-purple-500 text-white px-4 py-2 rounded mr-2"
        >
          Test Register
        </button>
      </div>

      <div className="mt-6 p-4 bg-gray-100 rounded">
        <h3 className="font-bold">Result:</h3>
        <pre className="whitespace-pre-wrap">{loading ? 'Loading...' : result}</pre>
      </div>

      <div className="mt-4 text-sm text-gray-600">
        <p>API Base URL: {import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api'}</p>
        <p>Current URL: {window.location.href}</p>
      </div>
    </div>
  );
}