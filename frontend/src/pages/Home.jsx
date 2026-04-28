import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import SectionTitle from '../components/SectionTitle.jsx';
import { BRANCHES, PHONES } from '../config.js';
import { api } from '../api.js';

const highlights = [
  { icon: '🛡️', title: 'Safe Environment', body: 'CCTV-monitored campuses, trained caregivers and a strict child-safety protocol.' },
  { icon: '🎨', title: 'Play-Based Learning', body: 'Hands-on activities, music and storytelling that turn curiosity into confidence.' },
  { icon: '👩‍🏫', title: 'Qualified Teachers', body: 'Compassionate, certified educators with years of early-childhood experience.' },
];

const testimonials = [
  { name: 'Sneha R.', text: 'My daughter looks forward to school every morning. The teachers are wonderful and the activities are so creative!' },
  { name: 'Arjun K.', text: 'A truly safe and loving environment. We love the regular updates from the parent dashboard.' },
  { name: 'Priya M.', text: 'Beautiful campus, fantastic curriculum. We can see real growth in our son\'s confidence.' },
];

export default function Home() {
  const [t, setT] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setT((v) => (v + 1) % testimonials.length), 4500);
    return () => clearInterval(id);
  }, []);

  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-gradient-to-br from-sky2/60 via-peach/50 to-sun/60" />
        <div className="absolute -top-10 -left-10 w-72 h-72 rounded-full bg-pink-200/60 blur-3xl -z-10" />
        <div className="absolute -bottom-20 -right-10 w-80 h-80 rounded-full bg-mint/70 blur-3xl -z-10" />

        <div className="section py-16 md:py-24 grid md:grid-cols-2 gap-10 items-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <span className="chip">Admissions Open · 2026</span>
            <h1 className="heading text-4xl sm:text-5xl md:text-6xl mt-4 leading-tight">
              Where little
              <span className="text-orange-500"> dreamers </span>
              become
              <span className="text-pink-500"> leaders</span>.
            </h1>
            <p className="mt-5 text-lg text-ink/70 max-w-xl">
              Happy Little Leaders is a joyful, premium preschool in Hyderabad with two campuses.
              Born to Win — every child, every day.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link to="/admissions" className="btn-primary">Enroll Now</Link>
              <Link to="/contact#book-visit" className="btn-secondary">Book a Visit</Link>
            </div>
            <div className="mt-8 flex items-center gap-6 text-sm text-ink/70">
              <div><b className="text-ink">10+</b> happy years</div>
              <div className="w-px h-5 bg-ink/10" />
              <div><b className="text-ink">2</b> campuses</div>
              <div className="w-px h-5 bg-ink/10" />
              <div><b className="text-ink">500+</b> alumni</div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="relative"
          >
            <div className="aspect-[4/5] sm:aspect-[5/4] rounded-[2.5rem] bg-white shadow-soft p-3 rotate-2">
              <div className="w-full h-full rounded-[2rem] bg-gradient-to-br from-orange-200 via-pink-200 to-yellow-200 grid place-items-center">
                <div className="text-9xl animate-wiggle select-none">🧒</div>
              </div>
            </div>
            <div className="absolute -left-6 -bottom-6 bg-white rounded-2xl shadow-soft px-4 py-3 flex items-center gap-3 animate-float">
              <span className="text-2xl">🎈</span>
              <div className="text-sm">
                <div className="font-bold">Born to Win</div>
                <div className="text-ink/60">Tagline</div>
              </div>
            </div>
            <div className="absolute -right-3 top-6 bg-white rounded-2xl shadow-soft px-4 py-3 flex items-center gap-3">
              <span className="text-2xl">⭐</span>
              <div className="text-sm">
                <div className="font-bold">4.9/5</div>
                <div className="text-ink/60">Parent rating</div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* HIGHLIGHTS */}
      <section className="section py-16">
        <SectionTitle eyebrow="Why parents choose us" title="A joyful start, built on trust" subtitle="Every detail is designed for little learners — from safety to storytelling." />
        <div className="grid md:grid-cols-3 gap-6">
          {highlights.map((h, i) => (
            <motion.div
              key={h.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="card hover:-translate-y-1 transition"
            >
              <div className="w-14 h-14 rounded-2xl grid place-items-center text-3xl bg-gradient-to-br from-sky2 to-mint mb-4">
                {h.icon}
              </div>
              <h3 className="heading text-xl mb-1">{h.title}</h3>
              <p className="text-ink/70">{h.body}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* SAFETY & HYGIENE */}
      <SafetySection />

      {/* TESTIMONIALS */}
      <section className="section py-16">
        <SectionTitle eyebrow="From our parents" title="Stories that make us smile" center />
        <div className="card max-w-3xl mx-auto text-center">
          <div className="text-5xl mb-2">💛</div>
          <p className="text-lg text-ink/80 italic min-h-[5rem] transition">{testimonials[t].text}</p>
          <div className="font-bold mt-4">— {testimonials[t].name}</div>
          <div className="flex justify-center gap-2 mt-4">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setT(i)}
                aria-label={`Show testimonial ${i + 1}`}
                className={`w-2.5 h-2.5 rounded-full transition ${i === t ? 'bg-orange-400 w-6' : 'bg-ink/20'}`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* QUICK CONTACT */}
      <section className="section py-12">
        <div className="card grid md:grid-cols-3 gap-6 items-center bg-gradient-to-br from-mint to-sky2/70">
          <div className="md:col-span-2">
            <h3 className="heading text-2xl">Got questions? We'd love to chat.</h3>
            <p className="text-ink/70 mt-2">Call us, WhatsApp, or schedule a campus visit at either branch.</p>
          </div>
          <div className="flex flex-col gap-2">
            {PHONES.map((p) => (
              <a key={p} href={`tel:${p}`} className="btn-secondary justify-start"><span>📞</span> {p}</a>
            ))}
            <Link to="/contact#book-visit" className="btn-primary">Book a Visit</Link>
          </div>
        </div>
      </section>

      {/* BRANCH PREVIEWS */}
      <section className="section py-16">
        <SectionTitle eyebrow="Two campuses" title="Visit us in Hyderabad" />
        <div className="grid md:grid-cols-2 gap-6">
          {BRANCHES.map((b) => (
            <div key={b.name} className="card overflow-hidden p-0">
              <iframe
                title={b.name}
                src={b.mapsEmbed}
                className="w-full h-56 border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
              <div className="p-6">
                <h3 className="heading text-xl">{b.name}</h3>
                <p className="text-ink/70 mt-2">{b.address}</p>
                <div className="flex gap-2 mt-4">
                  <a href={b.directions} target="_blank" rel="noreferrer" className="btn-primary !py-2 !px-4 text-sm">Get Directions</a>
                  <Link to="/contact" className="btn-secondary !py-2 !px-4 text-sm">Contact</Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

function SafetySection() {
  const items = [
    { icon: '🧼', title: 'Daily Sanitization', body: 'Classrooms, toys and surfaces sanitized multiple times a day.' },
    { icon: '📹', title: 'CCTV Monitored', body: 'Round-the-clock cameras across both campuses.' },
    { icon: '🚸', title: 'Trained Caregivers', body: 'Staff trained in first aid, child psychology and safety.' },
    { icon: '🍎', title: 'Healthy Snacks', body: 'Wholesome, kid-approved snack options.' },
  ];
  return (
    <section className="section py-16">
      <SectionTitle eyebrow="Safety & Hygiene" title="A campus your child will love and you can trust" />
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {items.map((i) => (
          <div key={i.title} className="card text-center">
            <div className="text-4xl mb-3">{i.icon}</div>
            <div className="font-bold">{i.title}</div>
            <div className="text-sm text-ink/70 mt-2">{i.body}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
