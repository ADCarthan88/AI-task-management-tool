import React, { useState, useEffect } from 'react';
import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

function App() {
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState({ title: '', description: '' });
  const [token, setToken] = useState(localStorage.getItem('token'));
  const [user, setUser] = useState(null);
  const [authMode, setAuthMode] = useState('login');
  const [authData, setAuthData] = useState({ email: '', password: '', name: '' });

  useEffect(() => {
    if (token) {
      fetchTasks();
      const userData = localStorage.getItem('user');
      if (userData) setUser(JSON.parse(userData));
    }
  }, [token]);

  const fetchTasks = async () => {
    try {
      const response = await axios.get(`${API_URL}/tasks`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setTasks(response.data);
    } catch (error) {
      console.error('Error fetching tasks:', error);
    }
  };

  const handleAuth = async (e) => {
    e.preventDefault();
    try {
      const endpoint = authMode === 'login' ? 'login' : 'register';
      const response = await axios.post(`${API_URL}/auth/${endpoint}`, authData);
      
      setToken(response.data.token);
      setUser(response.data.user);
      localStorage.setItem('token', response.data.token);
      localStorage.setItem('user', JSON.stringify(response.data.user));
      setAuthData({ email: '', password: '', name: '' });
    } catch (error) {
      alert(error.response?.data?.error || 'Authentication failed');
    }
  };

  const createTask = async (e) => {
    e.preventDefault();
    try {
      await axios.post(`${API_URL}/tasks`, newTask, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setNewTask({ title: '', description: '' });
      fetchTasks();
    } catch (error) {
      console.error('Error creating task:', error);
    }
  };

  const updateTaskStatus = async (taskId, status) => {
    try {
      await axios.put(`${API_URL}/tasks/${taskId}`, { status }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      fetchTasks();
    } catch (error) {
      console.error('Error updating task:', error);
    }
  };

  const logout = () => {
    setToken(null);
    setUser(null);
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setTasks([]);
  };

  if (!token) {
    return (
      <div style={{ padding: '20px', maxWidth: '400px', margin: '0 auto' }}>
        <h1>AI Task Manager</h1>
        <form onSubmit={handleAuth}>
          <h2>{authMode === 'login' ? 'Login' : 'Register'}</h2>
          
          {authMode === 'register' && (
            <input
              type="text"
              placeholder="Name"
              value={authData.name}
              onChange={(e) => setAuthData({...authData, name: e.target.value})}
              required
              style={{ width: '100%', margin: '5px 0', padding: '8px' }}
            />
          )}
          
          <input
            type="email"
            placeholder="Email"
            value={authData.email}
            onChange={(e) => setAuthData({...authData, email: e.target.value})}
            required
            style={{ width: '100%', margin: '5px 0', padding: '8px' }}
          />
          
          <input
            type="password"
            placeholder="Password"
            value={authData.password}
            onChange={(e) => setAuthData({...authData, password: e.target.value})}
            required
            style={{ width: '100%', margin: '5px 0', padding: '8px' }}
          />
          
          <button type="submit" style={{ width: '100%', padding: '10px', margin: '10px 0' }}>
            {authMode === 'login' ? 'Login' : 'Register'}
          </button>
        </form>
        
        <button 
          onClick={() => setAuthMode(authMode === 'login' ? 'register' : 'login')}
          style={{ width: '100%', padding: '8px' }}
        >
          Switch to {authMode === 'login' ? 'Register' : 'Login'}
        </button>
      </div>
    );
  }

  return (
    <div style={{ padding: '20px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h1>AI Task Manager</h1>
        <div>
          <span>Welcome, {user?.name}!</span>
          <button onClick={logout} style={{ marginLeft: '10px' }}>Logout</button>
        </div>
      </div>
      
      <form onSubmit={createTask} style={{ marginBottom: '20px' }}>
        <input
          type="text"
          placeholder="Task title"
          value={newTask.title}
          onChange={(e) => setNewTask({...newTask, title: e.target.value})}
          required
          style={{ padding: '8px', marginRight: '10px' }}
        />
        <textarea
          placeholder="Description"
          value={newTask.description}
          onChange={(e) => setNewTask({...newTask, description: e.target.value})}
          style={{ padding: '8px', marginRight: '10px' }}
        />
        <button type="submit">Add Task</button>
      </form>

      <div>
        {tasks.map(task => (
          <div key={task._id} style={{ 
            border: '1px solid #ccc', 
            margin: '10px 0', 
            padding: '15px',
            borderRadius: '5px',
            backgroundColor: task.status === 'completed' ? '#f0f8f0' : '#fff'
          }}>
            <h3>{task.title}</h3>
            <p>{task.description}</p>
            <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
              <span>Status: {task.status}</span>
              <select 
                value={task.status} 
                onChange={(e) => updateTaskStatus(task._id, e.target.value)}
              >
                <option value="pending">Pending</option>
                <option value="in-progress">In Progress</option>
                <option value="completed">Completed</option>
              </select>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;