import { useState } from 'react';
import { API } from '../api';

export default function AdminSignup() {
  const [form, setForm] = useState({ name: '', email: '', password: '' });

  const submit = async (e: any) => {
    e.preventDefault();
    await API.post('/admin/signup', form);
    alert('Admin created');
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <form onSubmit={submit} className="bg-white p-8 rounded-xl w-96 space-y-4 shadow">
        <h2 className="text-2xl font-bold">Admin Signup</h2>
        <input className="input" placeholder="Name" onChange={e => setForm({...form, name: e.target.value})} />
        <input className="input" placeholder="Email" onChange={e => setForm({...form, email: e.target.value})} />
        <input type="password" className="input" placeholder="Password" onChange={e => setForm({...form, password: e.target.value})} />
        <button className="btn-primary">Create Admin</button>
      </form>
    </div>
  );
}
