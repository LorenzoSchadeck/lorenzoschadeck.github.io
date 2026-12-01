import { useState, useRef, useEffect } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Github, Linkedin, Mail, Play, X, Menu, Crosshair, Activity, Box, ScanLine, Cpu, ChevronDown, ArrowLeft, ExternalLink, KeyRound, Rotate3D, AudioLines, Puzzle } from 'lucide-react';
import './Portfolio.css';
import HSFimg from './assets/HSFimg.png';
import HSFvid from './assets/HSFvid.mp4';
import ECHimg from './assets/ECHimg.png';
import ECHvid from './assets/ECHvid.mp4';
import SDMimg from './assets/SDMimg.png';
import SDMvid from './assets/SDMvid.mp4';
import profilePic from './assets/Profile.jpeg';

const projects = [
  { slug: 'echoes', title: 'Echoes: Chapter 1', role: 'Lead Developer', status: 'Released', image: ECHimg, video: ECHvid, link: 'https://lorenzoschadeck.itch.io/echoes-chapter-1', description: 'A psychological horror game exploring immersion and interactive narrative, developed as a scientific initiation project.', context: 'Research project', focus: 'Immersion & interactive narrative', tags: ['Unity', 'C#', 'Narrative design'], thesis: 'Exploring how interaction can reinforce psychological horror.', aspects: [{ title: 'Immersion', text: 'The project explores how a game can create an engaging psychological horror experience.' }, { title: 'Interactive narrative', text: 'Storytelling is explored through the playable experience rather than through a static narrative alone.' }, { title: 'Research context', text: 'Developed as part of a scientific initiation project, combining game development with investigation into the player experience.' }] },
  { slug: 'horror-story-folks', title: 'Horror Story Folks', role: 'Gameplay Programmer', status: 'In development', image: HSFimg, video: HSFvid, link: 'https://uf-team.itch.io/horrorstoryfolks', description: 'An independent horror game developed with UF Team, focused on puzzle-solving and survival mechanics.', context: 'Independent team project', focus: 'Puzzles & survival mechanics', tags: ['Unity', 'C#', 'Gameplay mechanics'], thesis: 'Gameplay systems at the heart of an independent horror game.', aspects: [{ title: 'Puzzle-solving', text: 'Resolving puzzles is a core part of the game’s design.' }, { title: 'Survival', text: 'Survival-oriented gameplay contributes to the tension of the horror experience.' }, { title: 'Team development', text: 'An independent project developed with UF Team, with my role focused on gameplay programming.' }] },
  { slug: 'sombra-das-memorias', title: 'Sombra das Memórias', role: 'Programmer', status: 'Released', image: SDMimg, video: SDMvid, link: 'https://uf-team.itch.io/sombra-das-memorias', description: 'A game jam project exploring memory mechanics and a dark atmosphere through rapid prototyping.', context: 'Game jam', focus: 'Rapid prototyping & memory mechanics', tags: ['Unity', 'C#', 'Game jam'], thesis: 'Rapid prototyping around memory and atmosphere.', aspects: [{ title: 'Memory mechanics', text: 'The game explores memory as a central gameplay concept.' }, { title: 'Atmosphere', text: 'A dark visual and narrative atmosphere shapes the experience.' }, { title: 'Game jam', text: 'The project was developed in a game jam setting, with a focus on rapid prototyping.' }] },
];
const experiments = [
  { id: '01', title: 'Active Ragdoll', focus: 'Physics & character controllers', icon: Box, description: 'A physics-driven character sandbox with adjustable joint and force parameters.', controls: ['Joint stiffness', 'Gravity', 'External impulses'], debug: 'Joint axes, forces and body colliders' },
  { id: '02', title: 'Perception Engine', focus: 'Real-time rendering', icon: ScanLine, description: 'An environment that responds to perception-driven visual and audiovisual changes.', controls: ['Perception intensity', 'Lighting', 'Distortion'], debug: 'Rendering parameters and effect intensity' },
  { id: '03', title: 'AI Behavior Sandbox', focus: 'AI & systems architecture', icon: Activity, description: 'Interactive agents with observable states, navigation and decision-making.', controls: ['Agent speed', 'Detection range', 'Obstacle placement'], debug: 'Current state, navigation path and target visibility' },
];
const systems = [
  { title: 'Door System', category: 'Interaction & state management', icon: KeyRound, repo: 'DoorSystem', description: 'A door interaction system with unlocked, locked and jammed states, supported by key inventory and raycast interaction.', flow: ['Raycast', 'Key inventory', 'Door state'], detail: 'Three door states: unlocked / locked / jammed' },
  { title: 'Item Inspection', category: 'Interaction & modular UI', icon: Rotate3D, repo: 'InspectionSystem_ModularUI', description: 'An interactive inspection system that displays item information, moves an object to the camera for rotation, then restores its original position.', flow: ['Interact', 'Inspect & rotate', 'Restore'], detail: 'Item name and description UI' },
  { title: 'Master Audio System', category: 'Audio management', icon: AudioLines, repo: 'MasterAudioSystem', description: 'A Unity audio manager that organizes playback by assigning clips to available AudioSource objects created at runtime.', flow: ['Request clip', 'Find source', 'Play audio'], detail: 'Runtime AudioSource allocation' },
  { title: 'Game Puzzles', category: 'Gameplay logic', icon: Puzzle, repo: 'GamePuzzles', description: 'Two puzzle mechanics: drag-and-release position verification and a rune-based trigger that opens a door when all runes are activated.', flow: ['Drag / activate', 'Validate', 'Resolve'], detail: 'Position checks and rune activation' },
];
const nav = [['work', 'Work'], ['systems', 'Systems'], ['runtime', 'RUNTIME.'], ['about', 'About'], ['contact', 'Contact']];
function Reveal({ children, className = '' }) {
  const reduced = useReducedMotion();
  return <motion.div className={className} initial={reduced ? false : { opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .1 }} transition={{ duration: .5 }}>{children}</motion.div>;
}
function DebugHUD() {
  const readout = useRef(null);
  useEffect(() => {
    let frame = 0;
    let pointer = null;
    const sections = ['home', 'work', 'systems', 'runtime', 'about', 'contact'];
    const render = () => {
      frame = 0;
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      const active = maxScroll > 0 && maxScroll - window.scrollY < 20 ? 'contact' : [...sections].reverse().find(id => document.getElementById(id)?.getBoundingClientRect().top <= 110) ?? 'home';
      if (readout.current) readout.current.textContent = `VIEW  ${window.innerWidth} × ${window.innerHeight}\nSCROLL  ${maxScroll > 0 ? Math.round(window.scrollY / maxScroll * 100) : 0}%\nSECTION  ${active.toUpperCase()}\nPOINTER  ${pointer ? `${pointer.x}, ${pointer.y}` : '—'}`;
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(render); };
    const move = event => { pointer = { x: event.clientX, y: event.clientY }; schedule(); };
    render();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    window.addEventListener('pointermove', move, { passive: true });
    return () => { cancelAnimationFrame(frame); window.removeEventListener('scroll', schedule); window.removeEventListener('resize', schedule); window.removeEventListener('pointermove', move); };
  }, []);
  return <aside className="debug-hud" aria-hidden="true"><span><Crosshair size={14}/> UI INSPECTOR / ACTIVE</span><pre ref={readout}/><small>Live browser layout · not Unity telemetry</small></aside>;
}
function CaseStudy({ project }) {
  const index = projects.indexOf(project);
  const next = projects[(index + 1) % projects.length];
  useEffect(() => {
    const oldTitle = document.title;
    document.title = `${project.title} — Lorenzo Schadeck`;
    return () => { document.title = oldTitle; };
  }, [project.title]);
  return <div className="portfolio case-study">
    <a className="skip" href="#case-overview">Skip to project overview</a>
    <header className="topbar case-nav"><a className="wordmark" href="./#home">LS<span>.</span></a><nav aria-label="Project navigation"><a href="./#work"><ArrowLeft size={16}/> All projects</a><a href="./#systems">Systems</a><a href="./#runtime">RUNTIME.</a></nav><span className="case-nav-label">CASE STUDY / 0{index + 1}</span></header>
    <main>
      <section className="case-hero" aria-labelledby="case-title">
        <div className="case-hero-image"><img src={project.image} alt={`${project.title} game artwork`} fetchPriority="high"/></div>
        <div className="case-hero-copy"><p className="eyebrow">SELECTED WORK / 0{index + 1} / {project.status}</p><h1 id="case-title">{project.title}<span>.</span></h1><p>{project.thesis}</p><div className="actions"><a className="button primary" href={project.link} target="_blank" rel="noreferrer">Game page <ExternalLink size={15}/></a><a className="button secondary" href="#case-gameplay"><Play size={16}/> Watch trailer</a></div></div>
      </section>
      <div className="case-metadata" aria-label="Project facts"><div><span>MY ROLE</span><strong>{project.role}</strong></div><div><span>PROJECT TYPE</span><strong>{project.context}</strong></div><div><span>STACK</span><strong>Unity / C#</strong></div><div><span>STATUS</span><strong>{project.status}</strong></div></div>
      <section id="case-overview" className="section case-overview"><p className="eyebrow">PROJECT OVERVIEW</p><h2>About the game<span>.</span></h2><p className="case-lead">{project.description}</p><div className="tags">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div></section>
      <section className="section case-systems"><p className="eyebrow">DESIGN & DEVELOPMENT FOCUS</p><h2>{project.focus}<span>.</span></h2><div className="case-aspects">{project.aspects.map((aspect,i) => <article key={aspect.title}><span className="eyebrow">0{i+1} / FOCUS AREA</span><h3>{aspect.title}</h3><p>{aspect.text}</p></article>)}</div></section>
      <section id="case-gameplay" className="section case-gameplay"><p className="eyebrow">GAMEPLAY FOOTAGE</p><h2>See it in action<span>.</span></h2><video controls playsInline preload="none" poster={project.image} src={project.video} aria-label={`${project.title} gameplay trailer`}/><p className="case-caption">{project.title} — project trailer</p></section>
      <section className="section case-next"><p className="eyebrow">MORE SELECTED WORK</p><a href={`?project=${next.slug}`}><div><span>Next project</span><h2>{next.title}<span>.</span></h2></div><img src={next.image} alt="" loading="lazy"/></a><div className="actions"><a className="button secondary" href="./#work"><ArrowLeft size={16}/> All projects</a></div></section>
    </main><footer className="footer"><span>© {new Date().getFullYear()} Lorenzo Dick Schadeck</span><a href="./#contact">Get in touch</a></footer>
  </div>;
}
export default function Portfolio() {
  const project = projects.find(item => item.slug === new URLSearchParams(window.location.search).get('project'));
  return project ? <CaseStudy project={project}/> : <Home/>;
}
function Home() {
  const [menu, setMenu] = useState(false);
  const [debug, setDebug] = useState(false);
  const [trailer, setTrailer] = useState(null);
  const dialog = useRef(null);
  const trigger = useRef(null);
  function openTrailer(project, event) { trigger.current = event.currentTarget; setTrailer(project); dialog.current.showModal(); }
  function closeTrailer() { setTrailer(null); trigger.current?.focus(); }
  function moveLight(event) {
    const bounds = event.currentTarget.getBoundingClientRect();
    const x = event.clientX - bounds.left;
    const y = event.clientY - bounds.top;
    event.currentTarget.style.setProperty('--mx', `${x}px`);
    event.currentTarget.style.setProperty('--my', `${y}px`);
    event.currentTarget.style.setProperty('--tilt-x', `${(y / bounds.height - .5) * -16}deg`);
    event.currentTarget.style.setProperty('--tilt-y', `${(x / bounds.width - .5) * 22}deg`);
  }
  return <div className={`portfolio ${debug ? 'debug-view' : ''}`}>
    <a className="skip" href="#work">Skip to projects</a>
    <header className="topbar"><a className="wordmark" href="#home">LS<span>.</span></a><button className="mobile-menu" aria-label={menu ? 'Close menu' : 'Open menu'} aria-expanded={menu} onClick={() => setMenu(!menu)}>{menu ? <X /> : <Menu />}</button><nav className={menu ? 'nav-links open' : 'nav-links'} aria-label="Main navigation">{nav.map(([id, label]) => <a key={id} href={`#${id}`} onClick={() => setMenu(false)}>{label}</a>)}</nav><button className="debug-toggle" aria-label="Debug view" aria-pressed={debug} onClick={() => setDebug(!debug)}><Crosshair size={16}/><span>Debug view</span><i/></button></header>
    <main>
      <section id="home" className="hero" onPointerMove={moveLight} onPointerLeave={event => { event.currentTarget.style.setProperty('--tilt-x', '0deg'); event.currentTarget.style.setProperty('--tilt-y', '0deg'); }}>
        <div className="hero-art" aria-hidden="true"><div className="orbit orbit-a"/><div className="orbit orbit-b"/><div className="orbit orbit-c"/><div className="core"><Cpu size={72} strokeWidth={.8}/></div><span className="axis axis-x">X / 01</span><span className="axis axis-y">Y / 02</span><span className="axis axis-z">Z / 03</span></div>
        <div className="hero-copy"><p className="eyebrow">LORENZO SCHADECK / GAME DEVELOPER</p><h1>Engineering<br/>the <em>playable.</em></h1><p className="hero-description">Gameplay programmer working at the intersection of real-time systems, interactive mechanics and game development.</p><div className="actions"><a className="button primary" href="#work">Explore my work</a><a className="button secondary" href="#runtime">RUNTIME. Lab</a></div><div className="stack">UNITY <b>+</b> C# <b>+</b> GAMEPLAY SYSTEMS</div></div>
        <div className="hero-footer"><span>PORTFOLIO / GAMEPLAY ENGINEERING</span><span>SCROLL TO EXPLORE</span></div>
      </section>
      <section id="work" className="section work">
        <Reveal className="section-heading"><p className="eyebrow">SELECTED WORK</p><h2>Games in focus<span>.</span></h2><p>Interactive experiences built with Unity and C#.</p></Reveal>
        <div className="projects">{projects.map((project, index) => <Reveal key={project.title} className={`project ${index === 0 ? 'featured' : ''}`}>
          <div className="project-image"><img src={project.image} alt={`${project.title} game artwork`} loading={index === 0 ? 'eager' : 'lazy'}/><span className="project-status">{project.status}</span><span className="project-index">PROJECT / 0{index + 1}</span></div>
          <div className="project-copy"><p className="eyebrow">{project.role}</p><h3>{project.title}</h3><p>{project.description}</p>
            <dl className="project-facts"><div><dt>Context</dt><dd>{project.context}</dd></div><div><dt>Project focus</dt><dd>{project.focus}</dd></div></dl>
            <div className="tags">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div><div className="actions"><a className="button primary" href={`?project=${project.slug}`}>View project</a><a className="button secondary" href={project.link} target="_blank" rel="noreferrer">Game page</a><button className="button secondary" onClick={e => openTrailer(project,e)}><Play size={15}/> Trailer</button></div>
          </div></Reveal>)}</div>
      </section>
      <section id="systems" className="section systems">
        <Reveal className="systems-heading"><div><p className="eyebrow">CODE / UNITY COMPONENTS</p><h2>Systems in code<span>.</span></h2></div><p>Explore standalone Unity and C# systems, with implementation details and the original repositories.</p></Reveal>
        <div className="system-grid">{systems.map(({title,category,icon:Icon,repo,description,flow,detail}) => <Reveal key={repo} className="system-card">
          <div className="system-top"><span className="system-icon"><Icon size={24} strokeWidth={1.5}/></span><span className="system-repo-tag"><Github size={13}/> C# / SOURCE</span></div>
          <p className="eyebrow">{category}</p><h3>{title}</h3><p className="system-description">{description}</p>
          <ol className="system-flow" aria-label={`${title} logic flow`}>{flow.map(step => <li key={step}>{step}</li>)}</ol>
          <div className="system-bottom"><span>{detail}</span><a href={`https://github.com/LorenzoSchadeck/${repo}`} target="_blank" rel="noreferrer" className="system-link">Source code <ExternalLink size={14}/></a></div>
        </Reveal>)}</div>
      </section>
      <section id="runtime" className="section runtime">
        <Reveal className="runtime-heading"><div><p className="eyebrow">TECHNICAL LAB / IN PREPARATION</p><h2>RUNTIME<span>.</span></h2></div><p>A collection of gameplay systems, technical experiments and real-time simulations. Built to be explored, not just watched.</p></Reveal>
        <p className="lab-note"><Activity size={16}/> Planned experiments · Unity WebGL builds are not available yet.</p>
        <div className="experiments">{experiments.map(({id,title,focus,description,icon:Icon,controls,debug,buildUrl}) => <Reveal key={id} className="experiment">
          <div className={`experiment-visual exp-${id}`}><span>EXP / {id}</span><Icon size={74} strokeWidth={.85}/><span>{buildUrl ? 'READY' : 'PLANNED'}</span></div>
          <div className="experiment-body"><p className="eyebrow">{focus}</p><h3>{title}</h3><p>{description}</p>
            <details className="experiment-details"><summary>Experiment plan <ChevronDown size={16}/></summary><div><p className="eyebrow">Planned controls</p><ul>{controls.map(control => <li key={control}>{control}</li>)}</ul><p className="eyebrow">Planned debug visualization</p><p>{debug}</p></div></details>
            {buildUrl ? <a className="button primary" href={buildUrl}>Launch experiment</a> : <span className="planned">BUILD PENDING</span>}
          </div></Reveal>)}</div>
      </section>
      <section id="about" className="section about"><Reveal className="about-layout"><img src={profilePic} alt="Lorenzo Schadeck" loading="lazy"/><div><p className="eyebrow">ABOUT ME</p><h2>Hi, I'm Lorenzo<span>.</span></h2><p>I'm a game developer focused on gameplay programming, building functional mechanics and contributing to interactive experiences. I enjoy exploring how technical systems shape the way games feel to play.</p><p>My work spans independent games, horror experiences and game jams, with Unity and C# at the core.</p><div className="tags">{['Unity','C#','.NET','Gameplay programming','Game design','Git'].map(skill => <span key={skill}>{skill}</span>)}</div></div></Reveal></section>
      <section id="contact" className="section contact"><Reveal><p className="eyebrow">LET'S CONNECT</p><h2>Let's build<br/>something<span>.</span></h2><div className="actions"><a className="button primary" href="mailto:lorenzo.schadeck@gmail.com"><Mail size={18}/> Email me</a><a className="button secondary" href="https://www.linkedin.com/in/lorenzoschadeck/" target="_blank" rel="noreferrer"><Linkedin size={18}/> LinkedIn</a><a className="button secondary" href="https://github.com/LorenzoSchadeck" target="_blank" rel="noreferrer"><Github size={18}/> GitHub</a></div></Reveal></section>
    </main><footer className="footer"><span>© {new Date().getFullYear()} Lorenzo Dick Schadeck</span><a href="#home">Back to top</a></footer>
    {debug && <DebugHUD/>}
    <dialog ref={dialog} onClose={closeTrailer} className="trailer-dialog" aria-labelledby="trailer-title"><div className="dialog-top"><h2 id="trailer-title">{trailer?.title} — Trailer</h2><button aria-label="Close trailer" onClick={() => dialog.current.close()}><X/></button></div>{trailer && <video key={trailer.title} controls autoPlay playsInline src={trailer.video}/>}</dialog>
  </div>;
}
