import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { createRoot } from 'react-dom/client';
import { Command } from 'cmdk';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import './styles.css';

type ProjectKind = 'news' | 'hackon' | 'satellite' | 'parksense' | 'ratelimiter' | 'retail' | 'blockchain';

type Project = {
  number: string;
  title: string;
  subtitle: string;
  period: string;
  copy: string;
  accent: string;
  kind: ProjectKind;
  tags: string;
  links: { label: string; href: string }[];
};

const projects: Project[] = [
  {
    number: '01',
    title: 'AI News Briefing',
    subtitle: 'FINANCIAL NEWS / BRIEFING PLATFORM',
    period: 'MAR 2026 — APR 2026',
    copy: 'An end-to-end financial-news platform that ingests articles, groups stories, writes AI briefings, and lets readers ask grounded questions with retrieved context.',
    accent: '#e57b54',
    kind: 'news',
    tags: 'NEXT.JS · NODE · POSTGRES · PGVECTOR · REDIS · AWS',
    links: [
      { label: 'LIVE SITE', href: 'https://d48sqpdprdepm.cloudfront.net' },
      { label: 'GITHUB', href: 'https://github.com/abhijaatx/ET' },
    ],
  },
  {
    number: '02',
    title: 'HackOn',
    subtitle: 'SHOPPING AGENT / HACKON 6.0',
    period: 'JUNE 2026',
    copy: 'An AI shopping agent for Amazon-style commerce: plan a basket, search a catalog, compare products, update a cart, and get checkout guidance through a conversational workflow.',
    accent: '#ff9b3e',
    kind: 'hackon',
    tags: 'NEXT.JS · TYPESCRIPT · RAG · AWS ECS · DOCKER',
    links: [
      { label: 'LIVE SITE', href: 'https://d2cu18ufbg8yhd.cloudfront.net' },
      { label: 'GITHUB', href: 'https://github.com/abhijaatx/HackOn' },
    ],
  },
  {
    number: '03',
    title: 'SAM 2 / LULC',
    subtitle: 'SATELLITE IMAGE SEGMENTATION',
    period: 'JAN 2026 — MAY 2026',
    copy: 'A dual-branch SAM 2 ensemble for nine-class land-cover segmentation on OpenEarthMap, with LoRA-adapted encoders, a SegFormer-style fusion head, and hybrid Focal + Dice loss.',
    accent: '#d8e455',
    kind: 'satellite',
    tags: 'PYTHON · PYTORCH · SAM 2 · LoRA · SEGFORMER · HVIT',
    links: [{ label: 'PAPER', href: 'https://drive.google.com/file/d/1ScFuhEAI3mATVdLTCs54E35Go-iLnP9K/view?usp=sharing' }],
  },
  {
    number: '04',
    title: 'ParkSense / ASTraM',
    subtitle: 'PREDICTIVE CIVIC SYSTEMS',
    period: '2026',
    copy: 'ParkFormer predicts parking-violation hotspots from 298,450 records across 512 Bengaluru zones, while ASTraM turns those forecasts into a command center for better enforcement decisions.',
    accent: '#5e78de',
    kind: 'parksense',
    tags: 'PYTORCH · FASTAPI · TRANSFORMERS · GNN · LEAFLET',
    links: [
      { label: 'CONTROL CENTER', href: 'https://d318bfu098x329.cloudfront.net/control' },
      { label: 'GITHUB', href: 'https://github.com/abhijaatx/FlipkartGridLock' },
    ],
  },
  {
    number: '05',
    title: 'Redis Token Gate',
    subtitle: 'DISTRIBUTED BACKEND INFRASTRUCTURE',
    period: '2026',
    copy: 'A production-minded Go, Redis, and Lua token-bucket gate for distributed HTTP admission control, with weighted costs, hashed keys, metrics, tests, and graceful shutdown.',
    accent: '#d5a3ff',
    kind: 'ratelimiter',
    tags: 'GO · REDIS · LUA · PROMETHEUS · DOCKER',
    links: [{ label: 'GITHUB', href: 'https://github.com/abhijaatx/redis-token-gate' }],
  },
  {
    number: '06',
    title: 'Retail Stylist',
    subtitle: 'OMNICHANNEL AI / RAG',
    period: '2026',
    copy: 'An AI fashion stylist spanning a React web app and WhatsApp: vector-search product discovery, persistent cart and chat context, QR store check-in, and rich-media replies.',
    accent: '#ef9f8d',
    kind: 'retail',
    tags: 'REACT · NODE · EXPRESS · LANCEDB · GROQ · GEMINI',
    links: [{ label: 'GITHUB', href: 'https://github.com/abhijaatx/retail' }],
  },
  {
    number: '07',
    title: 'Decentralized Voting',
    subtitle: 'ETHEREUM / SMART CONTRACTS',
    period: '2024',
    copy: 'An Ethereum voting system with Solidity contracts for candidate management, time-boxed elections, one-person-one-vote, real-time results, and admin controls.',
    accent: '#8ca7ff',
    kind: 'blockchain',
    tags: 'SOLIDITY · HARDHAT · ETHEREUM · JAVASCRIPT',
    links: [{ label: 'GITHUB', href: 'https://github.com/abhijaatx/BlockchainProject' }],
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
        <a href="#intro" className="wordmark">ABHIJAAT / KRISHNA</a>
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
          >ABHIJAAT</motion.h1>
          <div className="intro-meta">
            <p>RESEARCH INTERN<br />VLED LAB, IIT ROPAR</p>
            <p>BUILDING MODELS, PRODUCTS,<br />AND SYSTEMS THAT STAY USEFUL.</p>
          </div>
          <span className="scroll-label">SCROLL TO ENTER</span>
          <span className="hero-mark" aria-hidden="true"><span /><span /><span /></span>
        </section>

        <section id="about" className="scene manifesto">
          <div className="manifesto-copy">
            <h2>Useful intelligence needs <em>context.</em></h2>
            <p className="manifesto-note">I am a third-year Computer Science student at NIT Patna, working across full-stack products, deep learning, NLP, and systems that turn complex information into something people can use.</p>
            <div className="profile-facts" aria-label="Profile facts">
              <div><strong>8.69</strong><span>GPA / 10</span></div>
              <div><strong>1618</strong><span>CODEFORCES MAX</span></div>
              <div><strong>600+</strong><span>LEETCODE SOLVED</span></div>
            </div>
          </div>
          <div className="research-board" aria-label="Abstract question generation pipeline visual">
            <div className="board-topline"><span>FIELD NOTE / 01</span><span>T5 + BERT</span></div>
            <div className="terrain-grid">
              {Array.from({ length: 36 }, (_, index) => <span key={index} className={`terrain-cell tone-${(index * 7) % 6}`} />)}
              <div className="terrain-scan"><span>MCQ</span><span>PIPELINE</span></div>
            </div>
            <div className="board-bottomline"><span>ANSWER EXTRACTION / QG</span><strong>VLED LAB</strong></div>
          </div>
        </section>

        <section id="journey" className="journey-section">
          <div className="journey-heading"><h2>Research<br /><em>in motion.</em></h2><p>From transformer pipelines to deployed products, the through-line is making complexity legible without losing the details that matter.</p></div>
          <div className="journey-list">
            <article className="journey-item"><div><span>DEC 2025 — JAN 2026</span><h3>VLED Lab / IIT Ropar</h3></div><p>Research Intern<br /><em>T5 + BERT MCQ generation / custom distractors / sampling</em></p></article>
            <article className="journey-item"><div><span>AUG 2023 — MAY 2028</span><h3>NIT Patna</h3></div><p>Integrated B.Tech + M.Tech in CSE<br /><em>Specialisation in Cyber Security / GPA 8.69</em></p></article>
            <article className="journey-item"><div><span>RESEARCH / COMPETITIVE PROGRAMMING</span><h3>Signals worth following</h3></div><p>Remote-sensing paper under review<br /><em>Codeforces Expert / top 0.5% worldwide on LeetCode</em></p></article>
          </div>
        </section>

        <section id="work" className="work-section">
          <div className="work-intro"><h2>Selected<br /><em>systems.</em></h2><p>Seven builds across AI news, agentic commerce, remote sensing, civic technology, infrastructure, retail, and blockchain.</p><span className="work-count">07 PROJECTS / 2024—2026</span></div>
          {projects.map((project) => <ProjectScene project={project} key={project.number} />)}
        </section>

        <section id="contact" className="scene contact">
          <div className="contact-copy"><h2>Let’s make<br /><em>something useful.</em></h2><p>Open to conversations about applied ML, systems, research, and thoughtful product engineering.</p><a className="email-link" href="mailto:krishnaabhijaat@gmail.com">krishnaabhijaat@gmail.com</a></div>
          <div className="contact-footer"><div><span>+91 8755558695</span><span>NIT PATNA / INDIA</span></div><div className="contact-links"><a href="https://github.com/abhijaatx" target="_blank" rel="noreferrer">GITHUB</a><a href="https://linkedin.com/in/abhijaat-krishna-98674b29a" target="_blank" rel="noreferrer">LINKEDIN</a><a href="https://codeforces.com/profile/Abhijaatx" target="_blank" rel="noreferrer">CODEFORCES</a><a href="https://leetcode.com/u/abhizaat/" target="_blank" rel="noreferrer">LEETCODE</a></div></div>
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
        <div className="project-label"><span className="project-number">{project.number}</span><span className="project-period">{project.period}</span></div>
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
  if (project.kind === 'news') {
    return <div className="device-stage news-stage" style={{ '--accent': project.accent } as CSSProperties}><div className="news-window"><div className="news-nav"><strong>ET / BRIEFING</strong><span>DEMO FEED / GROUNDED Q&amp;A</span></div><div className="news-body"><div className="news-lead"><span>TOP STORY / DEMO BRIEFING</span><h4>Read the signal<br />before the noise.</h4><p>Article context in. A short briefing, related stories, and a question-ready trail out.</p><div className="briefing-lines"><i /><i /><i /><i /></div></div><div className="news-side"><span>STORY CLUSTER</span><strong>04</strong><span>MIN READ</span><div className="news-bars"><i /><i /><i /><i /><i /></div></div></div></div><span className="project-type">{project.subtitle}</span></div>;
  }

  if (project.kind === 'hackon') {
    return <div className="device-stage image-stage" style={{ '--accent': project.accent } as CSSProperties}><img src="/projects/hackon.png" alt="HackOn AI commerce interface" /><span className="project-type">{project.subtitle}</span></div>;
  }

  if (project.kind === 'satellite') {
    return <div className="device-stage research-stage" style={{ '--accent': project.accent } as CSSProperties}><div className="visual-header"><span>LAND COVER / 09 LABELS</span><span>MODEL OUTPUT</span></div><div className="segmentation-grid">{Array.from({ length: 64 }, (_, index) => <span key={index} className={`seg-cell seg-${(index * 11) % 7}`} />)}<div className="seg-line" /></div><div className="visual-footer"><span>TINY + BASE+ / LoRA</span><strong>FUSION HEAD</strong></div></div>;
  }

  if (project.kind === 'parksense') {
    return <div className="device-stage dashboard-stage" style={{ '--accent': project.accent } as CSSProperties}><div className="dashboard-window"><div className="dashboard-nav"><span>ASTraM / CONTROL</span><span>LIVE MODEL</span></div><div className="dashboard-body"><div className="map-panel"><span className="map-label">BENGALURU / 01 HOUR FORECAST</span><i className="hotspot hot-one" /><i className="hotspot hot-two" /><i className="hotspot hot-three" /><i className="road road-one" /><i className="road road-two" /></div><div className="metric-panel"><div><span>RECORDS</span><strong>298K</strong></div><div><span>ZONES</span><strong>512</strong></div><div><span>FEATURES</span><strong>51</strong></div></div></div></div><span className="project-type">{project.subtitle}</span></div>;
  }

  if (project.kind === 'retail') {
    return <div className="device-stage retail-stage" style={{ '--accent': project.accent } as CSSProperties}><div className="retail-window"><div className="retail-nav"><strong>RETAIL / STYLIST</strong><span>WEB + WHATSAPP</span></div><div className="retail-body"><div className="retail-editorial"><span>LOOK / 014</span><h4>Find the<br />right layer.</h4><div className="retail-shape"><i /><b /><em /></div></div><div className="retail-chat"><span className="chat-label">ASSISTANT / ONLINE</span><p className="chat-bubble">I found three pieces that fit your brief.</p><p className="chat-bubble user">Show me something lighter.</p><div className="product-row"><i /><i /><i /></div></div></div></div><span className="project-type">{project.subtitle}</span></div>;
  }

  if (project.kind === 'blockchain') {
    return <div className="device-stage blockchain-stage" style={{ '--accent': project.accent } as CSSProperties}><div className="chain-window"><div className="chain-nav"><span>VOTE / ELECTION 04</span><span>ETHEREUM / LIVE</span></div><div className="chain-body"><div className="chain-hero"><span>ONE ADDRESS<br />ONE VOTE.</span><strong>03</strong><small>CANDIDATES</small></div><div className="chain-ledger"><i /><i /><i /><i /><i /></div></div></div><span className="project-type">{project.subtitle}</span></div>;
  }

  return <div className="device-stage terminal-stage" style={{ '--accent': project.accent } as CSSProperties}><div className="terminal-window"><div className="terminal-bar"><span>REDIS TOKEN GATE / SERVER</span><span>REDIS CONNECTED</span></div><div className="terminal-body"><p><i>$</i> ./server --port 8080</p><p className="muted">token bucket online / lua script loaded</p><p><i>GET</i> /api/v1/search <b>200 OK</b></p><p><i>GET</i> /api/v1/search <b className="blocked">429 BLOCKED</b></p><div className="terminal-chart"><span /><span /><span /><span /><span /><span /><span /></div><strong className="throughput">ATOMIC <small>ADMISSION CONTROL</small></strong></div></div><span className="project-type">{project.subtitle}</span></div>;
}

createRoot(document.getElementById('root')!).render(<App />);
