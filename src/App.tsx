import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion'
import { ArrowUpRight, Boxes, ChevronRight, Code2, Database, GitFork, Layers3, Link, Menu, Rocket, ShieldCheck, X, Zap } from 'lucide-react'
import { portfolio, ProjectItem as Project } from './data/portfolio'
import HeroBackground from './HeroBackground'

const nav = ['Home', 'About', 'Experience', 'Projects', 'Skills', 'Contact']
const capabilities = [
  [Layers3, 'Clean Architecture', 'Clear, maintainable feature boundaries.'], [Zap, 'Performance Focused', 'Thoughtful rendering and data handling.'], [Boxes, 'State Management', 'Predictable states for dependable UI.'], [Database, 'Backend Integration', 'Reliable APIs and Firebase services.'], [ShieldCheck, 'Testing & CI/CD', 'Confidence in every release.'], [Code2, 'Caching & Storage', 'Fast, offline-aware app experiences.'],
] as const
const skillCategories = [
  { title: 'Languages',              tags: ['Dart', 'Kotlin', 'Java', 'C', 'PHP', 'Laravel (Basics)', 'HTML', 'CSS', 'SQL'] },
  { title: 'Core Concepts',          tags: ['Data Structures', 'Algorithms', 'OOP'] },
  { title: 'Frameworks',             tags: ['Flutter', 'Jetpack Compose', 'Flutter Hooks'] },
  { title: 'State Management',       tags: ['Bloc', 'Riverpod', 'Provider', 'GetX'] },
  { title: 'Backend & Networking',   tags: ['Firebase', 'Supabase', 'RESTful APIs (Dio, http)', 'WebSockets', 'Socket.IO'] },
  { title: 'Storage & Caching',      tags: ['Sqflite', 'Hive', 'Isar', 'Shared Preferences', 'Secure Storage'] },
  { title: 'Architecture',           tags: ['Clean Architecture', 'SOLID Principles', 'MVVM', 'Design Patterns'] },
  { title: 'Testing',                tags: ['Unit Testing (Flutter Test)', 'Widget Testing', 'Mockito', 'Mocktail'] },
  { title: 'DevOps & CI/CD',         tags: ['Git', 'GitHub', 'Bitbucket', 'GitHub Actions', 'Fastlane', 'Firebase App Distribution', 'Crashlytics', 'Codemagic', 'Docker'] },
  { title: 'UI/UX Implementation',   tags: ['Responsive Design', 'Lottie', 'Rive', 'Custom Painter'] },
  { title: 'Tools',                  tags: ['Android Studio', 'VS Code', 'Jira', 'Figma', 'Stitch', 'Claude Design', 'Postman', 'Slack'] },
  { title: 'AI Agents',              tags: ['Antigravity', 'Claude Code', 'Codex', 'OpenCode', 'Cursor', 'Copilot'] },
] as const
const techStack = [
  { name: 'Flutter',           Icon: Layers3,     tone: 'cyan'  },
  { name: 'Dart',              Icon: Code2,        tone: 'amber' },
  { name: 'Firebase',          Icon: Database,     tone: 'cyan'  },
  { name: 'Bloc / Cubit',      Icon: Boxes,        tone: 'amber' },
  { name: 'Riverpod',          Icon: Boxes,        tone: 'cyan'  },
  { name: 'GetX',              Icon: Zap,          tone: 'amber' },
  { name: 'REST APIs',         Icon: ArrowUpRight, tone: 'cyan'  },
  { name: 'Clean Architecture',Icon: Layers3,      tone: 'amber' },
  { name: 'MVVM',              Icon: Layers3,      tone: 'cyan'  },
  { name: 'Hive',              Icon: Database,     tone: 'amber' },
  { name: 'SQFlite',           Icon: Database,     tone: 'cyan'  },
  { name: 'Git',               Icon: GitFork,      tone: 'amber' },
  { name: 'CI/CD',             Icon: Rocket,       tone: 'cyan'  },
  { name: 'Fastlane',          Icon: Rocket,       tone: 'amber' },
  { name: 'Kotlin',            Icon: Code2,        tone: 'cyan'  },
  { name: 'Jetpack Compose',   Icon: Layers3,      tone: 'amber' },
  { name: 'WebSockets',        Icon: Zap,          tone: 'cyan'  },
  { name: 'Socket.IO',         Icon: Zap,          tone: 'amber' },
  { name: 'Lottie',            Icon: Zap,          tone: 'cyan'  },
  { name: 'Rive',              Icon: Zap,          tone: 'amber' },
  { name: 'Figma',             Icon: Code2,        tone: 'cyan'  },
  { name: 'GitHub Actions',    Icon: GitFork,      tone: 'amber' },
  { name: 'Crashlytics',       Icon: ShieldCheck,  tone: 'cyan'  },
  { name: 'Codemagic',         Icon: Rocket,       tone: 'amber' },
  { name: 'Unit Testing',      Icon: ShieldCheck,  tone: 'cyan'  },
]
function Reveal({children, delay=0, className='', style={}}:{children:React.ReactNode;delay?:number;className?:string;style?:React.CSSProperties}){const reduced=useReducedMotion();return <motion.div className={className} style={style} initial={{opacity:0,y:reduced?0:35,filter:reduced?'none':'blur(7px)'}} whileInView={{opacity:1,y:0,filter:'blur(0px)'}} viewport={{once:true,margin:'-65px'}} transition={{duration:reduced?.2:.65,delay,ease:[.16,1,.3,1]}}>{children}</motion.div>}
const portraitParticles = Array.from({ length: 15 }, (_, i) => ({
  id: i,
  size: Math.random() * 3 + 1.5,
  x: Math.random() * 100,
  y: Math.random() * 100,
  duration: Math.random() * 4 + 4,
  delay: Math.random() * 2,
}));

