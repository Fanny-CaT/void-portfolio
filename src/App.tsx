import { useLayoutEffect, useRef, useState } from 'react';
import type SplitType from 'split-type';
import { gsap, ScrollTrigger } from './lib/gsap';
import { initSmoothScroll, revealLines, revealClip, drawRule, reducedReveal } from './lib/reveal';
import { FlyingCursor } from './components/FlyingCursor';
import { Intro } from './components/Intro';
import { site, statement, projects, archive, services, about, experience, socials } from './content';
import './index.css';

const isPh = (s: string) => s.startsWith('[') && s.endsWith(']');

function Txt({ v }: { v: string }) {
  return <span className={isPh(v) ? 'ph' : undefined}>{v}</span>;
}

function WorkLink({ href, children }: { href: string; children: string }) {
  if (!href) return null;
  if (isPh(href)) return <span className="work-link ph">{children} ↗</span>;
  return (
    <a className="work-link" href={href} target="_blank" rel="noreferrer">
      {children} ↗
    </a>
  );
}

function WorkImage({ src, alt }: { src: string; alt: string }) {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);

  if (!src) {
    return <div className="media-slot"></div>;
  }
  return (
    <>
      <div className="media-fallback"></div>
      {!failed && (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          style={{ opacity: loaded ? 1 : 0 }}
          onLoad={() => setLoaded(true)}
          onError={() => setFailed(true)}
        />
      )}
    </>
  );
}

function Marquee({ text }: { text: string }) {
  const chunk = (
    <>
      {Array.from({ length: 6 }, (_, i) => (
        <span key={i}>
          {text} <span className="star">✦</span>
        </span>
      ))}
    </>
  );
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track">
        <div className="marquee-chunk">{chunk}</div>
        <div className="marquee-chunk">{chunk}</div>
      </div>
    </div>
  );
}

function StatementTitle() {
  const amp = statement.title.indexOf('&');
  if (amp === -1) return <>{statement.title}</>;
  return (
    <>
      {statement.title.slice(0, amp)}
      <span className="tick">&amp;</span>
      {statement.title.slice(amp + 1)}
    </>
  );
}

