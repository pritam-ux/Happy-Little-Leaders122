import SectionTitle from '../components/SectionTitle.jsx';
import { Link } from 'react-router-dom';

const programs = [
  {
    name: 'Playgroup',
    age: '1.5 – 2.5 yrs',
    color: 'from-pink-200 to-peach',
    icon: '🧸',
    bullets: ['Sensory play', 'Songs & rhymes', 'Free play', 'Toilet training support'],
  },
  {
    name: 'Nursery',
    age: '2.5 – 3.5 yrs',
    color: 'from-sky2 to-mint',
    icon: '🎨',
    bullets: ['Pre-writing skills', 'Number sense 1–10', 'Storytelling', 'Outdoor play'],
  },
  {
    name: 'LKG',
    age: '3.5 – 4.5 yrs',
    color: 'from-sun to-peach',
    icon: '📚',
    bullets: ['Reading readiness', 'Writing patterns', 'Numbers 1–50', 'Group activities'],
  },
  {
    name: 'UKG',
    age: '4.5 – 5.5 yrs',
    color: 'from-lilac to-sky2',
    icon: '🚀',
    bullets: ['Phonics & reading', 'Cursive writing', 'Math foundations', 'Public speaking'],
  },
];

const activities = [
  { icon: '🎨', title: 'Art', body: 'Crayon, paint and clay sessions to build motor skills and creativity.' },
  { icon: '📖', title: 'Storytelling', body: 'Daily story circles in English and Hindi for vocabulary and imagination.' },
  { icon: '🎵', title: 'Music', body: 'Rhythm games, instruments and singalongs.' },
  { icon: '🏃', title: 'Outdoor Play', body: 'Safe outdoor time, obstacle play and games for gross motor development.' },
];

export default function Programs() {
  return (
    <>
      <section className="section py-16">
        <span className="chip">Curriculum</span>
        <h1 className="heading text-4xl sm:text-5xl mt-4">Programs designed for joyful growth</h1>
        <p className="mt-5 text-lg text-ink/70 max-w-3xl">
          Each program is age-appropriate, theme-based and balances structured learning with plenty of play.
        </p>
      </section>

      <section className="section py-8 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {programs.map((p) => (
          <div key={p.name} className={`card relative overflow-hidden bg-gradient-to-br ${p.color}`}>
            <div className="text-5xl mb-3">{p.icon}</div>
            <h3 className="heading text-2xl">{p.name}</h3>
            <div className="text-sm font-semibold text-ink/70">{p.age}</div>
            <ul className="mt-4 space-y-1.5 text-sm">
              {p.bullets.map((b) => (
                <li key={b} className="flex items-start gap-2">
                  <span className="text-orange-500">●</span> {b}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </section>

      <section className="section py-16">
        <SectionTitle eyebrow="A day at HLL" title="Activities that spark wonder" />
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {activities.map((a) => (
            <div key={a.title} className="card text-center hover:-translate-y-1 transition">
              <div className="text-5xl mb-3">{a.icon}</div>
              <div className="font-bold">{a.title}</div>
              <p className="text-sm text-ink/70 mt-2">{a.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section py-12">
        <div className="card bg-gradient-to-br from-orange-200 to-pink-200 text-center">
          <h3 className="heading text-2xl">Ready to begin the journey?</h3>
          <p className="text-ink/70 mt-2">Admissions are open for the new academic year.</p>
          <div className="mt-5 flex justify-center gap-3 flex-wrap">
            <Link to="/admissions" className="btn-primary">Enroll Now</Link>
            <Link to="/contact#book-visit" className="btn-secondary">Book a Visit</Link>
          </div>
        </div>
      </section>
    </>
  );
}
