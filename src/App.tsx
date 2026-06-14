import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import SplitType from 'split-type';
import { FlyingCursor } from './components/FlyingCursor';
import { TerminalOverlay } from './components/TerminalOverlay';
import './index.css';

gsap.registerPlugin(ScrollTrigger);

const S = {
  accent: '#C1FF00',
  muted: '#444444',
  border: 'rgba(255, 255, 255, 0.05)',
  red: '#FF3B30'
};

export default function App() {
  const heroRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const lenis = new Lenis({ lerp: 0.1 });
    function raf(time: number) { lenis.raf(time); requestAnimationFrame(raf); }
    requestAnimationFrame(raf);

    // 1. Perspective Grid Movement
    window.addEventListener('mousemove', (e) => {
      const xPos = (e.clientX / window.innerWidth - 0.5) * 20;
      const yPos = (e.clientY / window.innerHeight - 0.5) * 20;
      gsap.to('.blueprint-lines', {
        rotateX: 60 + yPos,
        rotateZ: xPos,
        duration: 1,
        ease: 'power2.out'
      });
    });

    // 2. Glitch Text Interaction
    if (heroRef.current) {
      const split = new SplitType(heroRef.current, { types: 'chars' });
      split.chars?.forEach((char) => {
        char.addEventListener('mouseenter', () => {
          gsap.to(char, { 
            skewX: 20, 
            x: Math.random() * 10 - 5,
            color: S.accent,
            duration: 0.1,
            repeat: 3,
            yoyo: true,
            onComplete: () => gsap.to(char, { skewX: 0, x: 0, color: '#fff' })
          });
        });
      });
    }

    return () => lenis.destroy();
  }, []);

  const projects = [
    { 
      id: 'SEC_01', 
      title: 'Caelestia_MMORPG', 
      metrics: ['TPS: 20.0', 'LATENCY: -40%'],
      desc: 'Architected a custom RPG core on Paper 1.21. Optimized universal command interception by implementing a high-speed permission-gate, reducing server-tick overhead by 0.5ms per player input.',
      tags: ['JAVA', 'SKRIPT-REFLECT', 'REDIS'],
      img: 'https://images.unsplash.com/photo-1614850523296-d8c1af93d400?q=80&w=2070' 
    },
    { 
      id: 'AUTO_02', 
      title: 'LeadGen_Autonomous', 
      metrics: ['CONCURRENCY: 5x', 'SECURITY: SQLi_SAFE'],
      desc: 'Developed an autonomous sales engine using Gemini 2.0. Engineered a secure SQLite layer with column-whitelisting and a Semaphore-controlled async pipeline to handle 500+ daily qualified leads.',
      tags: ['PYTHON', 'PLAYWRIGHT', 'SQLITE'],
      img: 'https://images.unsplash.com/photo-1639762681485-074b7f938ba0?q=80&w=2070' 
    },
    { 
      id: 'UI_03', 
      title: 'AuviaMart_V3', 
      metrics: ['FPS: 60', 'RE-RENDERS: MINIMAL'],
      desc: 'Zero-Slop React 19 storefront. Solved high-frequency data rendering bottlenecks by batching WebSocket log streams, ensuring fluid GSAP interaction even under heavy backend load.',
      tags: ['REACT_19', 'GSAP', 'FIREBASE'],
      img: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=2070' 
    }
  ];

  return (
    <main>
      <FlyingCursor />
      <TerminalOverlay />
      <div className="noise-overlay" />
      <div className="blueprint-lines" />

      {/* HEADER HUD */}
      <nav className="container flex-between" style={{ position: 'fixed', top: 0, width: '100%', padding: '30px 6vw', zIndex: 100 }}>
        <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
          <div style={{ width: '8px', height: '8px', backgroundColor: S.accent, borderRadius: '50%' }} className="cursor-blink" />
          <span className="label" style={{ color: '#fff' }}>SYSTEM_STATUS: ONLINE</span>
        </div>
        <div style={{ display: 'flex', gap: '30px' }}>
          <a href="#work" className="label" style={{ textDecoration: 'none' }}>[ VIEW_ARCHIVE ]</a>
          <a href="#contact" className="label" style={{ textDecoration: 'none', color: S.accent }}>[ INITIATE_CONTACT ]</a>
        </div>
      </nav>

      {/* HERO SECTION */}
      <section className="container" style={{ height: '100vh', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
        <div style={{ borderLeft: `1px solid ${S.accent}`, paddingLeft: '30px' }}>
          <span className="label" style={{ color: S.accent, marginBottom: '20px', display: 'block' }}>
            ID: VOID_MC // ROLE: TECHNICAL_ARCHITECT
          </span>
          <h1 ref={heroRef} style={{ fontSize: 'clamp(4rem, 15vw, 18rem)', textTransform: 'uppercase', marginBottom: '20px' }}>
            VOID_MC
          </h1>
          <p style={{ maxWidth: '50ch', fontSize: '1.2rem', color: '#888', fontWeight: 300, lineHeight: 1.6 }}>
            Building high-leverage systems with a <span style={{ color: '#fff' }}>Zero-Slop</span> philosophy. I specialize in backend efficiency, autonomous automation, and high-precision interaction.
          </p>
        </div>
      </section>

      {/* PROJECTS SECTION */}
      <section id="work" className="container" style={{ paddingBottom: '200px' }}>
        <div className="flex-between" style={{ marginBottom: '100px', borderBottom: `1px solid ${S.border}`, paddingBottom: '20px' }}>
          <span className="label">PROJECT_LOG_FILE // 2024</span>
          <span className="label">SORT: BY_COMPLEXITY</span>
        </div>

        {projects.map((p) => (
          <div key={p.id} className="project-card" style={{ border: `1px solid ${S.border}`, padding: '40px', background: 'rgba(255,255,255,0.01)', marginBottom: '100px' }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(12, 1fr)', gap: '40px' }}>
              <div style={{ gridColumn: '1 / span 7' }}>
                <div className="project-image-container" style={{ borderRadius: '0' }}>
                  <img src={p.img} className="project-image" alt={p.title} />
                </div>
              </div>
              <div style={{ gridColumn: '8 / span 5', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                <div>
                  <div className="flex-between" style={{ marginBottom: '20px' }}>
                    <span className="label" style={{ color: S.accent }}>{p.id}</span>
                    <div style={{ display: 'flex', gap: '10px' }}>
                      {p.metrics.map(m => <span key={m} style={{ fontSize: '9px', color: '#555', border: '1px solid #222', padding: '2px 6px' }}>{m}</span>)}
                    </div>
                  </div>
                  <h2 style={{ fontSize: '3.5rem', marginBottom: '20px' }}>{p.title}</h2>
                  <p style={{ color: '#aaa', lineHeight: 1.7, fontSize: '1rem', marginBottom: '30px' }}>{p.desc}</p>
                </div>
                <div>
                  <div style={{ display: 'flex', gap: '10px', marginBottom: '30px' }}>
                    {p.tags.map(t => <span key={t} className="label" style={{ fontSize: '9px', opacity: 0.5 }}>#{t}</span>)}
                  </div>
                  <button className="magnetic-button" style={{ width: '100%', textAlign: 'center' }}>DECONSTRUCT_ENGINEERING</button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </section>

      {/* FOOTER */}
      <footer className="container" style={{ padding: '100px 0', textAlign: 'center', borderTop: `1px solid ${S.border}` }}>
        <h1 style={{ fontSize: 'clamp(3rem, 10vw, 10rem)', opacity: 0.1 }}>STAY_VOID</h1>
        <div className="flex-between" style={{ marginTop: '50px' }}>
          <span className="label">ENCRYPTION: ACTIVE</span>
          <span className="label">VOID_MC@SYSTEM.CORE</span>
          <span className="label">BUILT_IN_CLAUDE_CODE</span>
        </div>
      </footer>
    </main>
  );
}
