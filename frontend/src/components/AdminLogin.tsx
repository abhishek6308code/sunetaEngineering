// import { useState } from 'react';
// import { API } from '../api';

// export default function AdminLogin() {
//   const [email, setEmail] = useState('');
//   const [password, setPassword] = useState('');

//   const login = async (e: any) => {
//     e.preventDefault();
//     const res = await API.post('/admin/login', { email, password });
//     localStorage.setItem('admin_token', res.data.token);
//     window.location.href = '/admin/dashboard';
//   };

//   return (
//     <div className="min-h-screen flex items-center justify-center bg-gray-100">
//       <form onSubmit={login} className="bg-white p-8 rounded-xl w-96 space-y-4 shadow">
//         <h2 className="text-2xl font-bold">Admin Login</h2>
//         <input className="input" placeholder="Email" onChange={e => setEmail(e.target.value)} />
//         <input type="password" className="input" placeholder="Password" onChange={e => setPassword(e.target.value)} />
//         <button className="btn-primary">Login</button>
//       </form>
//     </div>
//   );
// }
import { useState } from 'react';
import { API } from '../api';
import { useNavigate } from 'react-router-dom';

export default function AdminLogin() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const login = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    // Frontend validation
    if (!email || !password) {
      return setError('Email and password are required');
    }

    try {
      setLoading(true);
      const res = await API.post('/admin/login', { email, password });

      localStorage.setItem('admin_token', res.data.token);
      navigate('/admin/dashboard'); // SPA-safe navigation
    } catch (err: any) {
      if (err.response?.status === 401) {
        setError('Invalid email or password');
      } else {
        setError('Server error. Please try again.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <form
        onSubmit={login}
        className="bg-white p-8 rounded-xl w-96 space-y-4 shadow"
      >
        <h2 className="text-2xl font-bold text-center">Admin Login</h2>

        <input
          type="email"
          className="input"
          placeholder="Email"
          value={email}
          onChange={e => setEmail(e.target.value)}
        />

        <input
          type="password"
          className="input"
          placeholder="Password"
          value={password}
          onChange={e => setPassword(e.target.value)}
        />

        {error && <p className="text-red-600 text-sm">{error}</p>}

        <button
          type="submit"
          disabled={loading}
          className="btn-primary disabled:opacity-50"
        >
          {loading ? 'Logging in...' : 'Login'}
        </button>
      </form>
    </div>
  );
}
