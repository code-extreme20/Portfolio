import { useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowRight, ArrowUpRight, Check, ChevronRight, Code2, Camera, Mail, Menu, MoveUpRight, TrainFront, X, MapPin, ExternalLink, Download } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);

const CONTACT_EMAIL = 'harshsharmarch@gmail.com';

const stations = [
  { id: 'home', no: '00', name: 'HOME', sub: 'Start your journey' },
  { id: 'about', no: '01', name: 'ABOUT', sub: 'The person behind the pixels' },
  { id: 'skills', no: '02', name: 'SKILLS', sub: 'Tools on this route' },
  { id: 'projects', no: '03', name: 'PROJECTS', sub: 'Selected work' },
  { id: 'experience', no: '04', name: 'JOURNEY', sub: 'Learning in motion' },
  { id: 'contact', no: '05', name: 'CONTACT', sub: 'Your destination' }
];

const skills = [
  { name: 'HTML5', type: 'STRUCTURE', level: 'CORE' },
  { name: 'CSS3', type: 'VISUAL DESIGN', level: 'CORE' },
  { name: 'JavaScript', type: 'INTERACTION', level: 'CORE' },
  { name: 'React', type: 'FRONTEND', level: 'BUILDING' },
  { name: 'Tailwind CSS', type: 'STYLING', level: 'BUILDING' },
  { name: 'Bootstrap', type: 'UI FRAMEWORK', level: 'CORE' },
  { name: 'Node / Express', type: 'BACKEND', level: 'LEARNING' },
  { name: 'MongoDB', type: 'DATABASE', level: 'LEARNING' }
];

const projects = [
  { no: '01', name: 'Voxify', category: 'TEXT TO SPEECH / REACT', description: 'A multilingual text-to-speech experience designed to make spoken content accessible and simple to use.', stack: ['React', 'Vite', 'Node.js', 'edge-tts'], tone: 'violet', letter: 'V', url: 'https://project-1-rosy-sigma.vercel.app/' },
  { no: '02', name: 'Nestro', category: 'WOODEN FURNITURE / FULL STACK', description: 'A full-stack furniture e-commerce website showcasing wooden furniture, product collections and a smooth shopping experience.', stack: ['React', 'Node.js', 'Express', 'MongoDB'], tone: 'blue', letter: 'N', url: 'https://nestro-6mny.vercel.app/' },
  { no: '03', name: 'Finora', category: 'PERSONAL FINANCE / FULL STACK', description: 'A personal finance platform designed to help users organize their money, track transactions and understand their spending in one place.', stack: ['React', 'Node.js', 'Express', 'MongoDB'], tone: 'orange', letter: 'F', url: 'https://finora-personal-finanace-tracker.vercel.app/' }
];

