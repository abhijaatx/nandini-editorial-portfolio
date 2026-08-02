import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { createRoot } from 'react-dom/client';
import { Command } from 'cmdk';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import './styles.css';

type ProjectKind = 'lulc' | 'hackon' | 'parksense' | 'wanderlust' | 'ratelimiter';

type Project = {
  number: string;
  title: string;
  subtitle: string;
  copy: string;
  accent: string;
  kind: ProjectKind;
  tags: string;
  links: { label: string; href: string }[];
};

const projects: Project[] = [
  {
    number: '01',
    title: 'SAM 2 / LULC',
    subtitle: 'REMOTE SENSING RESEARCH',
    copy: 'A prompt-free land-cover segmentation system that fuses two SAM 2 branches with LoRA adaptation, multi-scale features, and four-view test-time augmentation.',
    accent: '#d8e455',
    kind: 'lulc',
    tags: 'PYTORCH · SAM 2 · LoRA · COMPUTER VISION',
    links: [{ label: 'GITHUB', href: 'https://github.com/Nandini-Prasadd/LULCusingSAM2' }],
  },
  {
    number: '02',
    title: 'HackOn',
    subtitle: 'AGENTIC COMMERCE',
    copy: 'An AI shopping agent that turns natural-language intent into product plans, comparisons, cart updates, and checkout guidance with explicit user approval.',
    accent: '#ff9b3e',
    kind: 'hackon',
    tags: 'NEXT.JS · RAG · AWS · DOCKER',
    links: [
      { label: 'LIVE SITE', href: 'https://d2cu18ufbg8yhd.cloudfront.net' },
      { label: 'GITHUB', href: 'https://github.com/abhijaatx/HackOn' },
    ],
  },
  {
    number: '03',
    title: 'ParkSense',
    subtitle: 'PREDICTIVE CIVIC SYSTEMS',
    copy: 'ParkFormer predicts parking-violation hotspots in Bengaluru, while ASTraM turns those forecasts into a command center for better enforcement decisions.',
    accent: '#5e78de',
    kind: 'parksense',
    tags: 'PYTORCH · FASTAPI · GNN · LEAFLET',
    links: [
      { label: 'CONTROL CENTER', href: 'https://d318bfu098x329.cloudfront.net/control' },
      { label: 'GITHUB', href: 'https://github.com/abhijaatx/FlipkartGridLock' },
    ],
  },
  {
    number: '04',
    title: 'Wanderlust',
    subtitle: 'FULL-STACK MARKETPLACE',
    copy: 'An Airbnb-inspired listing platform with authentication, MongoDB-backed data, property discovery, and the core flows needed to publish and book a stay.',
    accent: '#ef785e',
    kind: 'wanderlust',
    tags: 'NODE · EXPRESS · MONGODB · EJS',
    links: [
      { label: 'LIVE SITE', href: 'https://wanderlust-2jgw.onrender.com' },
      { label: 'GITHUB', href: 'https://github.com/Nandini-Prasadd/Airbnb-' },
    ],
  },
  {
    number: '05',
    title: 'RateLimiter',
    subtitle: 'BACKEND INFRASTRUCTURE',
    copy: 'A high-throughput distributed rate limiter using C++, Redis, Lua, connection pooling, and a thread pool, measured at roughly 10k requests per second locally.',
    accent: '#d5a3ff',
    kind: 'ratelimiter',
    tags: 'C++ · REDIS · LUA · CONCURRENCY',
    links: [{ label: 'GITHUB', href: 'https://github.com/Nandini-Prasadd/RateLimiter' }],
  },
];

const navItems = [
  ['intro', 'START'],
  ['about', 'PROFILE'],
  ['journey', 'JOURNEY'],
  ['work', 'WORK'],
  ['contact', 'CONTACT'],
];

function ParticleField() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let frame = 0;
    let mouse = { x: 0.5, y: 0.5 };
    const dots = Array.from({ length: 520 }, (_, index) => ({
      x: ((index * 71) % 997) / 997,
      y: ((index * 131) % 991) / 991,
      size: 0.45 + (index % 6) * 0.13,
      phase: index * 0.61,
    }));

    const draw = (time: number) => {
      const { width, height } = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      if (canvas.width !== width * dpr || canvas.height !== height * dpr) {
        canvas.width = width * dpr;
        canvas.height = height * dpr;
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      dots.forEach((dot) => {
        const dx = dot.x - mouse.x;
        const dy = dot.y - mouse.y;
        const pull = Math.max(0, 0.14 - Math.hypot(dx, dy)) * 4;
        const x = dot.x * width + Math.sin(time * 0.00025 + dot.phase) * 4 - dx * pull * 18;
        const y = dot.y * height + Math.cos(time * 0.0002 + dot.phase) * 4 - dy * pull * 18;
        ctx.fillStyle = `rgba(22, 22, 20, ${0.16 + dot.size * 0.17})`;
        ctx.beginPath();
        ctx.arc(x, y, dot.size, 0, Math.PI * 2);
        ctx.fill();
      });
      frame = requestAnimationFrame(draw);
    };

    const move = (event: PointerEvent) => {
      const box = canvas.getBoundingClientRect();
      mouse = { x: (event.clientX - box.left) / box.width, y: (event.clientY - box.top) / box.height };
    };

    window.addEventListener('pointermove', move, { passive: true });
    frame = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('pointermove', move);
    };
  }, []);

  return <canvas className="particle-field" ref={ref} aria-hidden="true" />;
}

