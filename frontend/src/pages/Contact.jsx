import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import SectionTitle from '../components/SectionTitle.jsx';
import { BRANCHES, PHONES } from '../config.js';
import { api } from '../api.js';

export default function Contact() {
  const location = useLocation();

  useEffect(() => {
    if (location.hash === '#book-visit') {
      document.getElementById('book-visit')?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [location.hash]);

  return (
    <>
      <section className="section py-12">
        <span className="chip">Get in touch</span>
        <h1 className="heading text-4xl sm:text-5xl mt-4">We'd love to hear from you</h1>
        <p className="mt-4 text-ink/70 max-w-2xl">
          Call, WhatsApp or stop by either of our campuses. Our team is happy to answer all your questions.
        </p>
      </section>

      <section className="section pb-12 grid md:grid-cols-3 gap-4">
        <div className="card">
          <div className="text-3xl mb-2">📞</div>
          <h3 className="font-bold mb-1">Phone</h3>
          {PHONES.map((p) => (
            <a key={p} href={`tel:${p}`} className="block text-ink/80 hover:text-orange-500">{p}</a>
          ))}
        </div>
        <div className="card">
          <div className="text-3xl mb-2">💬</div>
          <h3 className="font-bold mb-1">WhatsApp</h3>
          <a
            href={`https://wa.me/91${PHONES[0]}`}
            target="_blank"
            rel="noreferrer"
            className="text-ink/80 hover:text-orange-500"
          >
            Chat with us
          </a>
        </div>
        <div className="card">
          <div className="text-3xl mb-2">⏰</div>
          <h3 className="font-bold mb-1">Hours</h3>
          <div className="text-ink/80">Mon – Sat · 9:00 AM – 5:00 PM</div>
        </div>
      </section>

      <section className="section pb-16">
        <SectionTitle eyebrow="Two campuses" title="Find us in Hyderabad" />
        <div className="grid md:grid-cols-2 gap-6">
          {BRANCHES.map((b) => (
            <div key={b.name} className="card overflow-hidden p-0">
              <iframe
                title={b.name}
                src={b.mapsEmbed}
                className="w-full h-72 border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
              <div className="p-6">
                <h3 className="heading text-xl">{b.name}</h3>
                <p className="text-ink/70 mt-2">{b.address}</p>
                <div className="flex gap-2 mt-4 flex-wrap">
                  <a href={b.directions} target="_blank" rel="noreferrer" className="btn-primary !py-2 !px-4 text-sm">Get Directions</a>
                  <a href={`tel:${PHONES[0]}`} className="btn-secondary !py-2 !px-4 text-sm">📞 Call</a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="section pb-16 grid md:grid-cols-2 gap-6">
        <ContactForm />
        <BookVisitForm />
      </section>
    </>
  );
}

function ContactForm() {
  const [form, setForm] = useState({ name: '', phone: '', message: '' });
  const [status, setStatus] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  async function submit(e) {
    e.preventDefault();
    setSubmitting(true);
    setStatus(null);
    try {
      await api('/inquiries', { method: 'POST', body: { ...form, source: 'contact' } });
      setStatus({ ok: true, msg: 'Thanks! We\'ll be in touch soon.' });
      setForm({ name: '', phone: '', message: '' });
    } catch (err) {
      setStatus({ ok: false, msg: err.message });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="card">
      <h3 className="heading text-xl">Send us a message</h3>
      <form onSubmit={submit} className="mt-4 space-y-3">
        <div>
          <label className="label">Name</label>
          <input className="input" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
        </div>
        <div>
          <label className="label">Phone</label>
          <input className="input" required value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
        </div>
        <div>
          <label className="label">Message</label>
          <textarea className="input min-h-[110px]" required value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} />
        </div>
        <button disabled={submitting} className="btn-primary w-full">{submitting ? 'Sending…' : 'Send'}</button>
        {status && <p className={`text-sm ${status.ok ? 'text-emerald-700' : 'text-red-600'}`}>{status.msg}</p>}
      </form>
    </div>
  );
}

function BookVisitForm() {
  const [form, setForm] = useState({ name: '', phone: '', preferredDate: '', branch: 'Chintalkunta', notes: '' });
  const [status, setStatus] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  async function submit(e) {
    e.preventDefault();
    setSubmitting(true);
    setStatus(null);
    try {
      await api('/visits', { method: 'POST', body: form });
      setStatus({ ok: true, msg: 'Visit requested! We\'ll confirm shortly.' });
      setForm({ name: '', phone: '', preferredDate: '', branch: 'Chintalkunta', notes: '' });
    } catch (err) {
      setStatus({ ok: false, msg: err.message });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div id="book-visit" className="card bg-gradient-to-br from-peach to-sun/70">
      <h3 className="heading text-xl">📅 Book a Visit</h3>
      <p className="text-ink/70 mt-1">Tour our campus, meet our teachers, see the magic.</p>
      <form onSubmit={submit} className="mt-4 space-y-3">
        <div className="grid sm:grid-cols-2 gap-3">
          <div>
            <label className="label">Name</label>
            <input className="input" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          </div>
          <div>
            <label className="label">Phone</label>
            <input className="input" required value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
          </div>
        </div>
        <div className="grid sm:grid-cols-2 gap-3">
          <div>
            <label className="label">Preferred date</label>
            <input type="date" className="input" required value={form.preferredDate} onChange={(e) => setForm({ ...form, preferredDate: e.target.value })} />
          </div>
          <div>
            <label className="label">Branch</label>
            <select className="input" value={form.branch} onChange={(e) => setForm({ ...form, branch: e.target.value })}>
              <option value="Chintalkunta">Chintalkunta</option>
              <option value="Vanasthalipuram">Vanasthalipuram</option>
            </select>
          </div>
        </div>
        <div>
          <label className="label">Notes (optional)</label>
          <textarea className="input min-h-[70px]" value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} />
        </div>
        <button disabled={submitting} className="btn-primary w-full">{submitting ? 'Booking…' : 'Book my visit'}</button>
        {status && <p className={`text-sm ${status.ok ? 'text-emerald-700' : 'text-red-600'}`}>{status.msg}</p>}
      </form>
    </div>
  );
}