const getAssetUrl = (path: string) => {
  if (!path) return '';
  if (path.startsWith('http') || path.startsWith('data:')) return path;
  return `${import.meta.env.BASE_URL}${path.replace(/^\//, '')}`;
};

function Cursor(){const [mode,setMode]=useState('');const x=useSpring(useMotionValue(-100),{stiffness:350,damping:26}),y=useSpring(useMotionValue(-100),{stiffness:350,damping:26});const reduced=useReducedMotion();useEffect(()=>{if(reduced||matchMedia('(pointer:coarse)').matches)return;const h=(e:PointerEvent)=>{x.set(e.clientX);y.set(e.clientY);const t=e.target as HTMLElement;setMode(t.closest('.hero-portrait-interactive')?'about-me':t.closest('.nav-item')?'nav-hover':t.closest('.nav-social-btn')?'open':t.closest('.nav-cta-btn')?'contact':t.closest('.phone, .hero-phone-img')?'explore':t.closest('.project')?'view':t.closest('a,button')?'active':'')};addEventListener('pointermove',h);return()=>removeEventListener('pointermove',h)},[reduced,x,y]);if(reduced)return null;return <motion.div className={'cursor '+mode} style={{x,y}}><i/>{mode&&<span>{mode==='view'?'VIEW':mode==='explore'?'EXPLORE':mode==='open'?'OPEN':mode==='contact'?'CONTACT':mode==='about-me'?'ABOUT ME':''}</span>}</motion.div>}
function Button({href,children,secondary=false}:{href:string;children:React.ReactNode;secondary?:boolean}){return <a className={'button '+(secondary?'secondary':'')} href={href} target={(href.startsWith('http')||href.endsWith('.pdf'))?'_blank':undefined} rel="noreferrer">{children}<ArrowUpRight size={16}/></a>}
function Phone({project,kind='project',image}:{project:Project;kind?:'hero-a'|'hero-b'|'hero-c'|'project';image?:string}){const reduce=useReducedMotion();const mx=useMotionValue(0),my=useMotionValue(0);const ry=useSpring(useTransform(mx,[-.5,.5],[reduce?0:-5,reduce?0:5]),{damping:18}),rx=useSpring(useTransform(my,[-.5,.5],[reduce?0:4,reduce?0:-4]),{damping:18});return <motion.div className={'phone '+kind+(image?' has-image':'')} style={{rotateX:rx,rotateY:ry}} animate={reduce?{}:{y:[0,-7,0]}} whileHover={reduce?{}:{scale:1.045}} transition={{duration:kind==='hero-b'?5.4:4.7,repeat:Infinity,ease:'easeInOut'}} onPointerMove={e=>{const r=e.currentTarget.getBoundingClientRect();mx.set((e.clientX-r.left)/r.width-.5);my.set((e.clientY-r.top)/r.height-.5)}} onPointerLeave={()=>{mx.set(0);my.set(0)}}><div className="dynamic-island"/>{image?<img className="phone-image" src={getAssetUrl(image)} alt={`${project.name} app screenshot`}/>:<div className="phone-screen" style={{'--project':project.color} as React.CSSProperties}><div className="screen-status"><span>9:41</span><span>•••</span></div><div className="app-icon">{project.image?<img src={getAssetUrl(project.image)} alt={project.name} style={{width:'100%',height:'100%',objectFit:'cover',borderRadius:'inherit'}}/>:project.name.split(' ').map(x=>x[0]).join('').slice(0,2)}</div><b>{project.name}</b><small>{project.type.split(' ')[0]} experience</small><div className="screen-chart"><i/><i/><i/></div><div className="screen-lines"><i/><i/><i/></div><div className="screen-nav"><i/><i/><i/></div></div>}</motion.div>}
function Modal({project,close}:{project:Project;close:()=>void}){useEffect(()=>{const h=(e:KeyboardEvent)=>e.key==='Escape'&&close();addEventListener('keydown',h);return()=>removeEventListener('keydown',h)},[close]);return <motion.div className="modal-backdrop" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} onMouseDown={close}><motion.article className="modal" initial={{opacity:0,y:25,scale:.98}} animate={{opacity:1,y:0,scale:1}} exit={{opacity:0,y:14}} onMouseDown={e=>e.stopPropagation()}><button className="close" onClick={close} aria-label="Close project"><X/></button><Phone project={project}/><div><p className="eyebrow">{project.type}</p><h2>{project.name}</h2><p>{project.description}</p><strong>Role · {project.role}</strong><h3>Technology</h3><div className="tags">{project.tech.map(x=><span key={x}>{x}</span>)}</div><h3>Key features</h3><ul>{project.features.map(x=><li key={x}>{x}</li>)}</ul></div></motion.article></motion.div>}
function Section({id,label,title,children}:{id:string;label:string;title:React.ReactNode;children:React.ReactNode}){return <section id={id} className="section wrap"><Reveal><p className="eyebrow section-label">{label}</p><h2>{title}</h2></Reveal>{children}</section>}
function MagneticButton({ href, children, onMouseEnter, onMouseLeave }:{ href:string; children:React.ReactNode; onMouseEnter?:()=>void; onMouseLeave?:()=>void }) {
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const springX = useSpring(mx, { stiffness: 150, damping: 15 });
  const springY = useSpring(my, { stiffness: 150, damping: 15 });
  const handlePointerMove = (e: React.PointerEvent<HTMLAnchorElement>) => {
    if (matchMedia('(pointer:coarse)').matches) return;
    const r = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - (r.left + r.width / 2);
    const y = e.clientY - (r.top + r.height / 2);
    const limit = 8;
    const dist = Math.hypot(x, y);
    if (dist < 80) {
      mx.set((x / 80) * limit);
      my.set((y / 80) * limit);
    } else {
      mx.set(0);
      my.set(0);
    }
  };
  const handlePointerLeave = () => {
    mx.set(0);
    my.set(0);
    if (onMouseLeave) onMouseLeave();
  };
  return (
    <motion.a
      href={href}
      className="nav-cta-btn"
      style={{ x: springX, y: springY }}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      onMouseEnter={onMouseEnter}
    >
      <span className="btn-bg" />
      <span className="btn-content">{children}</span>
    </motion.a>
  );
}

