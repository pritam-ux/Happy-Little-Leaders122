import { Link } from 'react-router-dom';
import { useState } from 'react';
import { api } from '../api.js';
import { BRANCHES, PHONES } from '../config.js';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState(null);

  async function subscribe(e) {
    e.preventDefault();
    setStatus(null);
    try {
      await api('/newsletter', { method: 'POST', body: { email } });
      setStatus('Subscribed!');
      setEmail('');
    } catch (err) {
      setStatus(err.message);
    }
  }

  return (
    <footer className="mt-16 bg-ink text-white">
      <div className="section py-12 grid md:grid-cols-4 gap-8">
        <div>
          <div className="flex items-center gap-2 mb-3">
            <span className="w-10 h-10 rounded-2xl bg-orange-400 grid place-items-center font-extrabold">HL</span>
            <div>
              <div className="font-display font-extrabold">Happy Little Leaders</div>
              <div className="text-xs text-orange-300 font-semibold">Born to Win</div>
            </div>
          </div>
          <p className="text-sm text-white/70">A premium preschool nurturing curious minds with play-based learning, qualified teachers, and a safe environment.</p>
        </div>

        <div>
          <h4 className="font-display font-bold mb-3">Explore</h4>
          <ul className="space-y-2 text-sm text-white/80">
            <li><Link to="/about" className="hover:text-orange-300">About</Link></li>
            <li><Link to="/programs" className="hover:text-orange-300">Programs</Link></li>
            <li><Link to="/admissions" className="hover:text-orange-300">Admissions</Link></li>
            <li><Link to="/gallery" className="hover:text-orange-300">Gallery</Link></li>
            <li><Link to="/contact" className="hover:text-orange-300">Contact</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-display font-bold mb-3">Branches</h4>
          <ul className="space-y-3 text-sm text-white/80">
            {BRANCHES.map((b) => (
              <li key={b.name}>
                <div className="font-semibold text-white">{b.name}</div>
                <div>{b.address}</div>
              </li>
            ))}
            <li className="pt-2 border-t border-white/10">
              {PHONES.map((p) => (
                <a key={p} href={`tel:${p}`} className="block hover:text-orange-300">📞 {p}</a>
              ))}
            </li>
          </ul>
        </div>

        <div>
          <h4 className="font-display font-bold mb-3">Newsletter</h4>
          <p className="text-sm text-white/70 mb-3">Updates on events, admissions and parenting tips.</p>
          <form onSubmit={subscribe} className="flex gap-2">
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@email.com"
              className="flex-1 rounded-full px-4 py-2 text-ink outline-none"
            />
            <button className="rounded-full px-4 py-2 bg-orange-400 hover:bg-orange-500 font-bold">Join</button>
          </form>
          {status && <p className="text-xs mt-2 text-orange-300">{status}</p>}
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="section py-4 text-xs text-white/50 flex flex-col md:flex-row gap-2 md:items-center md:justify-between">
          <span>© {new Date().getFullYear()} Happy Little Leaders. All rights reserved.</span>
          <span>Designed with love for little learners.</span>
        </div>
      </div>
    </footer>
  );
}
