import { useState } from 'react';
import SectionTitle from '../components/SectionTitle.jsx';
import { api } from '../api.js';

const steps = [
  { n: 1, title: 'Inquire', body: 'Submit the inquiry form or give us a call.' },
  { n: 2, title: 'Campus Visit', body: 'Tour our campus and meet our teachers.' },
  { n: 3, title: 'Application', body: 'Fill out the admission form with required documents.' },
  { n: 4, title: 'Welcome', body: 'Once approved, your child joins the HLL family!' },
];

const docs = [
  'Birth certificate (copy)',
  'Aadhaar card (child & parents)',
  '4 passport-size photos of the child',
  'Address proof',
  'Vaccination records',
];

export default function Admissions() {
  const [form, setForm] = useState({ name: '', phone: '', email: '', childAge: '', program: 'Nursery', message: '' });
  const [status, setStatus] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  function update(k, v) {
    setForm((f) => ({ ...f, [k]: v }));
  }

  async function submit(e) {
    e.preventDefault();
    setSubmitting(true);
    setStatus(null);
    try {
      await api('/inquiries', { method: 'POST', body: { ...form, source: 'admissions' } });
      setStatus({ ok: true, msg: 'Thanks! Our team will reach out within 24 hours.' });
      setForm({ name: '', phone: '', email: '', childAge: '', program: 'Nursery', message: '' });
    } catch (err) {
      setStatus({ ok: false, msg: err.message });
    } finally {
      setSubmitting(false);
    }
  }

  function downloadForm() {
    const content = `HAPPY LITTLE LEADERS — ADMISSION FORM (Placeholder)
=====================================================
Born to Win

Child's full name: ____________________________________
Date of birth:     ____________________________________
Program (Playgroup/Nursery/LKG/UKG): __________________
Branch (Chintalkunta / Vanasthalipuram): ______________

Father's name:     ____________________________________
Mother's name:     ____________________________________
Phone:             ____________________________________
Email:             ____________________________________
Address:           ____________________________________

Documents required:
- Birth certificate (copy)
- Aadhaar card (child & parents)
- 4 passport-size photos of the child
- Address proof
- Vaccination records

Signature of parent/guardian: _________________________
Date: __________________________________________________
`;
    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'HLL-admission-form.txt';
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <>
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-orange-200 via-pink-200 to-yellow-200" />
        <div className="section py-16">
          <span className="chip bg-white/80">Admissions Open · 2026</span>
          <h1 className="heading text-4xl sm:text-5xl mt-4">Join the HLL family</h1>
          <p className="mt-4 text-lg text-ink/80 max-w-2xl">
            We're enrolling now for Playgroup, Nursery, LKG and UKG across both campuses.
          </p>
        </div>
      </section>

      <section className="section py-12">
        <SectionTitle eyebrow="Easy as 1-2-3-4" title="Steps to apply" />
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {steps.map((s) => (
            <div key={s.n} className="card relative">
              <div className="absolute -top-3 -left-3 w-10 h-10 grid place-items-center rounded-full bg-orange-400 text-white font-extrabold shadow-pop">
                {s.n}
              </div>
              <h3 className="font-bold text-lg mt-2">{s.title}</h3>
              <p className="text-ink/70 mt-2">{s.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section py-12 grid md:grid-cols-2 gap-6">
        <div className="card">
          <h3 className="heading text-xl mb-3">📄 Documents required</h3>
          <ul className="space-y-2 text-ink/80">
            {docs.map((d) => (
              <li key={d} className="flex items-start gap-2">
                <span className="text-orange-500 mt-1">✓</span> {d}
              </li>
            ))}
          </ul>
          <button onClick={downloadForm} className="btn-secondary mt-6">⬇ Download Admission Form</button>
        </div>

        <div className="card bg-gradient-to-br from-mint to-sky2/60">
          <h3 className="heading text-xl mb-3">💬 Inquiry form</h3>
          <form onSubmit={submit} className="space-y-3">
            <div className="grid sm:grid-cols-2 gap-3">
              <div>
                <label className="label">Parent's name</label>
                <input className="input" required value={form.name} onChange={(e) => update('name', e.target.value)} />
              </div>
              <div>
                <label className="label">Phone</label>
                <input className="input" required value={form.phone} onChange={(e) => update('phone', e.target.value)} />
              </div>
            </div>
            <div className="grid sm:grid-cols-2 gap-3">
              <div>
                <label className="label">Email</label>
                <input type="email" className="input" value={form.email} onChange={(e) => update('email', e.target.value)} />
              </div>
              <div>
                <label className="label">Child's age</label>
                <input className="input" placeholder="e.g. 3.5 yrs" value={form.childAge} onChange={(e) => update('childAge', e.target.value)} />
              </div>
            </div>
            <div>
              <label className="label">Interested program</label>
              <select className="input" value={form.program} onChange={(e) => update('program', e.target.value)}>
                <option>Playgroup</option>
                <option>Nursery</option>
                <option>LKG</option>
                <option>UKG</option>
              </select>
            </div>
            <div>
              <label className="label">Message</label>
              <textarea className="input min-h-[90px]" value={form.message} onChange={(e) => update('message', e.target.value)} />
            </div>
            <button disabled={submitting} className="btn-primary w-full">{submitting ? 'Sending…' : 'Send inquiry'}</button>
            {status && (
              <p className={`text-sm ${status.ok ? 'text-emerald-700' : 'text-red-600'}`}>{status.msg}</p>
            )}
          </form>
        </div>
      </section>
    </>
  );
}
