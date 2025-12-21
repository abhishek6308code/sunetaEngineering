import { useState } from 'react';
import { API } from '../api';

export default function AdminLogin() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const login = async (e: any) => {
    e.preventDefault();
    const res = await API.post('/admin/login', { email, password });
    localStorage.setItem('admin_token', res.data.token);
    window.location.href = '/admin/dashboard';
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <form onSubmit={login} className="bg-white p-8 rounded-xl w-96 space-y-4 shadow">
        <h2 className="text-2xl font-bold">Admin Login</h2>
        <input className="input" placeholder="Email" onChange={e => setEmail(e.target.value)} />
        <input type="password" className="input" placeholder="Password" onChange={e => setPassword(e.target.value)} />
        <button className="btn-primary">Login</button>
      </form>
    </div>
  );
}