function App() {
  const [dark, setDark] = useState(false);
  const [commandOpen, setCommandOpen] = useState(false);
  const reduced = useReducedMotion();

  useEffect(() => {
    const key = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setCommandOpen((value) => !value);
      }
    };
    window.addEventListener('keydown', key);
    return () => window.removeEventListener('keydown', key);
  }, []);

  const go = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
    setCommandOpen(false);
  };

  return (
    <div className={dark ? 'site dark' : 'site'}>
      <ParticleField />
      <header className="masthead">
        <a href="#intro" className="wordmark">NANDINI / PRASAD</a>
        <div className="place"><span>NIT PATNA</span><i /><span>INDIA</span></div>
        <div className="header-actions">
          <button onClick={() => setCommandOpen(true)} aria-label="Open navigation">CMD K</button>
          <button onClick={() => setDark((value) => !value)} aria-label="Toggle color mode">{dark ? 'LIGHT' : 'DARK'}</button>
          <button onClick={() => go('work')} aria-label="Jump to work">WORK</button>
        </div>
      </header>

      <aside className="rail" aria-label="Section navigation">
        {navItems.map(([id, label]) => <button key={id} onClick={() => go(id)}>{label}</button>)}
      </aside>

      <main>
        <section id="intro" className="scene intro">
          <div className="hero-kicker">CSE + CYBER SECURITY / APPLIED ML / SYSTEMS</div>
          <motion.h1
            initial={{ opacity: 0, letterSpacing: '0.8em' }}
            animate={{ opacity: 1, letterSpacing: '-0.1em' }}
            transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
          >NANDINI</motion.h1>
          <div className="intro-meta">
            <p>RESEARCH INTERN<br />VLED LAB, IIT ROPAR</p>
            <p>BUILDING MODELS, PRODUCTS,<br />AND SYSTEMS THAT STAY USEFUL.</p>
          </div>
          <span className="scroll-label">SCROLL TO ENTER</span>
          <span className="hero-mark" aria-hidden="true"><span /><span /><span /></span>
        </section>

        <section id="about" className="scene manifesto">
          <div className="manifesto-copy">
            <h2>Intelligence is only useful when <em>context survives.</em></h2>
            <p className="manifesto-note">I am an integrated B.Tech + M.Tech CSE student at NIT Patna, working across applied machine learning, product engineering, and infrastructure.</p>
            <div className="profile-facts" aria-label="Profile facts">
              <div><strong>9.43</strong><span>GPA / 10</span></div>
              <div><strong>0.7%</strong><span>LEETCODE RANK</span></div>
              <div><strong>500+</strong><span>PROBLEMS SOLVED</span></div>
            </div>
          </div>
          <div className="research-board" aria-label="Abstract land-cover segmentation visual">
            <div className="board-topline"><span>FIELD NOTE / 01</span><span>OPEN EARTHMAP</span></div>
            <div className="terrain-grid">
              {Array.from({ length: 36 }, (_, index) => <span key={index} className={`terrain-cell tone-${(index * 7) % 6}`} />)}
              <div className="terrain-scan"><span>SAM 2</span><span>ENSEMBLE</span></div>
            </div>
            <div className="board-bottomline"><span>9 CLASSES / 4-VIEW TTA</span><strong>68.69 mIoU</strong></div>
          </div>
        </section>

        <section id="journey" className="journey-section">
          <div className="journey-heading"><h2>Research<br /><em>in motion.</em></h2><p>From transformer pipelines to campus communities, the through-line is building things that make complexity legible.</p></div>
          <div className="journey-list">
            <article className="journey-item"><div><span>DEC 2025 — JAN 2026</span><h3>VLED Lab / IIT Ropar</h3></div><p>Research Intern<br /><em>NLP Systems and Data Pipeline Development</em></p></article>
            <article className="journey-item"><div><span>AUG 2023 — MAY 2028</span><h3>NIT Patna</h3></div><p>Integrated B.Tech + M.Tech in CSE<br /><em>Specialisation in Cyber Security / GPA 9.43</em></p></article>
            <article className="journey-item"><div><span>LEADERSHIP / PRESENT</span><h3>People around the work</h3></div><p>Secretary, IEEE<br />Design Lead, Hackslash<br />Design Co-Lead, GDG on Campus</p></article>
          </div>
        </section>

        <section id="work" className="work-section">
          <div className="work-intro"><h2>Selected<br /><em>systems.</em></h2><p>Five complete builds across research, agentic products, civic technology, marketplaces, and backend infrastructure.</p><span className="work-count">05 PROJECTS / 2024—2026</span></div>
          {projects.map((project) => <ProjectScene project={project} key={project.number} />)}
        </section>

        <section id="contact" className="scene contact">
          <div className="contact-copy"><h2>Let’s make<br /><em>something useful.</em></h2><p>Open to conversations about applied ML, systems, and thoughtful product engineering.</p><a className="email-link" href="mailto:nandini070418@gmail.com">nandini070418@gmail.com</a></div>
          <div className="contact-footer"><div><span>+91 9711993617</span><span>NIT PATNA / INDIA</span></div><div className="contact-links"><a href="https://github.com/Nandini-Prasadd" target="_blank" rel="noreferrer">GITHUB</a><a href="https://linkedin.com/in/nandini" target="_blank" rel="noreferrer">LINKEDIN</a></div></div>
        </section>
      </main>

      <AnimatePresence>
        {commandOpen && <motion.div className="command-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setCommandOpen(false)}>
          <Command className="command" onClick={(event) => event.stopPropagation()}>
            <Command.Input autoFocus placeholder="Jump to a section..." />
            <Command.List><Command.Empty>No matching section.</Command.Empty>{navItems.map(([id, label]) => <Command.Item key={id} onSelect={() => go(id)}>{label}</Command.Item>)}</Command.List>
          </Command>
        </motion.div>}
      </AnimatePresence>
    </div>
  );
}

