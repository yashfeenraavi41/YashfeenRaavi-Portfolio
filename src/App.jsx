import React, { Suspense, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Environment, ContactShadows } from '@react-three/drei';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown, ArrowUpRight, ArrowRight, Github, Linkedin, Mail, Menu, X, MoveUpRight, Sparkles, Database, Cloud, Code2, BrainCircuit, Palette, Layers3, ExternalLink } from 'lucide-react';
import * as THREE from 'three';

const nav = [
  ['About', '#about'], ['Expertise', '#expertise'], ['Projects', '#projects'], ['Journey', '#journey']
];

function OrbitalCore() {
  const group = useRef();
  const particles = useMemo(() => Array.from({length: 34}, (_, i) => {
    const phi = Math.acos(-1 + (2 * i) / 34);
    const theta = Math.sqrt(34 * Math.PI) * phi;
    return [Math.cos(theta) * Math.sin(phi) * 1.48, Math.cos(phi) * 1.48, Math.sin(theta) * Math.sin(phi) * 1.48];
  }), []);
  useFrame((state, delta) => {
    if (group.current) {
      group.current.rotation.y += delta * 0.12;
      group.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.18) * 0.09;
    }
  });
  return <group ref={group}>
    <mesh>
      <icosahedronGeometry args={[1.04, 2]} />
      <meshStandardMaterial color="#3157d5" roughness={0.28} metalness={0.48} wireframe />
    </mesh>
    <mesh>
      <icosahedronGeometry args={[0.72, 1]} />
      <meshPhysicalMaterial color="#a9b9ff" roughness={0.16} metalness={0.35} transmission={0.22} transparent opacity={0.58} />
    </mesh>
    {particles.map((p, i) => <mesh key={i} position={p}>
      <sphereGeometry args={[i % 5 === 0 ? 0.045 : 0.022, 12, 12]} />
      <meshStandardMaterial color={i % 4 === 0 ? '#3157d5' : '#8ea4fa'} emissive="#294bc2" emissiveIntensity={0.35} />
    </mesh>)}
    {[1.34, 1.62].map((r, i) => <mesh key={r} rotation={[0.8 + i * 0.6, 0.3, 0.4]}>
      <torusGeometry args={[r, 0.003, 8, 180]} />
      <meshBasicMaterial color={i ? '#9ba8d4' : '#3157d5'} transparent opacity={0.55} />
    </mesh>)}
  </group>;
}

function HeroVisual() {
  return <div className="hero-visual">
    <div className="visual-topline"><span>AN INTERCONNECTED PRACTICE</span><span>01 / 04</span></div>
    <div className="canvas-wrap">
      <Canvas camera={{position:[0,0,5.2], fov:42}} dpr={[1,1.7]}>
        <ambientLight intensity={1.2} />
        <directionalLight position={[3,4,5]} intensity={2.2} color="#ffffff" />
        <pointLight position={[-3,-2,2]} intensity={3} color="#728eff" />
        <Suspense fallback={null}>
          <Float speed={1.1} rotationIntensity={0.12} floatIntensity={0.28}><OrbitalCore /></Float>
          <Environment preset="city" />
          <ContactShadows position={[0,-2.05,0]} opacity={0.22} scale={5} blur={2.5} />
        </Suspense>
      </Canvas>
      <div className="orbit-label label-data"><i /> DATA</div>
      <div className="orbit-label label-cloud"><i /> CLOUD</div>
      <div className="orbit-label label-build"><i /> BUILD</div>
      <div className="core-caption">SYSTEMS · IDEAS · EXECUTION</div>
    </div>
    <div className="visual-bottomline"><span>CURIOUS BY DEFAULT</span><span>DESIGNED TO CONNECT</span></div>
  </div>;
}

function SectionHeading({eyebrow, title, detail, number}) {
  return <div className="section-heading">
    <div className="section-number">{number} <span>—</span> {eyebrow}</div>
    <div className="heading-row"><h2>{title}</h2>{detail && <p>{detail}</p>}</div>
  </div>;
}

const competencies = [
  {icon:Database, name:'Data Engineering', desc:'Working with data movement, transformation, modelling and dependable workflows.', tags:['SQL','Python','ETL / ELT','Polars']},
  {icon:Cloud, name:'Cloud & Data Platforms', desc:'Building familiarity with cloud infrastructure and modern data platforms.', tags:['AWS','Snowflake','Databricks','S3']},
  {icon:Code2, name:'Software Development', desc:'Turning ideas into usable applications, APIs and thoughtful interfaces.', tags:['React','FastAPI','JavaScript','Git']},
  {icon:BrainCircuit, name:'AI & Machine Learning', desc:'Applying machine learning and intelligent systems to practical problems.', tags:['Scikit-learn','Model evaluation','Explainability','LLM interfaces']},
  {icon:Palette, name:'Creative Technology', desc:'Bringing a visual point of view to digital products and communication.', tags:['Visual design','Video editing','UI design','Storytelling']}
];

