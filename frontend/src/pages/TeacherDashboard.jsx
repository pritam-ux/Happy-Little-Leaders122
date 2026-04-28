import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext.jsx';
import { api } from '../api.js';

export default function TeacherDashboard() {
  const { user } = useAuth();
  const [tab, setTab] = useState('attendance');

  return (
    <div className="section py-10">
      <span className="chip">Teacher</span>
      <h1 className="heading text-3xl mt-2">Welcome, {user?.name?.split(' ')[0]} 👩‍🏫</h1>
      <p className="text-ink/70">{user?.classroom ? `Classroom: ${user.classroom}` : 'Manage your class'}</p>

      <div className="mt-6 flex gap-2 flex-wrap">
        {['attendance', 'announcement', 'updates'].map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`px-4 py-2 rounded-full text-sm font-bold ${tab === t ? 'bg-orange-400 text-white shadow-pop' : 'bg-white border border-ink/10'}`}
          >
            {t === 'attendance' ? '📅 Mark Attendance' : t === 'announcement' ? '📣 Post Announcement' : '✏️ Class Updates'}
          </button>
        ))}
      </div>

      <div className="mt-6">
        {tab === 'attendance' && <AttendanceTab />}
        {tab === 'announcement' && <AnnouncementTab />}
        {tab === 'updates' && <UpdatesTab />}
      </div>
    </div>
  );
}

function AttendanceTab() {
  const [students, setStudents] = useState([]);
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10));
  const [statuses, setStatuses] = useState({});
  const [msg, setMsg] = useState(null);

  useEffect(() => {
    api('/users', { auth: true })
      .then((all) => setStudents(all.filter((u) => u.role === 'parent')))
      .catch(() => {
        setStudents([
          { id: 'demo-1', name: 'Aarav (demo)', childName: 'Aarav' },
          { id: 'demo-2', name: 'Diya (demo)', childName: 'Diya' },
        ]);
      });
  }, []);

  function setStatus(id, status) {
    setStatuses((s) => ({ ...s, [id]: status }));
  }

  async function save() {
    setMsg(null);
    const tasks = Object.entries(statuses).map(([studentId, status]) =>
      api('/attendance', { auth: true, method: 'POST', body: { studentId, date, status } })
    );
    try {
      await Promise.all(tasks);
      setMsg({ ok: true, msg: 'Attendance saved!' });
    } catch (err) {
      setMsg({ ok: false, msg: err.message });
    }
  }

  return (
    <div className="card">
      <div className="flex items-center gap-3 mb-4 flex-wrap">
        <label className="label !mb-0">Date</label>
        <input type="date" className="input max-w-[180px]" value={date} onChange={(e) => setDate(e.target.value)} />
        <button onClick={save} className="btn-primary !py-2 !px-4 ml-auto">Save attendance</button>
      </div>
      <ul className="divide-y divide-ink/5">
        {students.length === 0 && <li className="py-4 text-ink/60 text-sm">No students yet. (Login as admin to seed users.)</li>}
        {students.map((s) => (
          <li key={s.id} className="py-3 flex items-center justify-between gap-3 flex-wrap">
            <div>
              <div className="font-bold">{s.childName || s.name}</div>
              <div className="text-xs text-ink/60">Parent: {s.name}</div>
            </div>
            <div className="flex gap-1">
              {['present', 'absent', 'late'].map((st) => (
                <button
                  key={st}
                  onClick={() => setStatus(s.id, st)}
                  className={`px-3 py-1 text-xs font-bold rounded-full capitalize ${
                    statuses[s.id] === st
                      ? st === 'present' ? 'bg-emerald-500 text-white'
                        : st === 'absent' ? 'bg-red-500 text-white'
                        : 'bg-yellow-500 text-white'
                      : 'bg-ink/5'
                  }`}
                >
                  {st}
                </button>
              ))}
            </div>
          </li>
        ))}
      </ul>
      {msg && <p className={`text-sm mt-3 ${msg.ok ? 'text-emerald-700' : 'text-red-600'}`}>{msg.msg}</p>}
    </div>
  );
}

function AnnouncementTab() {
  const [form, setForm] = useState({ title: '', body: '', audience: 'parents' });
  const [items, setItems] = useState([]);
  const [msg, setMsg] = useState(null);

  useEffect(() => {
    api('/announcements', { auth: true }).then(setItems).catch(() => {});
  }, []);

  async function post(e) {
    e.preventDefault();
    setMsg(null);
    try {
      const created = await api('/announcements', { auth: true, method: 'POST', body: form });
      setItems([created, ...items]);
      setForm({ title: '', body: '', audience: 'parents' });
      setMsg({ ok: true, msg: 'Posted!' });
    } catch (err) {
      setMsg({ ok: false, msg: err.message });
    }
  }

  return (
    <div className="grid md:grid-cols-2 gap-6">
      <form onSubmit={post} className="card space-y-3">
        <h3 className="heading text-lg">New announcement</h3>
        <div>
          <label className="label">Title</label>
          <input className="input" required value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
        </div>
        <div>
          <label className="label">Audience</label>
          <select className="input" value={form.audience} onChange={(e) => setForm({ ...form, audience: e.target.value })}>
            <option value="all">Everyone</option>
            <option value="parents">Parents</option>
            <option value="teachers">Teachers</option>
          </select>
        </div>
        <div>
          <label className="label">Message</label>
          <textarea className="input min-h-[120px]" required value={form.body} onChange={(e) => setForm({ ...form, body: e.target.value })} />
        </div>
        <button className="btn-primary w-full">Post announcement</button>
        {msg && <p className={`text-sm ${msg.ok ? 'text-emerald-700' : 'text-red-600'}`}>{msg.msg}</p>}
      </form>

      <div className="card">
        <h3 className="heading text-lg mb-3">Recent announcements</h3>
        {items.length === 0 ? (
          <p className="text-ink/60 text-sm">Nothing posted yet.</p>
        ) : (
          <ul className="space-y-3 max-h-96 overflow-auto scroll-shadow pr-2">
            {items.map((n) => (
              <li key={n._id} className="border-l-4 border-orange-300 pl-3">
                <div className="font-bold">{n.title}</div>
                <div className="text-sm text-ink/70">{n.body}</div>
                <div className="text-xs text-ink/50 mt-1">to {n.audience}</div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

function UpdatesTab() {
  return (
    <div className="card">
      <h3 className="heading text-lg mb-2">Class updates</h3>
      <p className="text-ink/70">
        Share daily activities, photos and notes with parents. (Hook this up to your media storage of choice — the
        announcement system already supports parent-only audience for quick updates.)
      </p>
      <div className="grid sm:grid-cols-3 gap-3 mt-5">
        {['Today\'s theme: Colors 🎨', 'Storytime: The Tortoise & Hare 🐢', 'Music: Action songs 🎵'].map((t) => (
          <div key={t} className="rounded-2xl bg-gradient-to-br from-sky2 to-mint p-4 font-semibold">{t}</div>
        ))}
      </div>
    </div>
  );
}
