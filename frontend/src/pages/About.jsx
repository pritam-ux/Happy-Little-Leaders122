import SectionTitle from '../components/SectionTitle.jsx';

const reasons = [
  { icon: '🎯', title: 'Tailored Curriculum', body: 'Age-appropriate programs designed by early-childhood experts.' },
  { icon: '🤗', title: 'Loving Environment', body: 'Small class sizes mean every child gets real attention.' },
  { icon: '🌱', title: 'Holistic Growth', body: 'Cognitive, emotional, social and physical development together.' },
  { icon: '🎶', title: 'Music & Movement', body: 'Daily music, dance and storytelling to spark imagination.' },
  { icon: '🧠', title: 'Mindful Discipline', body: 'Positive guidance — not punishment — shapes confident kids.' },
  { icon: '👨‍👩‍👧', title: 'Family Partnership', body: 'Parents are partners — frequent updates and open communication.' },
];

export default function About() {
  return (
    <>
      <section className="section py-16">
        <span className="chip">About Happy Little Leaders</span>
        <h1 className="heading text-4xl sm:text-5xl mt-4">Born to Win — every child, every day</h1>
        <p className="mt-5 text-lg text-ink/70 max-w-3xl">
          Happy Little Leaders is a premium preschool with two campuses in Hyderabad, dedicated to nurturing
          curious, confident and kind little humans through joyful, play-based learning.
        </p>
      </section>

      <section className="section pb-12 grid md:grid-cols-2 gap-6">
        <div className="card bg-gradient-to-br from-sky2/60 to-mint/60">
          <div className="text-4xl mb-3">🌟</div>
          <h2 className="heading text-2xl">Our Vision</h2>
          <p className="mt-3 text-ink/80">
            To raise a generation of kind, curious and confident children — leaders who believe they are
            <em> Born to Win</em>, and who treat the world with empathy and wonder.
          </p>
        </div>
        <div className="card bg-gradient-to-br from-peach/70 to-sun/70">
          <div className="text-4xl mb-3">🚀</div>
          <h2 className="heading text-2xl">Our Mission</h2>
          <p className="mt-3 text-ink/80">
            To create a safe, joyful and stimulating environment where every child can play, learn and grow at their own pace —
            supported by qualified teachers and a thoughtful, modern curriculum.
          </p>
        </div>
      </section>

      <section className="section py-12">
        <SectionTitle eyebrow="Teaching philosophy" title="Play first. Learning follows." subtitle="We believe young children learn best when they're free to play, ask questions and explore. Our daily routines weave structured learning into unstructured fun." />
        <div className="grid md:grid-cols-3 gap-6">
          <div className="card">
            <div className="font-bold text-lg mb-1">🧩 Play-Based</div>
            <p className="text-ink/70">Sensory play, role play and exploration build problem-solving skills.</p>
          </div>
          <div className="card">
            <div className="font-bold text-lg mb-1">🎨 Creative</div>
            <p className="text-ink/70">Art, music and storytelling make every day memorable and meaningful.</p>
          </div>
          <div className="card">
            <div className="font-bold text-lg mb-1">💛 Inclusive</div>
            <p className="text-ink/70">Every child is celebrated for who they are. No labels, just love.</p>
          </div>
        </div>
      </section>

      <section className="section py-12">
        <SectionTitle eyebrow="Why choose us" title="Reasons families love HLL" />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {reasons.map((r) => (
            <div key={r.title} className="card hover:-translate-y-1 transition">
              <div className="text-3xl mb-2">{r.icon}</div>
              <div className="font-bold">{r.title}</div>
              <p className="text-sm text-ink/70 mt-2">{r.body}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
