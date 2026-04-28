import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext.jsx';
import { api } from '../api.js';

export default function ParentDashboard() {
  const { user } = useAuth();
  const [attendance, setAttendance] = useState([]);
  const [announcements, setAnnouncements] = useState([]);
  const [reports, setReports] = useState([]);
  const [err, setErr] = useState(null);

  useEffect(() => {
    Promise.all([
      api('/attendance', { auth: true }).catch((e) => { setErr(e.message); return []; }),
      api('/announcements', { auth: true }).catch(() => []),
      api('/reports', { auth: true }).catch(() => []),
    ]).then(([a, n, r]) => {
      setAttendance(a);
      setAnnouncements(n);
      setReports(r);
    });
  }, []);

  const present = attendance.filter((a) => a.status === 'present').length;
  const total = attendance.length;
  const pct = total ? Math.round((present / total) * 100) : 0;

  return (
    <div className="section py-10">
      <Header user={user} subtitle={user?.childName ? `Tracking ${user.childName}` : 'Parent dashboard'} />

      <div className="grid md:grid-cols-3 gap-4 mt-6">
        <Stat label="Attendance" value={`${pct}%`} hint={`${present}/${total} days`} icon="📅" />
        <Stat label="Announcements" value={announcements.length} hint="Recent updates" icon="📣" />
        <Stat label="Reports" value={reports.length} hint="Progress reports" icon="📈" />
      </div>

      <div className="grid md:grid-cols-2 gap-6 mt-8">
        <Card title="Recent attendance" icon="🗓️">
          {attendance.length === 0 ? (
            <p className="text-ink/60 text-sm">No attendance records yet.</p>
          ) : (
            <ul className="divide-y divide-ink/5">
              {attendance.slice(0, 8).map((a) => (
                <li key={a._id} className="flex justify-between py-2 text-sm">
                  <span>{a.date}</span>
                  <span className={`chip ${a.status === 'absent' ? 'bg-red-100 text-red-700' : a.status === 'late' ? 'bg-yellow-100 text-yellow-700' : ''}`}>{a.status}</span>
                </li>
              ))}
            </ul>
          )}
        </Card>

        <Card title="Announcements" icon="📣">
          {announcements.length === 0 ? (
            <p className="text-ink/60 text-sm">No announcements right now.</p>
          ) : (
            <ul className="space-y-3">
              {announcements.map((n) => (
                <li key={n._id} className="border-l-4 border-orange-300 pl-3">
                  <div className="font-bold">{n.title}</div>
                  <div className="text-sm text-ink/70">{n.body}</div>
                  <div className="text-xs text-ink/50 mt-1">{new Date(n.createdAt).toLocaleDateString()}</div>
                </li>
              ))}
            </ul>
          )}
        </Card>
      </div>

      <div className="mt-8">
        <Card title="Progress reports" icon="📈">
          {reports.length === 0 ? (
            <p className="text-ink/60 text-sm">Reports will appear here once teachers publish them.</p>
          ) : (
            <div className="grid sm:grid-cols-2 gap-4">
              {reports.map((r) => (
                <div key={r._id} className="border border-ink/5 rounded-2xl p-4">
                  <div className="font-bold">{r.term}</div>
                  <p className="text-sm text-ink/70 mt-1">{r.summary}</p>
                  {r.skills && (
                    <div className="grid grid-cols-2 gap-1 text-xs mt-3">
                      {Object.entries(r.skills).map(([k, v]) => (
                        <div key={k} className="flex justify-between">
                          <span className="capitalize">{k}</span>
                          <span className="font-bold">{'★'.repeat(v)}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </Card>
      </div>

      {err && <p className="text-sm text-red-600 mt-4">{err}</p>}
    </div>
  );
}

function Header({ user, subtitle }) {
  return (
    <div className="flex items-end justify-between flex-wrap gap-4">
      <div>
        <span className="chip">Welcome</span>
        <h1 className="heading text-3xl mt-2">Hi {user?.name?.split(' ')[0]} 👋</h1>
        <p className="text-ink/70">{subtitle}</p>
      </div>
    </div>
  );
}

function Stat({ label, value, hint, icon }) {
  return (
    <div className="card">
      <div className="flex items-center gap-3">
        <div className="w-12 h-12 rounded-2xl bg-mint grid place-items-center text-2xl">{icon}</div>
        <div>
          <div className="text-sm text-ink/60">{label}</div>
          <div className="text-2xl font-extrabold">{value}</div>
          <div className="text-xs text-ink/50">{hint}</div>
        </div>
      </div>
    </div>
  );
}

function Card({ title, icon, children }) {
  return (
    <div className="card">
      <div className="flex items-center gap-2 mb-3">
        <span className="text-xl">{icon}</span>
        <h2 className="heading text-lg">{title}</h2>
      </div>
      {children}
    </div>
  );
}