const projects = [
  {n:'01',type:'RESEARCH DATA PLATFORM',title:'ROSP',sub:'ResearchOS',desc:'A reproducible workspace for organizing datasets, tracking experiments and understanding the lineage behind research results.',tags:['Data Engineering','Experiment Tracking','FastAPI'],tone:'blue',mark:'R'},
  {n:'02',type:'COMPUTER VISION · CIVIC TECH',title:'TrafficGuard AI',sub:'Intelligent traffic violation inspection',desc:'An AI-assisted traffic inspection application combining visual detection, violation review and structured e-challan workflows.',tags:['Computer Vision','Python','Streamlit'],tone:'ink',mark:'T'},
  {n:'03',type:'MACHINE LEARNING · TRUST & SAFETY',title:'TrustWeb AI',sub:'Website risk assessment',desc:'A website assessment concept that evaluates technical and behavioural signals and makes risk indicators easier to interpret.',tags:['Machine Learning','FastAPI','Explainability'],tone:'sand',mark:'W'}
];

function ProjectArtwork({project}) {
  return <div className={'project-art '+project.tone}>
    <div className="art-grid" />
    {project.tone === 'blue' ? <div className="art-data">
      <div className="data-orbit orbit-one"/><div className="data-orbit orbit-two"/>
      <div className="data-node node-a"/><div className="data-node node-b"/><div className="data-node node-c"/>
      <div className="art-monogram">R<span>OS</span>P</div>
      <div className="art-chip">DATA LINEAGE <b>↗</b></div>
    </div> : project.tone === 'ink' ? <div className="traffic-art">
      <div className="traffic-ring ring-a"/><div className="traffic-ring ring-b"/>
      <div className="traffic-cross">+</div><div className="traffic-signal"><i/><i/><i/></div>
      <div className="traffic-word">INSPECT<span> / </span>UNDERSTAND</div>
    </div> : <div className="trust-art">
      <div className="trust-shield">✓</div><div className="trust-scan scan-a"/><div className="trust-scan scan-b"/>
      <span className="trust-status">SIGNAL ANALYSIS · ACTIVE</span>
    </div>}
    <span className="art-index">{project.n} / SELECTED WORK</span>
  </div>;
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const progress = useTransform(scrollYProgress, [0,1], ['0%','100%']);
  const closeMenu = () => setMenuOpen(false);
  return <div className="site-shell">
    <motion.div className="scroll-progress" style={{scaleX:scrollYProgress}} />
    <header className="site-header">
      <a className="wordmark" href="#home" onClick={closeMenu}>YR<span>.</span></a>
      <nav className={menuOpen ? 'nav-links open' : 'nav-links'}>
        {nav.map(([label, href]) => <a key={href} href={href} onClick={closeMenu}>{label}</a>)}
        <a className="mobile-contact" href="#contact" onClick={closeMenu}>Let's connect <ArrowUpRight size={15}/></a>
      </nav>
      <a className="header-contact" href="#contact">LET'S CONNECT <ArrowUpRight size={14}/></a>
      <button className="menu-toggle" aria-label="Toggle navigation" onClick={()=>setMenuOpen(!menuOpen)}>{menuOpen ? <X/> : <Menu/>}</button>
    </header>

    <main>
      <section className="hero section-wrap" id="home">
        <div className="hero-copy">
          <div className="availability"><span className="pulse-dot"/> DATA · SYSTEMS · CREATIVE THINKING</div>
          <p className="hero-kicker">HELLO, I'M YASHFEEN RAAVI</p>
          <h1>Building with<br/><em>data,</em> ideas<br/>and intent<span className="period">.</span></h1>
          <p className="hero-description">I’m a data engineer and product builder drawn to the space where complex systems become useful, thoughtful digital experiences.</p>
          <div className="hero-actions">
            <a className="button-primary" href="#projects">EXPLORE MY WORK <ArrowUpRight size={16}/></a>
            <a className="round-link" href="#about" aria-label="Scroll to about"><ArrowDown size={18}/></a>
          </div>
          <div className="hero-meta"><span>BASED IN INDIA</span><span>OPEN TO MEANINGFUL COLLABORATIONS</span></div>
        </div>
        <HeroVisual />
        <div className="hero-index"><span>SCROLL TO EXPLORE</span><span>© 2026</span></div>
      </section>

      <section className="intro-strip">
        <p>ENGINEERING THE <b>LOGIC.</b> SHAPING THE <b>EXPERIENCE.</b></p>
        <span>DATA × DESIGN × BUILD</span>
      </section>

      <section className="content-section about-section section-wrap" id="about">
        <SectionHeading number="01" eyebrow="A LITTLE ABOUT ME" title={<>Curiosity, with<br/><em>purpose.</em></>} detail="A multidisciplinary approach to building useful things."/>
        <div className="about-grid">
          <div className="about-statement"><span className="small-label">THE SHORT VERSION</span><p>I enjoy understanding how things work, finding the structure in complexity, and turning that understanding into something people can actually use.</p></div>
          <div className="about-body"><p>My foundation is in Information Technology, with a growing professional focus on data engineering. Alongside the technical work, I’m drawn to product thinking, visual communication and the details that make digital experiences feel considered.</p><p>I value learning by building: exploring a problem, testing an approach, understanding what breaks, and improving the result.</p><a className="text-link" href="#journey">MORE ABOUT MY JOURNEY <ArrowUpRight size={15}/></a></div>
        </div>
      </section>

      <section className="content-section expertise-section" id="expertise">
        <div className="section-wrap">
          <SectionHeading number="02" eyebrow="TECHNICAL COMPETENCIES" title={<>The tools behind<br/><em>the thinking.</em></>} detail="A growing toolkit across data, cloud, software and creative technology."/>
          <div className="competency-list">
            {competencies.map((item,i) => {const Icon=item.icon; return <motion.article className="competency-row" key={item.name} initial={{opacity:0,y:18}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.25}} transition={{delay:i*.06}}>
              <div className="competency-icon"><Icon size={21}/></div>
              <div className="competency-main"><h3>{item.name}</h3><p>{item.desc}</p></div>
              <div className="competency-tags">{item.tags.map(tag=><span key={tag}>{tag}</span>)}</div>
              <ArrowUpRight className="competency-arrow" size={18}/>
            </motion.article>})}
          </div>
          <p className="competency-note">A snapshot of technologies and areas I work with and continue to explore.</p>
        </div>
      </section>

      <section className="content-section projects-section section-wrap" id="projects">
        <SectionHeading number="03" eyebrow="SELECTED PROJECTS" title={<>Ideas made<br/><em>tangible.</em></>} detail="A selection of products and systems shaped through experimentation, engineering and iteration."/>
        <div className="project-list">
          {projects.map((project,i)=><motion.article className="project-card" key={project.n} initial={{opacity:0,y:28}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.18}} transition={{duration:.55}}>
            <ProjectArtwork project={project}/>
            <div className="project-info">
              <div className="project-type">{project.n} / {project.type}</div>
              <h3>{project.title}</h3><h4>{project.sub}</h4><p>{project.desc}</p>
              <div className="project-tags">{project.tags.map(t=><span key={t}>{t}</span>)}</div>
              <span className="project-status">PROJECT OVERVIEW <ArrowUpRight size={14}/></span>
            </div>
          </motion.article>)}
        </div>
      </section>

      <section className="creative-band">
        <div className="section-wrap creative-inner">
          <div><span className="small-label">BEYOND THE BACKEND · 04</span><h2>Technology is<br/>also a <em>creative act.</em></h2></div>
          <div className="creative-right"><p>Visual design, editing and storytelling are part of how I think. I enjoy shaping not just how something works, but how it communicates and feels.</p><a href="#contact" className="button-light">LET'S MAKE SOMETHING <ArrowUpRight size={16}/></a></div>
          <div className="creative-shapes"><div className="shape shape-one"/><div className="shape shape-two"/><div className="shape shape-three"/></div>
        </div>
      </section>

      <section className="content-section journey-section section-wrap" id="journey">
        <SectionHeading number="05" eyebrow="EXPERIENCE & COMMUNITY" title={<>Learning by<br/><em>doing.</em></>} detail="The milestones, environments and people shaping my path."/>
        <div className="journey-grid">
          <div className="journey-block"><span className="small-label">EDUCATION</span><div className="journey-entry"><span className="journey-date">INFORMATION TECHNOLOGY</span><h3>M.H. Saboo Siddik College of Engineering</h3><p>Academic foundation in computing, software and information systems.</p></div></div>
          <div className="journey-block"><span className="small-label">COMMUNITY & LEADERSHIP</span><div className="journey-entry"><span className="journey-date">DIRECTOR · CLOUD TECHNOLOGY</span><h3>AWS Student Builder Group — MHSSCE</h3><p>Contributing to cloud learning, student engagement and community initiatives.</p></div></div>
          <div className="journey-block"><span className="small-label">CERTIFICATION</span><div className="journey-entry"><span className="journey-date">AWS · CLF-C02</span><h3>AWS Certified Cloud Practitioner</h3><p>Foundational understanding of AWS cloud concepts and services.</p></div></div>
        </div>
      </section>

      <section className="contact-section" id="contact">
        <div className="section-wrap contact-inner">
          <span className="small-label">HAVE A GOOD IDEA? · 06</span>
          <h2>Let's build<br/><em>what's next.</em></h2>
          <div className="contact-bottom"><p>For thoughtful conversations, interesting problems and opportunities to create something meaningful.</p><a className="contact-mail" href="mailto:hello@yashfeenraavi.com">GET IN TOUCH <ArrowUpRight size={18}/></a></div>
        </div>
      </section>
    </main>

    <footer className="site-footer section-wrap">
      <a className="wordmark" href="#home">YR<span>.</span></a>
      <span>DESIGNED WITH CURIOSITY · BUILT WITH INTENT</span>
      <div className="footer-links"><a href="https://github.com/yashfeenraavi41" target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={17}/></a><a href="https://www.linkedin.com/" target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={17}/></a><a href="mailto:hello@yashfeenraavi.com" aria-label="Email"><Mail size={17}/></a></div>
      <span>© {new Date().getFullYear()} YASHFEEN RAAVI</span>
    </footer>
  </div>;
}

export default App;