export default function App() {
  const rootRef = useRef<HTMLElement>(null);
  const [introDone, setIntroDone] = useState(false);

  useLayoutEffect(() => {
    if (introDone) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.scrollTo(0, 0);
    return () => { document.body.style.overflow = prev; };
  }, [introDone]);

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root || !introDone) return;

    const smooth = initSmoothScroll();
    const mm = gsap.matchMedia();

    mm.add(
      {
        motion: '(prefers-reduced-motion: no-preference)',
        reduce: '(prefers-reduced-motion: reduce)',
      },
      (context) => {
        const { reduce } = context.conditions as { reduce: boolean };
        const q = gsap.utils.selector(root);
        const splits: SplitType[] = [];

        if (reduce) {
          q<HTMLElement>('.reveal-lines, .reveal-image, .draw-rule').forEach(reducedReveal);
          gsap.set('.scroll-progress', { scaleX: 1 });
          return;
        }

        gsap.to('.scroll-progress', {
          scaleX: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: document.documentElement,
            start: 'top top',
            end: 'bottom bottom',
            scrub: true,
          },
        });

        q<HTMLElement>('.reveal-lines').forEach((el) => splits.push(revealLines(el)));
        q<HTMLElement>('.reveal-image').forEach((el) => revealClip(el, 'left'));
        q<HTMLElement>('.draw-rule').forEach((el) => drawRule(el));

        // Bouncy, wiggly gallery effect
        q<HTMLElement>('.float-y').forEach((el, i) => {
          const depth = (i % 3) + 1;
          gsap.to(el, {
            y: 35 * depth,
            rotation: i % 2 === 0 ? 3 : -3,
            duration: 2.2 + (i * 0.3),
            ease: 'sine.inOut',
            yoyo: true,
            repeat: -1,
          });
        });

        const wave = gsap.timeline({ repeat: -1, repeatDelay: 3.2, delay: 1.2 });
        wave
          .to('.logo-letter', { yPercent: -35, duration: 0.22, ease: 'power2.out', stagger: 0.05 })
          .to('.logo-letter', { yPercent: 0, duration: 0.55, ease: 'bounce.out', stagger: 0.05 }, '<0.18');

        document.fonts?.ready.then(() => ScrollTrigger.refresh());

        return () => {
          splits.forEach((s) => s.revert());
        };
      },
    );

    return () => {
      mm.revert();
      smooth.destroy();
    };
  }, [introDone]);

  return (
    <main ref={rootRef}>
      {!introDone && <Intro onDone={() => setIntroDone(true)} />}
      <FlyingCursor />
      <div className="scroll-progress" />
      <div className="noise-overlay" />

      <nav className="site-nav">
        <a href="#top" className="logo" aria-label={`${site.wordmark} — home`}>
          {site.wordmark.split('').map((ch, i) => (
            <span className="logo-letter" key={i} aria-hidden="true">{ch}</span>
          ))}
        </a>
        <div className="nav-links">
          <a href="#work" className="nav-link">Work</a>
          <a href="#about" className="nav-link">About</a>
        </div>
      </nav>

      <section id="top" className="statement container">
        <h1 className="statement-title reveal-lines"><StatementTitle /></h1>
        <div className="statement-foot">
          <p className="body-copy"><Txt v={statement.sub} /></p>
        </div>
      </section>

      <Marquee text="Editorial Gallery" />

      <section id="work" className="section work container gallery-container">
        <h2 className="section-title reveal-lines">Selected Work</h2>

        <div className="gallery-layout">
          {projects.map((p, i) => (
            <article key={p.index} className={`work-card-bouncy float-y item-${i % 4}`}>
              <div className="work-media reveal-image">
                <WorkImage src={p.img} alt={p.title} />
              </div>
              <div className="work-card-bouncy-info">
                <h2 className="work-title reveal-lines"><Txt v={p.title} /></h2>
                <p className="work-desc"><Txt v={p.desc} /></p>
                <WorkLink href={p.link}>View project</WorkLink>
              </div>
            </article>
          ))}
        </div>

        <div className="archive">
          {archive.map((a, i) => (
            <div className="archive-row" key={i}>
              <span className="title"><Txt v={a.title} /></span>
            </div>
          ))}
        </div>
      </section>

      <section id="services" className="section container">
        <h2 className="section-title reveal-lines">What I do</h2>
        <div className="services-grid-bouncy">
          {services.map((s, i) => (
            <div className="service-bouncy float-y" key={i}>
              <h3><Txt v={s.title} /></h3>
              <ul>
                {s.items.map((item, k) => <li key={k}><Txt v={item} /></li>)}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section id="about" className="section container">
        <h2 className="section-title reveal-lines">{site.name}</h2>
        <div className="about-grid">
          <div className="about-portrait reveal-image float-y">
            {about.portrait ? (
              <img src={about.portrait} alt={site.name} />
            ) : (
              <div className="media-slot"></div>
            )}
          </div>
          <div className="about-main">
            <p className="about-pull reveal-lines">{about.pull}</p>
            {about.bio.map((para, i) => (
              <p className="body-copy" key={i}><Txt v={para} /></p>
            ))}
            <div className="experience">
              {experience.map((e, i) => (
                <div className="exp-row" key={i}>
                  <span className="role"><Txt v={e.role} /></span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Marquee text="Let's build together" />

      <footer id="contact" className="footer container">
        <a
          href={isPh(site.email) ? '#contact' : `mailto:${site.email}`}
          className="contact-cta float-y"
        >
          Say hello&nbsp;→
        </a>
        <div className="socials">
          {socials.map((s, i) =>
            isPh(s.href) ? (
              <span className="work-link ph" key={i}>{s.label} ↗</span>
            ) : (
              <a className="work-link" href={s.href} key={i} target="_blank" rel="noreferrer">
                {s.label} ↗
              </a>
            ),
          )}
        </div>
      </footer>
    </main>
  );
}