export default function App(){const[open,setOpen]=useState<Project|null>(null),[menu,setMenu]=useState(false),[active,setActive]=useState('Home');const[hoveredPhone,setHoveredPhone]=useState<string|null>(null);const[hoveredItem,setHoveredItem]=useState<string|null>(null);const[scrolled,setScrolled]=useState(false);const[githubHover,setGithubHover]=useState(false);const[linkedinHover,setLinkedinHover]=useState(false);const[ctaHovered,setCtaHovered]=useState(false);const progress=useSpring(useMotionValue(0),{damping:30});const reduced=useReducedMotion();const px=useMotionValue(0),py=useMotionValue(0);const springPx=useSpring(px,{stiffness:100,damping:20}),springPy=useSpring(py,{stiffness:100,damping:20});const achX=useTransform(springPx,[-0.5,0.5],[reduced?0:-18,reduced?0:18]);const achY=useTransform(springPy,[-0.5,0.5],[reduced?0:-12,reduced?0:12]);const cicX=useTransform(springPx,[-0.5,0.5],[reduced?0:12,reduced?0:-12]);const cicY=useTransform(springPy,[-0.5,0.5],[reduced?0:8,reduced?0:-8]);const cadX=useTransform(springPx,[-0.5,0.5],[reduced?0:18,reduced?0:-18]);const cadY=useTransform(springPy,[-0.5,0.5],[reduced?0:-15,reduced?0:15]);const portX = useTransform(springPx, [-0.5, 0.5], [reduced ? 0 : -14, reduced ? 0 : 14]);
const portY = useTransform(springPy, [-0.5, 0.5], [reduced ? 0 : -14, reduced ? 0 : 14]);

const handlePointerMove=(e:React.PointerEvent<HTMLDivElement>)=>{if(reduced||matchMedia('(pointer:coarse)').matches)return;const r=e.currentTarget.getBoundingClientRect();px.set((e.clientX-r.left)/r.width-0.5);py.set((e.clientY-r.top)/r.height-0.5)};const handlePointerLeave=()=>{px.set(0);py.set(0)};useEffect(()=>{const f=()=>{progress.set(scrollY/Math.max(1,document.body.scrollHeight-innerHeight));setScrolled(scrollY > 50);let current='Home';nav.slice(1).forEach(x=>{if(document.getElementById(x.toLowerCase())?.getBoundingClientRect().top!<150)current=x});setActive(current)};f();addEventListener('scroll',f,{passive:true});return()=>removeEventListener('scroll',f)},[progress]);return <><Cursor/><div className="background"/><motion.div className="progress-top" style={{scaleX:progress}}/><aside className="side-progress"><span>SCROLL</span><div><motion.i style={{scaleY:progress}}/></div></aside><motion.header className={scrolled?'scrolled':''}><a href="#home" className="brand"><div className="brand-avatar-container"><img src={getAssetUrl("/images/personal_images.jpeg")} alt="Ahmed Belal" className="brand-avatar" /></div>Ahmed <span className="logo-belal">Belal<span className="logo-dot">.</span></span></a><nav className="desktop-nav" onMouseLeave={()=>setHoveredItem(null)}><AnimatePresence>{nav.map(x=>{const isHovered=hoveredItem===x;const isActive=active===x;return <a key={x} href={'#'+x.toLowerCase()} className={`nav-item ${isActive?'active':''}`} onMouseEnter={()=>setHoveredItem(x)}>{isHovered&&<motion.div className="nav-hover-bg" layoutId="nav-hover" transition={{type:'spring',stiffness:350,damping:30}}/>}{isActive&&<motion.div className="nav-active-bg" layoutId="nav-active" transition={{type:'spring',stiffness:350,damping:30}}/>}<span className="nav-text">{x}</span></a>})}</AnimatePresence></nav><div className="header-actions"><div className="nav-socials"><div className="nav-social-wrap"><a href={portfolio.social.github} aria-label="GitHub" className="nav-social-btn" onMouseEnter={()=>setGithubHover(true)} onMouseLeave={()=>setGithubHover(false)} target="_blank" rel="noreferrer"><motion.div animate={githubHover?{y:-2,scale:1.05}:{y:0,scale:1}}><GitFork size={15}/></motion.div></a><AnimatePresence>{githubHover&&<motion.span className="nav-tooltip" initial={{opacity:0,y:5}} animate={{opacity:1,y:0}} exit={{opacity:0,y:5}}>GitHub</motion.span>}</AnimatePresence></div><div className="nav-social-wrap"><a href={portfolio.social.linkedin} aria-label="LinkedIn" className="nav-social-btn" onMouseEnter={()=>setLinkedinHover(true)} onMouseLeave={()=>setLinkedinHover(false)} target="_blank" rel="noreferrer"><motion.div animate={linkedinHover?{y:-2,scale:1.05}:{y:0,scale:1}}><Link size={15}/></motion.div></a><AnimatePresence>{linkedinHover&&<motion.span className="nav-tooltip" initial={{opacity:0,y:5}} animate={{opacity:1,y:0}} exit={{opacity:0,y:5}}>LinkedIn</motion.span>}</AnimatePresence></div></div><MagneticButton href="#contact" onMouseEnter={()=>setCtaHovered(true)} onMouseLeave={()=>setCtaHovered(false)}><span className="cta-inner">{ctaHovered?'Get in Touch':"Let's Talk"}<motion.span animate={ctaHovered?{x:3,y:-3}:{x:0,y:0}} style={{display:'inline-flex',marginLeft:'5px'}}><ArrowUpRight size={14}/></motion.span></span></MagneticButton><button onClick={()=>setMenu(!menu)} aria-label="Toggle menu" className={`menu-trigger ${menu?'open':''}`}><span className="trigger-line top"/><span className="trigger-line bottom"/></button></div></motion.header><AnimatePresence>{menu&&<motion.div className="mobile-overlay-menu" initial={{opacity:0,backdropFilter:'blur(0px)'}} animate={{opacity:1,backdropFilter:'blur(20px)'}} exit={{opacity:0,backdropFilter:'blur(0px)'}}><motion.nav initial="hidden" animate="visible" exit="hidden" variants={{visible:{transition:{staggerChildren:0.08}},hidden:{transition:{staggerChildren:0.05,staggerDirection:-1}}}}>{nav.map(x=><motion.div key={x} variants={{hidden:{opacity:0,y:20},visible:{opacity:1,y:0}}} transition={{duration:0.4,ease:'easeOut'}}><a href={'#'+x.toLowerCase()} onClick={()=>setMenu(false)} className={`mobile-menu-item ${active===x?'active':''}`}><span className="mobile-item-num">0{nav.indexOf(x)+1}</span>{x}<ChevronRight size={18}/></a></motion.div>)}</motion.nav></motion.div>}</AnimatePresence><main id="home">
<section className="hero wrap"><HeroBackground hoveredPhone={hoveredPhone}/><Reveal><p className="eyebrow">Flutter Developer · Egypt</p><h1>Ahmed<br/>Belal<span>.</span></h1><p className="role">Flutter Developer</p><p className="hero-statement">Building production-ready<br/><em>mobile experiences.</em></p><p className="muted">{portfolio.hero.intro}</p><div className="actions"><Button href="#projects">View Projects</Button><Button secondary href={getAssetUrl("/Ahmed_Belal_(Flutter_Developer).pdf")}>Download CV</Button><Button secondary href={portfolio.social.github}>GitHub</Button></div><div style={{ marginTop: '24px' }}><a href="mailto:ahmedbelal1.exe@gmail.com" className="hero-email-link"><span className="email-pulse-dot" />ahmedbelal1.exe@gmail.com</a></div></Reveal><div className="hero-portrait-container" onPointerMove={handlePointerMove} onPointerLeave={handlePointerLeave}><div className="orbit-ring-container"><div className="orbit-ring ring-1" /><div className="orbit-ring ring-2" /></div><div className="portrait-particles">{portraitParticles.map(p=><motion.div key={p.id} className="portrait-particle" style={{width:p.size,height:p.size,left:`${p.x}%`,top:`${p.y}%`}} animate={{y:[0,-25,0],x:[0,12,0],opacity:[0.15,0.65,0.15]}} transition={{duration:p.duration,repeat:Infinity,delay:p.delay,ease:'easeInOut'}}/>)}</div><motion.div className="hero-portrait-frame hero-portrait-interactive" style={{ x: portX, y: portY }} animate={reduced ? {} : { y: [-6, 6, -6] }} transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}><div className="portrait-tech-borders" /><img className="hero-portrait-img" src={getAssetUrl("/images/personal_images.jpeg")} alt="Ahmed Belal portrait" /></motion.div><div className="portrait-glow" /></div></section>
<Section id="about" label="01 · About Me" title={<>Building apps that <em>make an impact.</em></>}><div className="about-grid"><Reveal delay={.1}><p>{portfolio.about}</p><p className="muted">Focused on polished Flutter products that balance dependable engineering with intuitive, responsive mobile interfaces.</p></Reveal><div className="capabilities">{capabilities.map(([Icon,title,text],i)=><Reveal delay={i*.07} key={title}><article><Icon/><h3>{title}</h3><p>{text}</p></article></Reveal>)}</div></div></Section>
<Section id="experience" label="02 · Experience" title={<>Where I've <em>worked.</em></>}>
  <div className="timeline-wrapper">
    {/* Vertical glowing line */}
    <div className="timeline-line">
      <motion.div
        className="timeline-line-fill"
        initial={{ scaleY: 0 }}
        whileInView={{ scaleY: 1 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 2.2, ease: [0.16, 1, 0.3, 1] }}
      />
    </div>
    {/* PRESENT top indicator */}
    <motion.div
      className="timeline-present-tag"
      initial={{ opacity: 0, x: -24 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.8 }}
      transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
    >
      <span className="timeline-present-dot" />
      PRESENT
    </motion.div>
    {portfolio.experience.map((exp, i) => (
      <motion.div
        key={i}
        className="timeline-item"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-120px', amount: 0.15 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      >
        {/* Node dot */}
        <motion.div
          className="timeline-node"
          initial={{ scale: 0, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true, margin: '-120px', amount: 0.15 }}
          transition={{ duration: 0.45, delay: 0.18, type: 'spring', stiffness: 280, damping: 18 }}
        >
          <div className="timeline-node-inner" />
        </motion.div>
        {/* Card */}
        <motion.div
          className="timeline-card"
          initial={{ opacity: 0, x: -32, scale: 0.97 }}
          whileInView={{ opacity: 1, x: 0, scale: 1 }}
          viewport={{ once: true, margin: '-120px', amount: 0.15 }}
          transition={{ duration: 0.65, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="timeline-card-header">
            <div className="timeline-card-meta">
              <span className="timeline-date">{exp.dates}</span>
              <div className="timeline-company-badge">
                <span className="timeline-company-dot" />
                {exp.company}
              </div>
            </div>
            <div className="timeline-index">0{i + 1}</div>
          </div>
          <h3 className="timeline-title">{exp.title}</h3>
          <p className="timeline-desc">{exp.description}</p>
          <div className="timeline-card-footer">
            <span className="timeline-tag">Flutter</span>
            <span className="timeline-tag">Dart</span>
            <span className="timeline-tag">Mobile</span>
          </div>
        </motion.div>
      </motion.div>
    ))}
    {/* Bottom past indicator */}
    <motion.div
      className="timeline-past-tag"
      initial={{ opacity: 0, x: -24 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.8 }}
      transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
    >
      <span className="timeline-past-line" />
      CAREER START
    </motion.div>
  </div>
</Section>
<Section id="projects" label="03 · Featured Projects" title={<>Featured <em>projects.</em></>}>
  <p className="projects-subtitle muted">A showcase of mobile applications I've built using Flutter and modern development practices</p>
  <div className="proj-grid">
    {portfolio.projects.map((p, i) => (
      <Reveal delay={i * 0.05} key={p.id}>
        <article
          className="proj-card"
          onClick={() => setOpen(p)}
          tabIndex={0}
          role="button"
          onKeyDown={e => e.key === 'Enter' && setOpen(p)}
        >
          {/* App Icon */}
          <div
            className="proj-icon"
            style={{ background: p.iconBg, borderColor: p.color + '44' }}
          >
            {p.image
              ? <img src={getAssetUrl(p.image)} alt={p.name} className="proj-icon-img" />
              : <span className="proj-icon-text" style={{ color: (p as Project).color }}>{(p as Project).iconText}</span>
            }
          </div>

          {/* Info */}
          <h3 className="proj-name">{p.name}</h3>
          <p className="proj-desc">{p.description}</p>

          {/* Tech tags */}
          <div className="proj-tags">
            {p.tech.map(t => (
              <span key={t} className="proj-tag">{t}</span>
            ))}
          </div>

          {/* Store buttons */}
          <div className="proj-actions">
            {p.playStore
              ? <a href={p.playStore} target="_blank" rel="noreferrer" className="store-btn play" onClick={e => e.stopPropagation()}>▶ Play Store</a>
              : <span className="store-btn play disabled">▶ Play Store</span>
            }
            {p.appStore
              ? <a href={p.appStore} target="_blank" rel="noreferrer" className="store-btn apple" onClick={e => e.stopPropagation()}>⬛ App Store</a>
              : <span className="store-btn apple disabled">⬛ App Store</span>
            }
          </div>
        </article>
      </Reveal>
    ))}
  </div>
  <Reveal delay={0.3} className="proj-github-cta">
    <a href={portfolio.social.github} target="_blank" rel="noreferrer" className="proj-github-btn">
      <GitFork size={16} /> View All Projects on GitHub
    </a>
  </Reveal>
</Section>
<Section id="skills" label="04 · Technical Toolkit" title={<>Tech <em>Stack.</em></>}>
  <div className="skills-categories">
    {skillCategories.map((cat, i) => (
      <Reveal key={cat.title} delay={i * 0.06}>
        <div className="skill-cat-card">
          <h3 className="skill-cat-title">{cat.title}</h3>
          <div className="skill-cat-tags">
            {cat.tags.map(tag => (
              <span key={tag} className="skill-tag">{tag}</span>
            ))}
          </div>
        </div>
      </Reveal>
    ))}
  </div>
  {/* Animated marquee strip */}
  <Reveal delay={0.1} className="tech-shell" style={{ marginTop: '48px' }}>
    <div className="tech-marquee" aria-label="Technology stack">
      <div className="tech-track left">
        {[...techStack, ...techStack].map(({ name, Icon, tone }, i) => (
          <article className={tone} key={'a-' + i}><Icon /><span>{name}</span></article>
        ))}
      </div>
      <div className="tech-track right">
        {[...techStack.slice().reverse(), ...techStack.slice().reverse()].map(({ name, Icon, tone }, i) => (
          <article className={tone} key={'b-' + i}><Icon /><span>{name}</span></article>
        ))}
      </div>
    </div>
    <span className="tech-corner top">TECHNOLOGIES</span>
    <span className="tech-corner bottom">∞</span>
  </Reveal>
</Section>
<Reveal className="github-strip wrap"><GitFork/><div><p className="eyebrow">Open source</p><h2>Find the work behind the work.</h2><p>Explore my code, experiments, and ongoing work on GitHub.</p></div><Button href={portfolio.social.github}>GitHub profile</Button></Reveal>
<section id="contact" className="contact-section wrap">
  <Reveal>
    <p className="eyebrow" style={{textAlign:'center'}}>05 · Contact</p>
    <h2 className="contact-heading">Get In Touch</h2>
    <p className="contact-subheading muted">Ready to discuss your next Flutter project? Let's create something amazing together!</p>
  </Reveal>
  <div className="contact-grid">
    {/* Left column */}
    <Reveal delay={0.1} className="contact-left">
      <h3 className="contact-left-title">Let's Connect</h3>
      <p className="contact-left-text muted">I'm always open to discussing new opportunities, interesting projects, or just having a chat about Flutter development. Feel free to reach out!</p>
      <div className="contact-info-cards">
        <a href="mailto:ahmedbelal1.exe@gmail.com" className="contact-info-card">
          <div className="contact-info-icon">✉</div>
          <div>
            <strong>Email</strong>
            <span>ahmedbelal1.exe@gmail.com</span>
          </div>
        </a>
        <a href="tel:+201155137512" className="contact-info-card">
          <div className="contact-info-icon">📞</div>
          <div>
            <strong>Phone</strong>
            <span>+20 115 513 7512</span>
          </div>
        </a>
        <div className="contact-info-card">
          <div className="contact-info-icon">📍</div>
          <div>
            <strong>Location</strong>
            <span>Cairo, Egypt</span>
          </div>
        </div>
      </div>
      <div className="contact-socials">
        <a href={portfolio.social.linkedin} target="_blank" rel="noreferrer" className="contact-social-btn primary">
          <Link size={15}/> LinkedIn
        </a>
        <a href={portfolio.social.github} target="_blank" rel="noreferrer" className="contact-social-btn secondary">
          <GitFork size={15}/> GitHub
        </a>
      </div>
    </Reveal>
    {/* Right column — message form */}
    <Reveal delay={0.2} className="contact-form-card">
      <h3 className="contact-form-title">Send a Message</h3>
      <p className="muted" style={{fontSize:'13px',marginBottom:'22px'}}>Fill out the form below and I'll get back to you within 24 hours.</p>
      <form
        className="contact-form"
        onSubmit={e => {
          e.preventDefault();
          const fd = new FormData(e.currentTarget);
          const name = fd.get('name') as string;
          const email = fd.get('email') as string;
          const subjectVal = fd.get('subject') as string || 'Portfolio Contact';
          const message = fd.get('message') as string;
          const subject = encodeURIComponent(`${subjectVal} (from ${name})`);
          const body = encodeURIComponent(`From: ${name} <${email}>\n\nMessage:\n${message}`);
          window.location.href = `mailto:ahmedbelal1.exe@gmail.com?subject=${subject}&body=${body}`;
        }}
      >
        <div className="contact-form-row">
          <div className="contact-form-group">
            <label htmlFor="cf-name">Name <span className="required">*</span></label>
            <input id="cf-name" name="name" type="text" placeholder="Your name" required />
          </div>
          <div className="contact-form-group">
            <label htmlFor="cf-email">Email <span className="required">*</span></label>
            <input id="cf-email" name="email" type="email" placeholder="your.email@example.com" required />
          </div>
        </div>
        <div className="contact-form-group">
          <label htmlFor="cf-subject">Subject</label>
          <input id="cf-subject" name="subject" type="text" placeholder="Project inquiry, collaboration, etc." />
        </div>
        <div className="contact-form-group">
          <label htmlFor="cf-message">Message <span className="required">*</span></label>
          <textarea id="cf-message" name="message" placeholder="Tell me about your project or how I can help..." rows={5} required />
        </div>
        <button type="submit" className="contact-send-btn">
          ➤ Send Message
        </button>
      </form>
    </Reveal>
  </div>
</section></main><footer className="wrap"><span>Ahmed Belal · Flutter Developer</span><span>© {new Date().getFullYear()} Ahmed Belal</span></footer><AnimatePresence>{open&&<Modal project={open} close={()=>setOpen(null)}/>}</AnimatePresence></>}