function App() {
  const [intro, setIntro] = useState(true);
  const [opening, setOpening] = useState(false);
  const [active, setActive] = useState('home');
  const [stationPanel, setStationPanel] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);
    const [emailCopied, setEmailCopied] = useState(false);
  const [cursor, setCursor] = useState({ x: -100, y: -100 });
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const introRef = useRef(null);
  const trainRef = useRef(null);
  const lenisRef = useRef(null);

  // Create one Lenis instance. It stays stopped while the full-screen intro is active.
  useEffect(() => {
    const lenis = new Lenis({ duration: 1.15, smoothWheel: true, wheelMultiplier: 0.85 });
    lenisRef.current = lenis;

    let rafId = 0;
    const raf = (time) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);
    lenis.on('scroll', ScrollTrigger.update);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Lock native page scrolling and pause smooth scrolling until ENTER METRO completes.
  useEffect(() => {
    const root = document.documentElement;
    const body = document.body;

    if (intro) {
      root.classList.add('intro-locked');
      body.classList.add('intro-locked');
      lenisRef.current?.stop();
    } else {
      root.classList.remove('intro-locked');
      body.classList.remove('intro-locked');
      lenisRef.current?.start();
    }

    return () => {
      root.classList.remove('intro-locked');
      body.classList.remove('intro-locked');
    };
  }, [intro]);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 50);
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0);
      const found = [...stations].reverse().find(s => {
        const el = document.getElementById(s.id);
        return el && el.getBoundingClientRect().top < window.innerHeight * 0.42;
      });
      if (found) setActive(found.id);
    };
    const onMove = e => setCursor({ x: e.clientX, y: e.clientY });
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('mousemove', onMove);
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('mousemove', onMove); };
  }, []);

  useEffect(() => {
    if (!intro) {
      gsap.fromTo('.hero-kicker, .hero-title-line, .hero-copy, .hero-actions', { y: 35, opacity: 0 }, {
        y: 0, opacity: 1, duration: 0.9, stagger: 0.12, ease: 'power3.out', delay: 0.2
      });
      gsap.utils.toArray('.reveal').forEach((el) => {
        gsap.fromTo(el, { y: 45, opacity: 0 }, {
          y: 0, opacity: 1, duration: 0.9, ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 86%', once: true }
        });
      });
    }
  }, [intro]);

  const enterMetro = () => {
    if (opening) return;
    setOpening(true);
    // Gates open, then five greetings appear one after another.
    window.setTimeout(() => {
      setIntro(false);
      setOpening(false);
    }, 5600);
  };

  const goTo = (id) => {
    setStationPanel(false);
    setMobileMenu(false);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setEmailCopied(true);
      setTimeout(() => setEmailCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${CONTACT_EMAIL}`;
    }
  };

  return <main>
    <div className="scroll-progress" style={{ width: `${scrollProgress}%` }} />
    <div className="ambient-spotlight" style={{ '--pointer-x': `${cursor.x}px`, '--pointer-y': `${cursor.y}px` }} />
    {intro && <section className={`metro-intro ${opening ? 'doors-opening' : ''}`} ref={introRef}>
      <div className="intro-top"><span className="brand-mark">H<span>®</span></span><span className="mono">HARSH / PERSONAL PORTFOLIO</span><span className="system-online"><i/> SYSTEM ONLINE</span></div>
      <div className="intro-layout">
        <div className="intro-content">
          <p className="eyebrow"><i/> WELCOME ABOARD · THE CREATIVE LINE</p>
          <h1>YOUR NEXT<br/><em>STOP</em> IS<br/>SOMETHING<br/><span>CREATIVE.</span></h1>
          <p className="intro-desc">A digital journey through my ideas, experiments, skills and selected work.</p>
          <button className="enter-btn" onClick={enterMetro} disabled={opening} aria-label="Enter the Harsh Metro portfolio"><span>{opening ? 'TRAIN ARRIVING…' : 'ENTER METRO'}</span><ChevronRight size={18}/></button>
          <div className="intro-route mono"><span>ROUTE: HARSH / CREATIVE DEVELOPER</span><span>JAIPUR, INDIA</span></div>
        </div>
        <div className="intro-scene">
          <div className="station-sign"><span className="metro-m">M</span><div><b>HARSH METRO</b><small>BLUE LINE · PLATFORM 01</small></div><span className="sign-arrow">↗</span></div>
          <div className="tunnel-scene">
            <div className="tunnel-ring"/><div className="tunnel-light"/>
            <div className="track track-1"/><div className="track track-2"/>
            <div className="metro-train" ref={trainRef}>
              <div className="train-front"><div className="train-glass"><b>H.</b></div><div className="train-lamps"><i/><i/></div></div>
              <div className="train-car"><div className="train-windows"><i/><i/><i/><i/></div><div className="train-blue-stripe"/></div>
            </div>
            <div className="platform-edge"/>
          </div>
          <div className="platform-info mono"><span>PLATFORM 01</span><span>TRAIN APPROACHING</span></div>
          <div className="intro-route-line"><i className="current"/><b/><i/><b/><i/><b/><i/></div>
          <div className="intro-stops mono"><span>HOME</span><span>ABOUT</span><span>WORK</span><span>CONTACT</span></div>
        </div>
      </div>
      <div className="intro-footer mono"><span>DESIGNED TO BE EXPLORED</span><span>AN INTERACTIVE PORTFOLIO EXPERIENCE</span><span>© HARSH 2026</span></div>
      <div className="door door-left"/><div className="door door-right"/>
      {opening && <div className="welcome-screen" aria-live="polite">
        <div className="welcome-kicker mono"><span/> HARSH METRO · BLUE LINE</div>
        <div className="greeting-stack">
          <p className="greeting greeting-1" lang="hi">नमस्ते</p>
          <p className="greeting greeting-2" lang="en">Hello</p>
          <p className="greeting greeting-3" lang="gu">નમસ્તે</p>
          <p className="greeting greeting-4" lang="mr">नमस्कार</p>
          <p className="greeting greeting-5" lang="fr">Bonjour</p>
        </div>
        <div className="welcome-footer mono"><span>WELCOME ABOARD</span><span>PLEASE MIND THE GAP · YOUR JOURNEY STARTS HERE</span></div>
      </div>}
    </section>}

    <div className={`portfolio ${!intro ? 'portfolio-ready' : ''}`}>
      <header className={`site-nav ${scrolled ? 'nav-scrolled' : ''}`}>
        <button className="nav-brand" onClick={() => goTo('home')}><span className="brand-mark">H<span>®</span></span><b>HARSH <small>/ PORTFOLIO</small></b></button>
        <div className="line-indicator"><i/> BLUE LINE <span>· 06 STATIONS</span></div>
        <button className="mobile-menu-btn" onClick={() => setMobileMenu(!mobileMenu)} aria-label="Toggle navigation">{mobileMenu ? <X/> : <Menu/>}</button>
        <nav className={mobileMenu ? 'nav-links nav-open' : 'nav-links'}>
          {stations.map(s => <button key={s.id} className={active === s.id ? 'nav-active' : ''} onClick={() => goTo(s.id)}>{s.name}</button>)}
        </nav>
      </header>

      <section className="hero-section hero-v2" id="home">
        <div className="hero-top mono"><span><i/> INDEPENDENT CREATIVE DEVELOPER</span><span>BASED IN INDIA · OPEN TO OPPORTUNITIES</span></div>
        <div className="hero-v2-grid">
          <div className="hero-v2-copy">
            <p className="eyebrow hero-kicker">DESIGN-MINDED DEVELOPER <b>✳</b> FRONTEND FOCUSED</p>
            <h2 className="hero-display"><span className="hero-hello">HELLO, I'M</span><span className="hero-name">HARSH<span className="hero-period">.</span></span><span className="hero-outline">I BUILD<br/>DIGITAL WORLDS.</span></h2>
            <p className="hero-copy">I turn curious ideas into thoughtful websites and useful digital products — with a sharp eye for detail and a love for interaction.</p>
            <div className="hero-actions"><button className="hero-cta" onClick={() => goTo('projects')}>EXPLORE SELECTED WORK <ArrowUpRight size={17}/></button><button className="hero-text-link" onClick={() => goTo('about')}>GET TO KNOW ME <ArrowDown size={15}/></button></div>
          </div>
          <div className="hero-art" aria-label="Abstract interactive-inspired creative developer artwork">
            <div className="hero-art-grid"/><div className="hero-art-glow"/>
            <div className="art-orbit art-orbit-a"/><div className="art-orbit art-orbit-b"/>
            <div className="art-crosshair crosshair-a">+</div><div className="art-crosshair crosshair-b">+</div>
            <div className="art-core"><span className="core-top mono">CREATIVE ENGINE / 001</span><b>H<span>.</span></b><span className="core-bottom mono">IDEA → INTERFACE</span></div>
            <div className="art-float float-code"><small className="mono">01 / CODE</small><b>{'<div>'}</b><span>Build with purpose</span></div>
            <div className="art-float float-design"><small className="mono">02 / DESIGN</small><b>✳</b><span>Make it memorable</span></div>
            <div className="art-coordinate mono">26°54' N<br/>75°47' E</div>
            <div className="art-index mono">FIG. 01 — THE CREATIVE MIND</div>
          </div>
        </div>
        <div className="hero-bottom mono"><span>SCROLL TO EXPLORE</span><div className="hero-rule"/><span>PORTFOLIO / 2026</span></div>
        <div className="hero-vertical mono">THINK · DESIGN · DEVELOP · REPEAT</div>
      </section>

      <section className="metro-navigation" id="metro-map">
        <div className="section-intro reveal"><p className="eyebrow">THE HARSH METRO NETWORK</p><h2>ONE LINE.<br/><span>MANY SIDES.</span></h2><p>Choose a station and jump straight into the parts of my world you want to explore.</p></div>
        <div className="transit-map reveal"><div className="map-line-horizontal"/>
          {stations.map((s, i) => <button key={s.id} className={`map-station station-${i} ${active === s.id ? 'station-active' : ''}`} onClick={() => goTo(s.id)}><span className="station-node">{s.no}</span><span className="station-name">{s.name}</span><small>{s.sub}</small></button>)}
          <div className="map-bottom mono"><span><i/> CURRENT STOP: {stations.find(s => s.id === active)?.name}</span><span>HARSH METRO / BLUE LINE</span></div>
        </div>
      </section>

      <section className="about-section content-section about-v2" id="about">
        <StationHeading no="01" label="ABOUT ME" subtitle="A little context, a lot of curiosity"/>
        <div className="about-v2-grid">
          <div className="about-v2-left reveal"><p className="eyebrow">NOT JUST PIXELS & CODE</p><h2>CURIOUS<br/>MIND.<br/><span>BUILDER'S</span><br/>HEART.</h2><div className="about-stamp">H<span>®</span><small>EST. IN<br/>CURIOSITY</small></div></div>
          <div className="about-v2-right reveal"><div className="about-number mono">01 / THE PERSON BEHIND THE SCREEN</div><p className="about-lead">I'm Harsh — a frontend developer who enjoys making the web feel a little more human, expressive and intuitive.</p><p className="muted-copy">I like taking an idea from a rough thought to a working experience. I care about the small details, responsive layouts, smooth interactions and code that makes the whole thing work. I'm also exploring backend development to understand the complete product journey.</p><div className="about-facts"><div><b>03<span>+</span></b><small>PROJECTS<br/>BUILT & IN PROGRESS</small></div><div><b>08</b><small>TOOLS &<br/>TECHNOLOGIES</small></div><div><b>∞</b><small>CURIOSITY<br/>LEVEL</small></div></div><button className="about-jump" onClick={() => goTo('skills')}>SEE WHAT I WORK WITH <ArrowUpRight size={16}/></button></div>
        </div>
        <div className="about-marquee" aria-hidden="true"><div>MAKE IT USEFUL ✳ MAKE IT FEEL RIGHT ✳ MAKE IT MEMORABLE ✳ MAKE IT USEFUL ✳ MAKE IT FEEL RIGHT ✳ </div></div>
      </section>

      <section className="skills-section content-section skills-v2" id="skills">
        <StationHeading no="02" label="SKILLS & TOOLS" subtitle="The things I build with"/>
        <div className="skills-v2-heading reveal"><div><p className="eyebrow">MY CURRENT TOOLBOX</p><h2>THE RIGHT<br/><span>TOOLS.</span><br/>THE RIGHT<br/>IDEAS.</h2></div><p>From structuring a page to bringing it to life with interaction — these are the tools I use, practise and keep improving.</p></div>
        <div className="skill-board reveal">{skills.map((s, i) => <div className="skill-row" key={s.name}><span className="skill-count mono">0{i+1}</span><div className="skill-main"><b>{s.name}</b><small>{s.type}</small></div><span className={`skill-level level-${s.level.toLowerCase()}`}>{s.level}</span><span className="skill-row-arrow">↗</span></div>)}</div>
        <div className="skills-footer mono"><span>FOUNDATION → EXPERIMENTATION → GROWTH</span><span>ALWAYS LEARNING, NEVER STATIC</span></div>
      </section>

      <section className="projects-section content-section projects-v2" id="projects">
        <StationHeading no="03" label="SELECTED WORK" subtitle="Experiments turned into experiences"/>
        <div className="projects-v2-heading reveal"><div><p className="eyebrow">A FEW THINGS I'VE MADE</p><h2>LESS TALK.<br/><span>MORE BUILD.</span></h2></div><p>Every project starts with a problem, a question or simply the urge to try something new. Here's a look at what I've been building.</p></div>
        <div className="project-v2-list">{projects.map((p, i) => <article className={`project-v2-card project-v2-${p.tone} reveal`} key={p.no}>
          <div className="project-v2-info"><div className="project-meta mono"><span>0{i+1} / FEATURED CASE</span><span>{p.category}</span></div><div className="project-v2-title"><span className="project-v2-no">{p.no}</span><h3>{p.name}<sup>↗</sup></h3></div><p>{p.description}</p><div className="project-tags">{p.stack.map(tag => <span key={tag}>{tag}</span>)}</div><a href={p.url} target="_blank" rel="noreferrer" className="project-link">VIEW LIVE PROJECT <ArrowUpRight size={16}/></a></div>
          <div className={`project-mockup mockup-${p.tone}`}>
            <div className="mock-window"><div className="mock-top"><span/><span/><span/><small>{p.name.toLowerCase()}.app</small></div>
              {p.name === 'Voxify' ? <div className="mock-voxify"><div className="mock-brand">voxify<span>●</span></div><small>YOUR VOICE. YOUR LANGUAGE.</small><div className="mock-wave">{Array.from({length:25},(_,n)=><i key={n} style={{'--bar':`${18+(n*17)%58}px`}}/>)}</div><div className="mock-play">▶</div><div className="mock-language">ENGLISH <b>HINDI</b> GUJARATI</div></div> : p.name === 'Nestro' ? <div className="mock-ride mock-nestro"><div className="mock-ride-head"><b>Nes<span>tro</span></b><small>WOODEN FURNITURE / MADE FOR LIVING</small></div><div className="mock-map mock-furniture-scene"><i/><i/><i/><b>✳</b><span>01</span></div><div className="mock-ride-bottom"><span>TIMELESS WOODEN PIECES</span><b>EXPLORE COLLECTION ↗</b></div></div> : <div className="mock-task mock-finora"><div className="mock-task-head"><b>finora.</b><span>FINANCE / OVERVIEW</span></div><div className="mock-task-title">Your money,<br/><em>in focus.</em></div><div className="mock-task-cards"><i/><i/><i/></div><div className="mock-task-foot">MONTHLY OVERVIEW <b>TRACK SMARTER</b></div></div>}
            </div><span className="mock-caption mono">PRODUCT PREVIEW / 0{i+1}</span>
          </div>
        </article>)}</div>
        <p className="project-disclaimer mono">LIVE PROJECTS / OPEN TO EXPLORE</p>
      </section>

      <section className="experience-section content-section journey-v2" id="experience">
        <StationHeading no="04" label="THE JOURNEY" subtitle="Still becoming, one build at a time"/>
        <div className="journey-v2-heading reveal"><p className="eyebrow">PROGRESS OVER PERFECTION</p><h2>NOT A STRAIGHT<br/><span>LINE.</span> A JOURNEY.</h2><p>I'm learning by doing — building, breaking, fixing and discovering something new with every stop.</p></div>
        <div className="journey-v2-track"><JourneyItem no="01" date="THE BEGINNING" title="Curiosity became a starting point." text="Started exploring how websites work, how interfaces are built and how design can shape a useful experience."/><JourneyItem no="02" date="LEARNING BY BUILDING" title="Ideas started becoming real." text="Practising frontend development through personal projects, UI experiments and problem solving."/><JourneyItem no="03" date="CURRENTLY EXPLORING" title="Looking beyond the browser." text="Expanding into backend development, databases and building complete web applications."/><JourneyItem no="04" date="NEXT DESTINATION" title="Bigger ideas. Better execution." text="Continuing to learn, collaborate and create digital products that people enjoy using."/></div>
      </section>

      <section className="contact-section content-section contact-v2" id="contact">
        <StationHeading no="05" label="CONTACT" subtitle="Let's make something meaningful"/>
        <div className="contact-v2-inner reveal"><div className="contact-v2-top mono"><span>FINAL STATION / OPEN INVITATION</span><span>GOOD THINGS START WITH A HELLO</span></div><p className="eyebrow">HAVE AN IDEA IN MIND?</p><h2>LET'S MAKE<br/><span>IT HAPPEN.</span></h2><div className="contact-v2-bottom"><p>Have a project, an opportunity or an interesting idea? Send me a message. Let's see where it goes.</p><button className="contact-cta" onClick={copyEmail}>{emailCopied ? 'EMAIL COPIED' : 'SAY HELLO'} {emailCopied ? <Check/> : <ArrowUpRight/>}</button></div><div className="contact-email mono">{CONTACT_EMAIL}</div><div className="social-links"><a href="https://github.com/code-extreme20" target="_blank" rel="noreferrer"><Code2/> GITHUB</a><a href="https://www.linkedin.com/in/harsh-sharma-ab51b6324?utm_source=share_via&utm_content=profile&utm_medium=member_android" target="_blank" rel="noreferrer"><ExternalLink/> LINKEDIN</a><a href="https://www.instagram.com/harsh_x2006?jplx=MTMzaHlmOGhvc29uZQ==" target="_blank" rel="noreferrer"><Camera/> INSTAGRAM</a></div></div>
      </section>

      <footer className="site-footer mono"><span>HARSH® — CREATIVE DEVELOPER</span><span>BUILT WITH CURIOSITY / INDIA</span><button onClick={() => goTo('home')}>BACK TO TOP ↑</button></footer>

      <button className="floating-metro" onClick={() => setStationPanel(!stationPanel)} aria-label="Open metro stations"><TrainFront size={17}/><span>{stations.find(s => s.id === active)?.name || 'METRO'}</span><span className="live-pulse"/></button>
      {stationPanel && <div className="station-drawer"><div className="drawer-head"><div><small className="mono">HARSH METRO / BLUE LINE</small><b>SELECT A STATION</b></div><button onClick={() => setStationPanel(false)}><X size={18}/></button></div>{stations.map(s => <button key={s.id} className={active === s.id ? 'drawer-active' : ''} onClick={() => goTo(s.id)}><span className="drawer-no mono">{s.no}</span><span><b>{s.name}</b><small>{s.sub}</small></span><ArrowUpRight size={16}/></button>)}</div>}
    </div>
    <div className="cursor-dot" style={{ transform: `translate3d(${cursor.x}px,${cursor.y}px,0)` }}/>
  </main>;
}

function StationHeading({ no, label, subtitle }) {
  return <div className="station-heading"><div className="station-heading-left"><span className="station-number">{no}</span><div><b>{label} STATION</b><small>{subtitle}</small></div></div><span className="station-route mono">BLUE LINE <i/></span></div>;
}
function JourneyItem({ no, date, title, text }) {
  return <article className="journey-item reveal"><span className="journey-node">{no}</span><div className="journey-date mono">{date}</div><div><h3>{title}</h3><p>{text}</p></div></article>;
}
export default App;
