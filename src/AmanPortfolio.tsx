import { useCallback, useEffect, useRef, useState } from 'react';
import OpeningSequence from './components/OpeningSequence';
import { useReducedMotionPref } from './hooks/useMedia';
import { motion } from 'framer-motion';
import { SeriesMark } from './components/Poster';
import './aman.css';

const resume = '/Aman_Verma_resume.pdf';
const email = 'itzzamanverma@gmail.com';
const projects = [
  { title: 'Study Space', kind: 'Student productivity planner', url: 'https://public-alpha-mauve-80.vercel.app/', description: 'Keep tasks, notes, a calendar and a focus timer in one place. Work stays in browser storage, with Firebase sign-in and cloud sync for access across sessions.' },
  { title: 'Resume ATS', kind: 'AI résumé checker', url: 'https://resume-ats-azure.vercel.app/', description: 'Compare a résumé with a target job description. Review skill matches, see the keywords behind the feedback and revisit saved analyses.' },
];
const skills = [
  ['Programming', 'Python, C, C++, JavaScript'],
  ['Web development', 'HTML, CSS, JavaScript'],
  ['Databases · foundational', 'SQL, PostgreSQL, DBMS'],
  ['Tools & platforms · familiar', 'Git, GitHub, Visual Studio Code, Vercel, Netlify'],
  ['CS fundamentals', 'Data structures and algorithms, computer organization and architecture, cybersecurity fundamentals'],
];
const credentials = [
  { name: 'Cyber Job Simulation', issuer: 'Deloitte · Forage', when: 'June 2026' },
  { name: 'Data Structures with C', issuer: 'RCPL', when: 'December 2025' },
  { name: 'Software Engineering Job Simulation', issuer: 'Electronic Arts · Forage', when: 'November 2024', url: 'https://forage-uploads-prod.s3.amazonaws.com/completion-certificates/j43dGscQHtJJ57N54/a77WE3de8qrxWferQ_j43dGscQHtJJ57N54_oA2tPMd2mYXYTDytk_1731736407090_completion_certificate.pdf' },
  { name: 'Build & Deploy AI Applications with Docker & Kubernetes', issuer: 'GUVI', when: 'Verified credential', url: 'https://www.guvi.in/share-certificate/o49121z8qF6t761975' },
];

export default function App() {
  const reduced = useReducedMotionPref();
  const [introOpen, setIntroOpen] = useState(() => !location.hash && !window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const dialog = useRef<HTMLDialogElement>(null);
  const closeIntro = useCallback(() => setIntroOpen(false), []);

  useEffect(() => {
    const element = dialog.current;
    if (!introOpen || !element) return;
    element.showModal();
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      element.close();
      document.body.style.overflow = previous;
    };
  }, [introOpen]);
  return (
    <div className="aman-site" id="top">
      {introOpen && <dialog ref={dialog} className="aman-intro-dialog" aria-label="Opening titles" onCancel={closeIntro}>
        <OpeningSequence onDone={closeIntro} />
      </dialog>}
      <header className="aman-nav"><a href="#top" aria-label="Aman Verma, home"><SeriesMark /></a>
        <nav aria-label="Portfolio"><button className="aman-replay" onClick={() => setIntroOpen(true)}>↻ Replay intro</button><a href="#work">Projects</a><a href="#background">Background</a><a href="#contact">Contact</a></nav>
      </header>
      <main>
        <section className="aman-hero" aria-labelledby="aman-name">
          <div className="aman-monogram" aria-hidden="true">AV</div>
          <motion.div className="aman-intro" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.55 }}>
            <p className="aman-kicker">A Verma Original</p>
            <h1 id="aman-name">Aman <em>Verma</em></h1>
            <p className="aman-role">Computer science student &amp; aspiring software developer</p>
            <p className="aman-summary">I’m a third-year B.Tech student in Greater Noida. I build web tools for studying and job hunting, and I’m looking for a software development internship.</p>
            <div className="aman-actions"><a className="aman-primary" href="#work">▶ Explore my projects</a><a className="aman-secondary" href={resume} target="_blank" rel="noreferrer">View résumé ↗</a></div>
          </motion.div>
        </section>
        <section id="work" className="aman-section">
          <p className="aman-kicker">Originals</p><h2>Selected projects</h2>
          <div className="aman-posters">{projects.map((p, i) => (
            <motion.article initial={reduced ? false : { opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: reduced ? 0 : 0.6, delay: reduced ? 0 : i * 0.1 }} className={'aman-project project-' + i} key={p.title}>
              <div className="aman-art" aria-hidden="true">{i === 0 ? <div className="aman-planner"><span>Focus timer</span><b>25:00</b><i /></div> : <div className="aman-document"><b>Résumé</b><i /><i /><i /><span>Skill matches</span></div>}</div>
              <div className="aman-card-copy"><p className="aman-kind">{p.kind}</p><h3>{p.title}</h3><p>{p.description}</p><a href={p.url} target="_blank" rel="noreferrer">Open {p.title} ↗</a></div>
            </motion.article>
          ))}</div>
        </section>
        <section className="aman-section" id="background"><p className="aman-kicker">Background</p><h2>Education &amp; skills</h2>
          <div className="aman-columns"><div><h3>B.Tech in Computer Science and Engineering</h3><p>Dr. A.P.J. Abdul Kalam Technical University (AKTU), Uttar Pradesh</p><p>Third year · Expected graduation 2028</p><div className="aman-school"><p>Class 12 · Senior Secondary, 2024</p><p>Class 10 · Secondary, 2022</p></div></div>
          <dl className="aman-skills">{skills.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl></div>
        </section>
        <section className="aman-section"><h2>Certifications &amp; workshops</h2><ul className="aman-credits">{credentials.map(c => <li key={c.name}><div>{c.url ? <a href={c.url} target="_blank" rel="noreferrer">{c.name} ↗</a> : <strong>{c.name}</strong>}<p>{c.issuer}</p></div><span>{c.when}</span></li>)}</ul></section>
        <section id="contact" className="aman-section aman-contact"><p className="aman-kicker">Contact</p><h2>Get in touch</h2><p>Interested in a software development internship or a conversation about my projects.</p><a className="aman-email" href={'mailto:' + email}>{email}</a><div className="aman-links"><a href="https://github.com/amanverma54afk">GitHub ↗</a><a href="https://www.linkedin.com/in/amanverma04">LinkedIn ↗</a><a href="tel:+917827508135">+91 7827508135</a><a href={resume} download>Download résumé ↓</a></div></section>
      </main>
      <footer className="aman-footer"><span>Aman Verma · Greater Noida, Uttar Pradesh</span><a href="#top">Back to top ↑</a></footer>
    </div>
  );
}