function ProjectScene({ project }: { project: Project }) {
  return (
    <article className="project-scene">
      <div className="project-copy">
        <span className="project-number">{project.number}</span>
        <h3>{project.title}</h3>
        <p>{project.copy}</p>
        <div className="project-tags">{project.tags}</div>
        <div className="project-links">{project.links.map((link) => <a href={link.href} target="_blank" rel="noreferrer" key={link.href}>{link.label}<b>OPEN</b></a>)}</div>
      </div>
      <ProjectVisual project={project} />
    </article>
  );
}

function ProjectVisual({ project }: { project: Project }) {
  if (project.kind === 'hackon') {
    return <div className="device-stage image-stage" style={{ '--accent': project.accent } as CSSProperties}><img src="/projects/hackon.png" alt="HackOn AI commerce interface" /><span className="project-type">{project.subtitle}</span></div>;
  }

  if (project.kind === 'lulc') {
    return <div className="device-stage research-stage" style={{ '--accent': project.accent } as CSSProperties}><div className="visual-header"><span>LAND COVER / 09 LABELS</span><span>MODEL OUTPUT</span></div><div className="segmentation-grid">{Array.from({ length: 64 }, (_, index) => <span key={index} className={`seg-cell seg-${(index * 11) % 7}`} />)}<div className="seg-line" /></div><div className="visual-footer"><span>TINY + BASE+ / LoRA</span><strong>0.7711 KAPPA</strong></div></div>;
  }

  if (project.kind === 'parksense') {
    return <div className="device-stage dashboard-stage" style={{ '--accent': project.accent } as CSSProperties}><div className="dashboard-window"><div className="dashboard-nav"><span>ASTraM / CONTROL</span><span>LIVE MODEL</span></div><div className="dashboard-body"><div className="map-panel"><span className="map-label">BENGALURU / 01 HOUR FORECAST</span><i className="hotspot hot-one" /><i className="hotspot hot-two" /><i className="hotspot hot-three" /><i className="road road-one" /><i className="road road-two" /></div><div className="metric-panel"><div><span>HOTSPOTS</span><strong>24</strong></div><div><span>RECALL@20</span><strong>75.1</strong></div><div><span>AUPRC</span><strong>0.920</strong></div></div></div></div><span className="project-type">{project.subtitle}</span></div>;
  }

  if (project.kind === 'wanderlust') {
    return <div className="device-stage wanderlust-stage" style={{ '--accent': project.accent } as CSSProperties}><div className="listing-window"><div className="listing-nav"><strong>wanderlust</strong><span>EXPLORE / LIST / SIGN IN</span></div><div className="listing-body"><div className="listing-photo"><span>stay somewhere<br />with a story</span></div><div className="listing-copy"><span>FEATURED STAY</span><h4>Quiet rooms.<br />Wide horizons.</h4><p>Browse places shaped for slow mornings and long weekends.</p><b>VIEW LISTING</b></div></div></div><span className="project-type">{project.subtitle}</span></div>;
  }

  return <div className="device-stage terminal-stage" style={{ '--accent': project.accent } as CSSProperties}><div className="terminal-window"><div className="terminal-bar"><span>RATE_LIMITER / SERVER</span><span>REDIS CONNECTED</span></div><div className="terminal-body"><p><i>$</i> ./server --port 8080</p><p className="muted">thread pool online / lua script loaded</p><p><i>GET</i> /api/v1/search <b>200 OK</b></p><p><i>GET</i> /api/v1/search <b className="blocked">429 BLOCKED</b></p><div className="terminal-chart"><span /><span /><span /><span /><span /><span /><span /></div><strong className="throughput">10k <small>REQ / SEC</small></strong></div></div><span className="project-type">{project.subtitle}</span></div>;
}

createRoot(document.getElementById('root')!).render(<App />);
