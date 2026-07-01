import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { CheckCircle2, LogOut, Plus, Trash2, Edit3 } from 'lucide-react';
import { request, setSession, clearSession, getUser } from './api/client';
import './style.css';

function AuthPage({ onAuth }) {
  const [mode, setMode] = useState('login');
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');

  async function submit(e) {
    e.preventDefault();
    setError('');
    try {
      const path = mode === 'login' ? '/auth/login' : '/auth/register';
      const payload = mode === 'login' ? { email: form.email, password: form.password } : form;
      const data = await request(path, { method: 'POST', body: JSON.stringify(payload) });
      setSession(data);
      onAuth(data.user);
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <main className="auth-page">
      <section className="auth-card">
        <div className="brand"><CheckCircle2 /> Junior Task Manager</div>
        <h1>{mode === 'login' ? 'Welcome back' : 'Create your account'}</h1>
        <p>Plan tasks, track priorities, and stay organized.</p>
        <form onSubmit={submit}>
          {mode === 'register' && <input placeholder="Full name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} required />}
          <input placeholder="Email" type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} required />
          <input placeholder="Password" type="password" value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} required />
          {error && <div className="error">{error}</div>}
          <button>{mode === 'login' ? 'Login' : 'Register'}</button>
        </form>
        <button className="link-btn" onClick={() => setMode(mode === 'login' ? 'register' : 'login')}>
          {mode === 'login' ? 'Need an account? Register' : 'Already have an account? Login'}
        </button>
      </section>
    </main>
  );
}

function TaskForm({ onCreate }) {
  const [task, setTask] = useState({ title: '', description: '', priority: 'Medium', status: 'Todo', due_date: '' });

  async function submit(e) {
    e.preventDefault();
    const payload = { ...task, due_date: task.due_date ? new Date(task.due_date).toISOString() : null };
    const created = await request('/tasks', { method: 'POST', body: JSON.stringify(payload) });
    onCreate(created);
    setTask({ title: '', description: '', priority: 'Medium', status: 'Todo', due_date: '' });
  }

  return (
    <form className="task-form" onSubmit={submit}>
      <input placeholder="Task title" value={task.title} onChange={e => setTask({ ...task, title: e.target.value })} required />
      <input placeholder="Description" value={task.description} onChange={e => setTask({ ...task, description: e.target.value })} />
      <select value={task.priority} onChange={e => setTask({ ...task, priority: e.target.value })}>
        <option>Low</option><option>Medium</option><option>High</option>
      </select>
      <select value={task.status} onChange={e => setTask({ ...task, status: e.target.value })}>
        <option>Todo</option><option>In Progress</option><option>Done</option>
      </select>
      <input type="datetime-local" value={task.due_date} onChange={e => setTask({ ...task, due_date: e.target.value })} />
      <button><Plus size={18} /> Add Task</button>
    </form>
  );
}

function Dashboard({ user, onLogout }) {
  const [tasks, setTasks] = useState([]);
  const [error, setError] = useState('');

  async function loadTasks() {
    try { setTasks(await request('/tasks')); }
    catch (err) { setError(err.message); }
  }

  useEffect(() => { loadTasks(); }, []);

  async function remove(id) {
    await request(`/tasks/${id}`, { method: 'DELETE' });
    setTasks(tasks.filter(t => t.id !== id));
  }

  async function toggle(task) {
    const updated = await request(`/tasks/${task.id}`, {
      method: 'PUT',
      body: JSON.stringify({ completed: !task.completed, status: !task.completed ? 'Done' : 'Todo' })
    });
    setTasks(tasks.map(t => t.id === updated.id ? updated : t));
  }

  const total = tasks.length;
  const done = tasks.filter(t => t.completed || t.status === 'Done').length;

  return (
    <main className="dashboard">
      <header>
        <div>
          <h1>Task Dashboard</h1>
          <p>Hi {user?.name}, you have {total - done} active task(s).</p>
        </div>
        <button className="logout" onClick={onLogout}><LogOut size={18} /> Logout</button>
      </header>

      <section className="stats">
        <div><strong>{total}</strong><span>Total Tasks</span></div>
        <div><strong>{done}</strong><span>Completed</span></div>
        <div><strong>{total - done}</strong><span>Remaining</span></div>
      </section>

      <TaskForm onCreate={(task) => setTasks([task, ...tasks])} />
      {error && <div className="error">{error}</div>}

      <section className="task-list">
        {tasks.map(task => (
          <article className={`task-card ${task.completed ? 'complete' : ''}`} key={task.id}>
            <div>
              <h3>{task.title}</h3>
              <p>{task.description || 'No description'}</p>
              <div className="chips">
                <span>{task.priority}</span>
                <span>{task.status}</span>
                {task.due_date && <span>Due {new Date(task.due_date).toLocaleString()}</span>}
              </div>
            </div>
            <div className="actions">
              <button onClick={() => toggle(task)}><Edit3 size={16} /> {task.completed ? 'Reopen' : 'Done'}</button>
              <button className="danger" onClick={() => remove(task.id)}><Trash2 size={16} /></button>
            </div>
          </article>
        ))}
        {tasks.length === 0 && <p className="empty">No tasks yet. Add your first task above.</p>}
      </section>
    </main>
  );
}

function App() {
  const [user, setUser] = useState(getUser());
  function logout() { clearSession(); setUser(null); }
  return user ? <Dashboard user={user} onLogout={logout} /> : <AuthPage onAuth={setUser} />;
}

createRoot(document.getElementById('root')).render(<App />);
