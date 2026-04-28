import { useState } from 'react';
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

const roleHome = {
  admin: '/dashboard-admin',
  teacher: '/dashboard-teacher',
  parent: '/dashboard-parent',
};

export default function Login() {
  const { user, login, register, loading } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [mode, setMode] = useState('login');
  const [form, setForm] = useState({ name: '', email: '', password: '', role: 'parent', childName: '' });
  const [error, setError] = useState(null);

  if (user) {
    return <Navigate to={location.state?.from?.pathname || roleHome[user.role]} replace />;
  }

  async function submit(e) {
    e.preventDefault();
    setError(null);
    try {
      const u = mode === 'login'
        ? await login(form.email, form.password)
        : await register(form);
      navigate(roleHome[u.role]);
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <section className="section py-16 grid md:grid-cols-2 gap-8 items-center">
      <div className="hidden md:block">
        <span className="chip">Login portal</span>
        <h1 className="heading text-4xl mt-4">Welcome back to HLL</h1>
        <p className="mt-3 text-ink/70 max-w-md">
          Parents, teachers and admins — sign in to access dashboards, attendance, announcements and more.
        </p>
        <div className="mt-8 grid gap-3 max-w-md">
          {[
            { role: 'parent', desc: 'Track progress, attendance & announcements' },
            { role: 'teacher', desc: 'Mark attendance, post updates & manage class' },
            { role: 'admin', desc: 'Manage users, announcements & reports' },
          ].map((r) => (
            <div key={r.role} className="card flex items-center gap-3 !py-4">
              <div className="w-10 h-10 rounded-2xl bg-orange-100 grid place-items-center text-xl">
                {r.role === 'parent' ? '👪' : r.role === 'teacher' ? '👩‍🏫' : '🧑‍💼'}
              </div>
              <div>
                <div className="font-bold capitalize">{r.role}</div>
                <div className="text-sm text-ink/70">{r.desc}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="card">
        <div className="flex bg-ink/5 rounded-full p-1 text-sm font-bold mb-5">
          <button
            type="button"
            onClick={() => setMode('login')}
            className={`flex-1 py-2 rounded-full transition ${mode === 'login' ? 'bg-white shadow-soft' : ''}`}
          >
            Login
          </button>
          <button
            type="button"
            onClick={() => setMode('register')}
            className={`flex-1 py-2 rounded-full transition ${mode === 'register' ? 'bg-white shadow-soft' : ''}`}
          >
            Register
          </button>
        </div>

        <form onSubmit={submit} className="space-y-3">
          {mode === 'register' && (
            <>
              <div>
                <label className="label">Full name</label>
                <input className="input" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
              </div>
              <div className="grid sm:grid-cols-2 gap-3">
                <div>
                  <label className="label">Role</label>
                  <select className="input" value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })}>
                    <option value="parent">Parent</option>
                    <option value="teacher">Teacher</option>
                  </select>
                </div>
                {form.role === 'parent' && (
                  <div>
                    <label className="label">Child's name</label>
                    <input className="input" value={form.childName} onChange={(e) => setForm({ ...form, childName: e.target.value })} />
                  </div>
                )}
              </div>
            </>
          )}
          <div>
            <label className="label">Email</label>
            <input type="email" required className="input" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
          </div>
          <div>
            <label className="label">Password</label>
            <input type="password" required minLength={6} className="input" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
          </div>
          <button disabled={loading} className="btn-primary w-full">
            {loading ? 'Please wait…' : mode === 'login' ? 'Login' : 'Create account'}
          </button>
          {error && <p className="text-sm text-red-600">{error}</p>}
        </form>

        <div className="mt-5 text-xs text-ink/60 border-t border-ink/5 pt-4">
          <div className="font-bold mb-1">Demo accounts (after running seed):</div>
          <div>👪 parent@hll.com / parent123</div>
          <div>👩‍🏫 teacher@hll.com / teacher123</div>
          <div>🧑‍💼 admin@hll.com / admin123</div>
        </div>

        <p className="text-xs text-center mt-5 text-ink/60">
          New to HLL? <Link to="/admissions" className="text-orange-500 font-bold">Apply for admission</Link>
        </p>
      </div>
    </section>
  );
}
