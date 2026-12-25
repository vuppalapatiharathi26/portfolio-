import { useEffect } from 'react';
import Stack3D from './components/Stack3D';
import Tilt from './components/Tilt';
import BookingDemo from './components/BookingDemo';
import EmiDemo from './components/EmiDemo';
import Greeter from './components/Greeter';
import ContactForm from './components/ContactForm';
import Backdrop from './components/Backdrop';
import { certificates, education, experience, extraSkills, profile, projects } from './data/resume';

const nav = [
  ['skills', 'Skills'],
  ['work', 'Work'],
  ['experience', 'Experience'],
  ['credentials', 'Credentials'],
  ['contact', 'Contact'],
];

const jump = (id: string) =>
  document.getElementById(id)?.scrollIntoView({
    behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
  });

export default function App() {
  useEffect(() => {
    // Sections stay visible at rest; the animation only plays as they arrive.
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('in');
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.1 },
    );
    document.querySelectorAll('.reveal').forEach((el) => io.observe(el));
    const progress = () => {
      const max = document.documentElement.scrollHeight - innerHeight;
      document.documentElement.style.setProperty('--progress', String(max > 0 ? scrollY / max : 0));
    };
    addEventListener('scroll', progress, { passive: true });
    return () => {
      io.disconnect();
      removeEventListener('scroll', progress);
    };
  }, []);

  return (
    <>
      <Backdrop />
      <header className="top">
        <div className="wrap top-inner">
          <strong>{profile.name}</strong>
          <nav>
            {nav.map(([id, label]) => (
              <button key={id} onClick={() => jump(id)}>
                {label}
              </button>
            ))}
          </nav>
        </div>
        <div className="progress" />
      </header>

      <main className="wrap">
        <section className="hero">
          <div>
            <h1>{profile.headline}</h1>
            <p className="lede">{profile.intro}</p>
            <p className="where">
              {profile.name} · {profile.location}
            </p>
            <p className="direct">
              <a href={`mailto:${profile.email}`}>{profile.email}</a>
              <a href={`tel:${profile.phone.replace(/\s/g, '')}`}>{profile.phone}</a>
            </p>
            <div className="actions">
              <button className="btn" onClick={() => jump('work')}>
                See my work
              </button>
              <a className="btn ghost" href={profile.github} target="_blank" rel="noreferrer">
                GitHub
              </a>
              <a className="btn ghost" href={profile.linkedin} target="_blank" rel="noreferrer">
                LinkedIn
              </a>
            </div>
          </div>
          <Greeter />
        </section>

        <section id="skills" className="reveal">
          <h2>Skills</h2>
          <Stack3D />
        </section>

        <section className="reveal about">
          <h2>About</h2>
          <p>{profile.summary}</p>
          <dl>
            {extraSkills.map((g) => (
              <div key={g.group}>
                <dt>{g.group}</dt>
                <dd>{g.items.join(', ')}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section id="work" className="reveal">
          <h2>Selected work</h2>
          {projects.map((p, i) => (
            <Tilt key={p.title} className="project">
              <div>
                <h3>{p.title}</h3>
                <p className="meta">
                  {p.kind} · {p.date}
                </p>
                <ul className="points">
                  {p.points.map((x) => (
                    <li key={x}>{x}</li>
                  ))}
                </ul>
                <ul className="chips">
                  {p.stack.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ul>
              </div>
              {i === 0 ? <BookingDemo /> : <EmiDemo />}
            </Tilt>
          ))}
        </section>

        <section id="experience" className="reveal">
          <h2>Experience</h2>
          <div className="role">
            <h3>{experience.role}</h3>
            <p className="meta">
              {experience.company} · {experience.period}
            </p>
            <ul className="points">
              {experience.points.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
          </div>
        </section>

        <section id="credentials" className="reveal">
          <h2>Credentials</h2>
          <div className="grid">
            <Tilt>
              <h3>{education.degree}</h3>
              <p className="meta">{education.school}</p>
              <p className="meta">
                {education.period} · {education.score}
              </p>
            </Tilt>
            {certificates.map((c) => (
              <Tilt key={c.name}>
                <h3>{c.name}</h3>
                <p className="meta">
                  {c.by} · {c.date}
                </p>
              </Tilt>
            ))}
          </div>
        </section>

        <section id="contact" className="reveal">
          <h2>Contact</h2>
          <p>Open to full-time frontend and full stack roles.</p>
          <ContactForm />
        </section>
      </main>
    </>
  );
}
