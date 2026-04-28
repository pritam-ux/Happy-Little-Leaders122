import { useState } from 'react';
import { NavLink, Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

const links = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/programs', label: 'Programs' },
  { to: '/admissions', label: 'Admissions' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate('/');
  }

  const dashboardPath =
    user?.role === 'admin'
      ? '/dashboard-admin'
      : user?.role === 'teacher'
      ? '/dashboard-teacher'
      : '/dashboard-parent';

  return (
    <header className="sticky top-0 z-40 backdrop-blur bg-white/80 border-b border-ink/5">
      <div className="section flex items-center justify-between py-3">
        <Link to="/" className="flex items-center gap-2" onClick={() => setOpen(false)}>
          <span className="w-10 h-10 rounded-2xl bg-gradient-to-br from-orange-300 to-pink-300 grid place-items-center text-white font-extrabold shadow-pop">HL</span>
          <span className="font-display font-extrabold text-lg leading-none">
            Happy Little Leaders
            <span className="block text-xs font-semibold text-orange-500">Born to Win</span>
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-1">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.to === '/'}
              className={({ isActive }) =>
                `px-3 py-2 rounded-full text-sm font-semibold transition ${
                  isActive ? 'bg-orange-100 text-orange-600' : 'hover:bg-ink/5 text-ink/80'
                }`
              }
            >
              {l.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-2">
          {user ? (
            <>
              <Link to={dashboardPath} className="btn-secondary !py-2 !px-4 text-sm">
                {user.name?.split(' ')[0] || 'Dashboard'}
              </Link>
              <button onClick={handleLogout} className="btn-ghost !py-2 !px-3 text-sm">Logout</button>
            </>
          ) : (
            <>
              <Link to="/login" className="btn-ghost !py-2 !px-4 text-sm">Login</Link>
              <Link to="/admissions" className="btn-primary !py-2 !px-4 text-sm">Enroll Now</Link>
            </>
          )}
        </div>

        <button
          aria-label="Toggle menu"
          className="md:hidden w-10 h-10 grid place-items-center rounded-xl border border-ink/10"
          onClick={() => setOpen((v) => !v)}
        >
          <span className="text-2xl leading-none">{open ? '×' : '☰'}</span>
        </button>
      </div>

      {open && (
        <div className="md:hidden border-t border-ink/5 bg-white">
          <div className="section py-3 flex flex-col gap-1">
            {links.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                end={l.to === '/'}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `px-3 py-2 rounded-xl font-semibold ${isActive ? 'bg-orange-100 text-orange-600' : 'hover:bg-ink/5'}`
                }
              >
                {l.label}
              </NavLink>
            ))}
            <div className="flex gap-2 pt-2">
              {user ? (
                <>
                  <Link to={dashboardPath} onClick={() => setOpen(false)} className="btn-secondary flex-1 !py-2">My Dashboard</Link>
                  <button onClick={() => { setOpen(false); handleLogout(); }} className="btn-ghost !py-2">Logout</button>
                </>
              ) : (
                <>
                  <Link to="/login" onClick={() => setOpen(false)} className="btn-secondary flex-1 !py-2">Login</Link>
                  <Link to="/admissions" onClick={() => setOpen(false)} className="btn-primary flex-1 !py-2">Enroll</Link>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
