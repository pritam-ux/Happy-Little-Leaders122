import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext.jsx';
import { api } from '../api.js';

export default function AdminDashboard() {
  const { user } = useAuth();
  const [tab, setTab] = useState('overview');
  const [users, setUsers] = useState([]);
  const [inquiries, setInquiries] = useState([]);
  const [visits, setVisits] = useState([]);
  const [announcements, setAnnouncements] = useState([]);

  useEffect(() => {
    Promise.all([
      api('/users', { auth: true }).catch(() => []),
      api('/inquiries', { auth: true }).catch(() => []),
      api('/visits', { auth: true }).catch(() => []),
      api('/announcements', { auth: true }).catch(() => []),
    ]).then(([u, i, v, a]) => {
      setUsers(u);
      setInquiries(i);
      setVisits(v);
      setAnnouncements(a);
    });
  }, []);

  const counts = {
    parents: users.filter((u) => u.role === 'parent').length,
    teachers: users.filter((u) => u.role === 'teacher').length,
    admins: users.filter((u) => u.role === 'admin').length,
  };

  return (
    <div className="section py-10">
      <span className="chip">Administrator</span>
      <h1 className="heading text-3xl mt-2">Welcome, {user?.name?.split(' ')[0]} 🧑‍💼</h1>

      <div className="mt-6 flex gap-2 flex-wrap">
        {['overview', 'users', 'inquiries', 'visits', 'announcements'].map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`px-4 py-2 rounded-full text-sm font-bold capitalize ${tab === t ? 'bg-orange-400 text-white shadow-pop' : 'bg-white border border-ink/10'}`}
          >
            {t}
          </button>
        ))}
      </div>

      <div className="mt-6">
        {tab === 'overview' && (
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <Stat label="Parents" value={counts.parents} icon="👪" />
            <Stat label="Teachers" value={counts.teachers} icon="👩‍🏫" />
            <Stat label="Inquiries" value={inquiries.length} icon="📨" />
            <Stat label="Visit requests" value={visits.length} icon="📅" />
          </div>
        )}

        {tab === 'users' && <UsersTab users={users} setUsers={setUsers} />}
        {tab === 'inquiries' && <InquiriesTab items={inquiries} />}
        {tab === 'visits' && <VisitsTab items={visits} />}
        {tab === 'announcements' && <AnnouncementsTab items={announcements} setItems={setAnnouncements} />}
      </div>
    </div>
  );
}

function Stat({ label, value, icon }) {
  return (
    <div className="card">
      <div className="flex items-center gap-3">
        <div className="w-12 h-12 rounded-2xl bg-mint grid place-items-center text-2xl">{icon}</div>
        <div>
          <div className="text-sm text-ink/60">{label}</div>
          <div className="text-2xl font-extrabold">{value}</div>
        </div>
      </div>
    </div>
  );
}

function UsersTab({ users, setUsers }) {
  async function changeRole(id, role) {
    const updated = await api(`/users/${id}/role`, { auth: true, method: 'PATCH', body: { role } });
    setUsers((arr) => arr.map((u) => (u.id === updated.id ? updated : u)));
  }
  async function remove(id) {
    if (!confirm('Delete this user?')) return;
    await api(`/users/${id}`, { auth: true, method: 'DELETE' });
    setUsers((arr) => arr.filter((u) => u.id !== id));
  }

  return (
    <div className="card overflow-x-auto">
      <table className="min-w-full text-sm">
        <thead>
          <tr className="text-left text-ink/60">
            <th className="py-2 pr-4">Name</th>
            <th className="py-2 pr-4">Email</th>
            <th className="py-2 pr-4">Role</th>
            <th className="py-2 pr-4">Joined</th>
            <th />
          </tr>
        </thead>
        <tbody>
          {users.length === 0 && (
            <tr><td colSpan={5} className="py-6 text-center text-ink/60">No users.</td></tr>
          )}
          {users.map((u) => (
            <tr key={u.id} className="border-t border-ink/5">
              <td className="py-2 pr-4 font-bold">{u.name}</td>
              <td className="py-2 pr-4">{u.email}</td>
              <td className="py-2 pr-4">
                <select className="input !py-1 !px-2 text-xs" value={u.role} onChange={(e) => changeRole(u.id, e.target.value)}>
                  <option value="parent">parent</option>
                  <option value="teacher">teacher</option>
                  <option value="admin">admin</option>
                </select>
              </td>
              <td className="py-2 pr-4 text-ink/60">{new Date(u.createdAt).toLocaleDateString()}</td>
              <td className="py-2"><button onClick={() => remove(u.id)} className="text-red-500 text-xs font-bold">Delete</button></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function InquiriesTab({ items }) {
  return (
    <div className="card">
      {items.length === 0 ? (
        <p className="text-ink/60 text-sm">No inquiries yet.</p>
      ) : (
        <ul className="divide-y divide-ink/5">
          {items.map((i) => (
            <li key={i._id} className="py-3">
              <div className="flex justify-between gap-3">
                <div>
                  <div className="font-bold">{i.name} <span className="text-ink/50 text-sm font-normal">· {i.phone}</span></div>
                  <div className="text-sm text-ink/70">{i.message}</div>
                  {(i.program || i.childAge) && (
                    <div className="text-xs text-ink/50 mt-1">
                      {i.program && `Program: ${i.program}`} {i.childAge && `· Child age: ${i.childAge}`}
                    </div>
                  )}
                </div>
                <span className="chip h-fit">{i.source}</span>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function VisitsTab({ items }) {
  return (
    <div className="card">
      {items.length === 0 ? (
        <p className="text-ink/60 text-sm">No visit requests yet.</p>
      ) : (
        <ul className="divide-y divide-ink/5">
          {items.map((i) => (
            <li key={i._id} className="py-3 flex justify-between gap-3 flex-wrap">
              <div>
                <div className="font-bold">{i.name} <span className="text-ink/50 text-sm font-normal">· {i.phone}</span></div>
                <div className="text-sm text-ink/70">{i.notes || 'No notes'}</div>
              </div>
              <div className="text-right text-sm">
                <div className="font-bold">{i.preferredDate}</div>
                <div className="text-ink/60">{i.branch}</div>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function AnnouncementsTab({ items, setItems }) {
  const [form, setForm] = useState({ title: '', body: '', audience: 'all' });
  async function post(e) {
    e.preventDefault();
    const created = await api('/announcements', { auth: true, method: 'POST', body: form });
    setItems([created, ...items]);
    setForm({ title: '', body: '', audience: 'all' });
  }
  async function remove(id) {
    if (!confirm('Delete announcement?')) return;
    await api(`/announcements/${id}`, { auth: true, method: 'DELETE' });
    setItems(items.filter((i) => i._id !== id));
  }
  return (
    <div className="grid md:grid-cols-2 gap-6">
      <form onSubmit={post} className="card space-y-3">
        <h3 className="heading text-lg">New announcement</h3>
        <input className="input" placeholder="Title" required value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
        <select className="input" value={form.audience} onChange={(e) => setForm({ ...form, audience: e.target.value })}>
          <option value="all">Everyone</option>
          <option value="parents">Parents</option>
          <option value="teachers">Teachers</option>
        </select>
        <textarea className="input min-h-[100px]" placeholder="Body" required value={form.body} onChange={(e) => setForm({ ...form, body: e.target.value })} />
        <button className="btn-primary w-full">Post</button>
      </form>
      <div className="card">
        <h3 className="heading text-lg mb-3">All announcements</h3>
        {items.length === 0 ? (
          <p className="text-ink/60 text-sm">None yet.</p>
        ) : (
          <ul className="space-y-3">
            {items.map((n) => (
              <li key={n._id} className="border-l-4 border-orange-300 pl-3 flex justify-between gap-3">
                <div>
                  <div className="font-bold">{n.title}</div>
                  <div className="text-sm text-ink/70">{n.body}</div>
                </div>
                <button onClick={() => remove(n._id)} className="text-red-500 text-xs font-bold">Delete</button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
