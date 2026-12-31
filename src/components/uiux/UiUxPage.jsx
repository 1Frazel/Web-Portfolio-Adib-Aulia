import React, { useCallback, useEffect, useRef, useState } from 'react';
import emailjs from '@emailjs/browser';
import '@fontsource-variable/bricolage-grotesque/standard.css';
import '@fontsource-variable/hanken-grotesk';
import 'transition-style/transition.wipes.min.css';
import './uiux.css';

import ADIB_1 from '../../assets/ui-ux/web/adib-1.webp';
import ADIB_2 from '../../assets/ui-ux/web/adib-2.webp';
import { PROJECTS } from './projects';
import { trackEvent, useCarouselSlideTracker, useSectionReadingTracker } from '../../utils/analytics';

const HERO_INTERVAL_MS = 5000;
const CV_LINK = 'https://bit.ly/m-adib-aulia-cv';
const UIUX_PORTFOLIO_LINK = 'https://bit.ly/m-adib-aulia-ui-ux-portfolio';
const ALL_LAYER_KEYS = new Set(PROJECTS.flatMap((p) => p.layers.map((l) => `${p.id}-${l.id}`)));

/* ------------------------------------------------------------------ */
/* 0. Top bar                                                          */
/* ------------------------------------------------------------------ */

function TopBar({ onNavigateMain }) {
  const [open, setOpen] = useState(false);
  const triggerRef = useRef(null);
  const barRef = useRef(null);
  const mainHref = import.meta.env.BASE_URL || '/';

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setOpen(false);
        triggerRef.current?.focus();
      }
    };
    const onPointerDown = (e) => {
      if (barRef.current && !barRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onPointerDown);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', onPointerDown);
    };
  }, [open]);

  const close = () => setOpen(false);
  const goMain = (e) => {
    e.preventDefault();
    setOpen(false);
    onNavigateMain();
  };

  return (
    <header ref={barRef} className="ux-bar">
      <div className="ux-bar__inner">
        <a href="#top" className="ux-bar__name" onClick={close}>
          Adib Aulia
        </a>
        <button
          ref={triggerRef}
          type="button"
          className="ux-bar__toggle"
          aria-expanded={open}
          aria-controls="ux-nav"
          onClick={() => {
            const next = !open;
            setOpen(next);
            trackEvent('uiux_mobile_menu_toggle', { expanded: next });
          }}
        >
          {open ? 'Close' : 'Menu'}
        </button>
        <nav id="ux-nav" aria-label="Primary" className={`ux-nav${open ? ' is-open' : ''}`}>
          <a href="#work" onClick={close}>
            Projects
          </a>
          <a href="#experience" onClick={close}>
            Experience
          </a>
          <a href="#cases" onClick={close}>
            Case studies
          </a>
          <a href="#contact" onClick={close}>
            Contact
          </a>
          <a href={mainHref} onClick={goMain} className="ux-nav__main">
            Main portfolio
          </a>
        </nav>
      </div>
    </header>
  );
}

/* ------------------------------------------------------------------ */
/* 1. Hero: portrait crossfade + skills & credentials                  */
/* ------------------------------------------------------------------ */

const HERO_PORTRAITS = [
  {
    photo: ADIB_1,
    w: 960,
    h: 1219,
    alt: 'Muhammad Adib Aulia Nurkhafif in a yellow shirt and black vest pointing forward',
  },
  {
    photo: ADIB_2,
    w: 960,
    h: 1179,
    alt: 'Muhammad Adib Aulia Nurkhafif in a yellow shirt and black vest raising a fist',
  },
];

function Hero() {
  const [portraitIdx, setPortraitIdx] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return undefined;
    const id = window.setInterval(() => {
      setPortraitIdx((idx) => (idx + 1) % HERO_PORTRAITS.length);
    }, HERO_INTERVAL_MS);
    return () => window.clearInterval(id);
  }, [paused]);

  return (
    <section id="top" className="ux-hero" aria-label="Introduction">
      <div className="ux-hero__desk ux-ambient-motion">
        <div className="ux-hero__portrait-col">
          <button
            type="button"
            className="ux-hero__photo"
            aria-pressed={paused}
            aria-label={
              paused
                ? 'Resume portrait fade transition'
                : 'Pause portrait fade transition'
            }
            onClick={() => setPaused((p) => !p)}
          >
            {HERO_PORTRAITS.map((s, i) => (
              <img
                key={s.photo}
                ref={(el) => {
                  if (el) el.setAttribute('fetchpriority', i === 0 ? 'high' : 'low');
                }}
                src={s.photo}
                width={s.w}
                height={s.h}
                alt={i === portraitIdx ? s.alt : ''}
                aria-hidden={i === portraitIdx ? undefined : 'true'}
                className={`ux-hero__img${i === portraitIdx ? ' is-active' : ''}`}
                decoding="async"
              />
            ))}
            {paused && (
              <span className="ux-hero__paused-badge" aria-hidden="true">
                Paused
              </span>
            )}
          </button>
        </div>

        <div className="ux-hero__content-col">
          <div className="ux-hero__text">
            <h1 className="ux-hero__name">
              Muhammad Adib
              <br />
              Aulia Nurkhafif
            </h1>
            <p className="ux-hero__role">UI/UX designer who also builds what he designs.</p>
            <p className="ux-hero__lede">
              I design interfaces, then put them in front of real people to find where they break.
            </p>
            <div className="ux-hero__actions">
              <a
                href="#cases"
                className="ux-btn ux-btn--primary"
                onClick={() =>
                  trackEvent('uiux_hero_cta_click', {
                    label: 'Jump to Case Studies',
                    target_section: '#cases',
                  })
                }
              >
                Jump to case studies
              </a>
              <a
                href={CV_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="ux-btn ux-btn--quiet"
                onClick={() =>
                  trackEvent('cv_download_click', {
                    source: 'uiux_hero',
                    target_url: CV_LINK,
                  })
                }
              >
                View CV
                <span className="ux-visually-hidden"> (opens in a new tab)</span>
              </a>
              <a
                href={UIUX_PORTFOLIO_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="ux-btn ux-btn--quiet"
                onClick={() =>
                  trackEvent('portfolio_pdf_download_click', {
                    source: 'uiux_hero',
                    target_url: UIUX_PORTFOLIO_LINK,
                  })
                }
              >
                UI/UX Portfolio
                <span className="ux-visually-hidden"> (opens in a new tab)</span>
              </a>
            </div>
          </div>

          <div className="ux-profile-card" aria-label="Skills and credentials">
            <div className="ux-pillars">
              <div className="ux-pillar">
                <h2 className="ux-pillar__title">Design &amp; Research</h2>
                <p className="ux-pillar__body">
                  Figma, Axure RP, User Interviews, Wireframing, Usability &amp; UAT Testing
                </p>
              </div>
              <div className="ux-pillar">
                <h2 className="ux-pillar__title">Frontend &amp; Mobile</h2>
                <p className="ux-pillar__body">
                  React, Next.js, TypeScript, Tailwind CSS, Strapi CMS, Java (Android)
                </p>
              </div>
            </div>

            <dl className="ux-creds">
              <div className="ux-creds__row">
                <dt>Industry experience</dt>
                <dd>Frontend Engineer Intern, 99 Group (02/2025 to 02/2026)</dd>
              </div>
              <div className="ux-creds__row">
                <dt>Education</dt>
                <dd>
                  B.Sc. Computer Science, BINUS University (2022 to 2026 · GPA 3.60 / 4.00)
                </dd>
              </div>
              <div className="ux-creds__row">
                <dt>Testing &amp; architecture</dt>
                <dd>System Usability Scale (SUS), Blackbox QA, REST APIs, SQLite/Room, SEO</dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 2. Work: full-screen project slides (#work)                         */
/* ------------------------------------------------------------------ */

function SlideArticle({
  project,
  index,
  count,
  isActive,
  slideDir,
  slideStep,
  onOpenCaseLayer,
}) {
  const articleRef = useRef(null);

  useEffect(() => {
    if (articleRef.current) {
      articleRef.current.inert = !isActive;
    }
  }, [isActive]);

  const firstLayerKey = `${project.id}-${project.layers[0].id}`;
  const wipeStyle =
    isActive && slideStep > 0
      ? slideDir === 'prev'
        ? 'in:wipe:right'
        : 'in:wipe:left'
      : undefined;

  return (
    <article
      ref={articleRef}
      className={`ux-slide${isActive ? ' is-active' : ''}`}
      data-project={project.id}
      data-dir={isActive && slideStep > 0 ? slideDir : undefined}
      role="group"
      aria-roledescription="slide"
      aria-label={`${index + 1} of ${count}: ${project.name}`}
      aria-hidden={isActive ? undefined : 'true'}
    >
      <div
        key={isActive ? `active-${slideStep}` : `idle-${project.id}`}
        className="ux-slide__inner"
      >
        <div className="ux-slide__text">
          <p className="ux-slide__kind">
            {project.index} · {project.kind}
          </p>
          <h3 className="ux-slide__name">{project.name}</h3>
          <p className="ux-slide__pitch">{project.pitch}</p>
          <dl className="ux-slide__meta">
            <div>
              <dt>Role</dt>
              <dd>{project.role}</dd>
            </div>
            <div>
              <dt>Team</dt>
              <dd>{project.team}</dd>
            </div>
          </dl>
          <div className="ux-slide__actions">
            <a
              href={`#${firstLayerKey}`}
              className="ux-btn ux-btn--project"
              onClick={(e) => {
                e.preventDefault();
                trackEvent('uiux_read_case', { project: project.id });
                onOpenCaseLayer(firstLayerKey);
              }}
            >
              Read the case study
            </a>
          </div>
        </div>

        <figure
          className="ux-slide__media ux-slide-wipe"
          transition-style={wipeStyle}
        >
          <img
            src={project.cover.src}
            width={project.cover.w}
            height={project.cover.h}
            alt={project.cover.alt}
            loading={index === 0 ? 'eager' : 'lazy'}
            decoding="async"
            draggable="false"
          />
        </figure>
      </div>
    </article>
  );
}

function WorkCarousel({ active, setActive, sectionRef, onOpenCaseLayer }) {
  const viewportRef = useRef(null);
  const drag = useRef({ id: null, x: 0, y: 0, locked: null });
  const [dx, setDx] = useState(0);
  const [slideDir, setSlideDir] = useState('next');
  const [slideStep, setSlideStep] = useState(0);
  const count = PROJECTS.length;
  const project = PROJECTS[active];

  const go = useCallback(
    (next, how) => {
      const clamped = Math.max(0, Math.min(count - 1, next));
      if (clamped === active) return;
      setSlideDir(clamped > active ? 'next' : 'prev');
      setSlideStep((s) => s + 1);
      setActive(clamped);
      trackEvent('uiux_work_slide', { to: PROJECTS[clamped].id, method: how });
    },
    [active, count, setActive]
  );

  const onKeyDown = (e) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      go(active + 1, 'keyboard');
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      go(active - 1, 'keyboard');
    }
  };

  const onPointerDown = (e) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    if (e.target.closest('a, button')) return;
    drag.current = { id: e.pointerId, x: e.clientX, y: e.clientY, locked: null };
  };

  const onPointerMove = (e) => {
    const d = drag.current;
    if (d.id !== e.pointerId) return;
    const mx = e.clientX - d.x;
    const my = e.clientY - d.y;
    if (d.locked === null && Math.hypot(mx, my) > 8) {
      d.locked = Math.abs(mx) > Math.abs(my) ? 'x' : 'y';
      if (d.locked === 'x') {
        e.currentTarget.setPointerCapture(e.pointerId);
      }
    }
    if (d.locked === 'x') {
      const atEdge = (active === 0 && mx > 0) || (active === count - 1 && mx < 0);
      setDx(atEdge ? mx * 0.28 : mx);
    }
  };

  const endDrag = (e) => {
    const d = drag.current;
    if (d.id !== e.pointerId) return;
    if (d.locked === 'x') {
      const width = viewportRef.current?.offsetWidth || 1;
      if (dx < -width * 0.14) go(active + 1, 'swipe');
      else if (dx > width * 0.14) go(active - 1, 'swipe');
    }
    drag.current = { id: null, x: 0, y: 0, locked: null };
    setDx(0);
  };

  return (
    <section
      ref={sectionRef}
      id="work"
      className="ux-work"
      data-project={project.id}
      aria-roledescription="carousel"
      aria-label="Projects"
      onKeyDown={onKeyDown}
    >
      <div className="ux-work__header">
        <h2 className="ux-work__heading">Selected projects</h2>
        <p className="ux-work__hint">Drag, swipe, or use the arrow keys to switch projects.</p>
      </div>

      <div
        ref={viewportRef}
        className="ux-work__viewport"
        tabIndex={0}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        aria-label="Project slides. Use the left and right arrow keys to switch projects."
      >
        <div
          className={`ux-work__track${dx !== 0 ? ' is-dragging' : ''}`}
          style={{ transform: `translate3d(calc(${-active * 100}% + ${dx}px), 0, 0)` }}
        >
          {PROJECTS.map((p, i) => (
            <SlideArticle
              key={p.id}
              project={p}
              index={i}
              count={count}
              isActive={i === active}
              slideDir={slideDir}
              slideStep={slideStep}
              onOpenCaseLayer={onOpenCaseLayer}
            />
          ))}
        </div>
      </div>

      <div className="ux-work__controls">
        <button
          type="button"
          className="ux-btn ux-btn--ghost"
          onClick={() => go(active - 1, 'button')}
          disabled={active === 0}
        >
          Previous
        </button>

        <div className="ux-work__rail">
          <ol className="ux-work__index" aria-label="Choose a project">
            {PROJECTS.map((p, i) => (
              <li key={p.id}>
                <button
                  type="button"
                  className={`ux-work__dot${i === active ? ' is-active' : ''}`}
                  aria-current={i === active ? 'true' : undefined}
                  aria-label={`${p.index}: ${p.name}`}
                  onClick={() => go(i, 'index')}
                >
                  <span>{p.index}</span>
                </button>
              </li>
            ))}
          </ol>
          <p className="ux-work__count" aria-live="polite">
            <span className="ux-visually-hidden">Showing project </span>
            {project.index} / {String(count).padStart(2, '0')}
            <span className="ux-visually-hidden">: {project.name}</span>
          </p>
        </div>

        <button
          type="button"
          className="ux-btn ux-btn--ghost"
          onClick={() => go(active + 1, 'button')}
          disabled={active === count - 1}
        >
          Next
        </button>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 2.5. Experience: 99 Group (Rumah123.com) (#experience)              */
/* ------------------------------------------------------------------ */

const EXPERIENCE_FACTS = [
  { value: '12 months', label: 'Agile Scrum internship' },
  { value: '120+', label: 'Sprint and bug tickets shipped' },
  { value: '3 squads', label: 'Growth, Conversion and Consumer' },
];

const EXPERIENCE_MODULES = [
  {
    id: 'header-cms',
    index: '01',
    tab: 'Navigation & CMS',
    title: 'HeaderV2 & Strapi Property Review Module',
    problem:
      'Navigation menus and editorial property reviews required engineering deploys for every content update, and behaved inconsistently between mobile drawers and desktop megamenus.',
    built:
      'I built the cross-device HeaderV2 component in React and TypeScript, and connected a modular property review section to Strapi Headless CMS so editorial teams could publish updates without waiting on engineering.',
    stack: 'React · Next.js · TypeScript · Strapi CMS · Responsive Breakpoints',
  },
  {
    id: 'nsrp-flow',
    index: '02',
    tab: 'Search & Discovery',
    title: 'New Search Result Page (NSRP), Nearby POI & Matchmaker',
    problem:
      'Home buyers comparing dozens of listings ran into filter fatigue when switching between price brackets, nearby transit and property types.',
    built:
      'I built the New Search Result Page listing cards, multi-parameter filter bars, Nearby Point-of-Interest (POI) tabs and the Matchmaker recommendation UI for the Growth and Conversion squads.',
    stack: 'Complex Filter State · Interactive POI Tabs · Conversion UI',
  },
  {
    id: 'perf-seo',
    index: '03',
    tab: 'Performance & Telemetry',
    title: 'Search Debouncing, Segment Analytics & 120+ Tickets',
    problem:
      'Fast typing in location search fired redundant network requests, while product managers needed funnel telemetry to spot where home buyers dropped off.',
    built:
      'I added input debouncing on property search, wired Segment SDK tracking events across key conversion buttons, embedded JSON-LD SEO schemas and resolved over 120 sprint and bug tickets.',
    stack: 'Debounced Async Input · Segment SDK · JSON-LD SEO · 120+ Tickets',
  },
];

function ExperienceSection({ activeTab, setActiveTab }) {
  const tabRefs = useRef([]);
  const current = EXPERIENCE_MODULES[activeTab];

  const selectTab = (index) => {
    setActiveTab(index);
    trackEvent('uiux_experience_tab', { module: EXPERIENCE_MODULES[index].id });
  };

  const onTabKeyDown = (e, index) => {
    const count = EXPERIENCE_MODULES.length;
    let next = null;
    if (e.key === 'ArrowRight') next = (index + 1) % count;
    else if (e.key === 'ArrowLeft') next = (index - 1 + count) % count;
    else if (e.key === 'Home') next = 0;
    else if (e.key === 'End') next = count - 1;
    if (next !== null) {
      e.preventDefault();
      selectTab(next);
      tabRefs.current[next]?.focus();
    }
  };

  return (
    <section id="experience" className="ux-exp" aria-labelledby="experience-title">
      <div className="ux-exp__inner">
        <div className="ux-exp__head">
          <div className="ux-exp__intro">
            <h2 id="experience-title" className="ux-section-title">
              Experience
            </h2>
            <p className="ux-exp__role">
              Frontend Engineer Intern, 99 Group (Rumah123.com) · 02/2025 to 02/2026
            </p>
            <p className="ux-exp__lede">
              Good UI design only holds up if it survives real traffic. I spent a year across the
              Growth, Conversion and Consumer squads building and maintaining property search
              interfaces in React, Next.js, TypeScript and Strapi CMS.
            </p>
          </div>

          <dl className="ux-exp__facts" aria-label="99 Group internship summary">
            {EXPERIENCE_FACTS.map((fact) => (
              <div key={fact.value} className="ux-exp__fact">
                <dt>{fact.value}</dt>
                <dd>{fact.label}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="ux-exp__board">
          <div className="ux-exp__tabs" role="tablist" aria-label="Shipped modules at 99 Group">
            {EXPERIENCE_MODULES.map((mod, idx) => {
              const selected = idx === activeTab;
              return (
                <button
                  key={mod.id}
                  ref={(el) => {
                    tabRefs.current[idx] = el;
                  }}
                  type="button"
                  role="tab"
                  id={`exp-tab-${mod.id}`}
                  aria-selected={selected}
                  aria-controls={`exp-panel-${mod.id}`}
                  tabIndex={selected ? 0 : -1}
                  className={`ux-exp__tab${selected ? ' is-active' : ''}`}
                  onClick={() => selectTab(idx)}
                  onKeyDown={(e) => onTabKeyDown(e, idx)}
                >
                  <span className="ux-exp__tab-num">{mod.index}</span>
                  <span>{mod.tab}</span>
                </button>
              );
            })}
          </div>

          <div
            key={current.id}
            id={`exp-panel-${current.id}`}
            role="tabpanel"
            aria-labelledby={`exp-tab-${current.id}`}
            className="ux-exp__panel"
          >
            <h3 className="ux-exp__module-title">{current.title}</h3>
            <div className="ux-exp__cols">
              <div className="ux-exp__col">
                <h4>Problem</h4>
                <p>{current.problem}</p>
              </div>
              <div className="ux-exp__col">
                <h4>What I built</h4>
                <p>{current.built}</p>
              </div>
            </div>
            <p className="ux-exp__stack">
              <span className="ux-exp__stack-label">Stack: </span>
              {current.stack}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 3. Case studies: layered panels with smooth slide-down drawer       */
/* ------------------------------------------------------------------ */

function SlideDownDrawer({ open, id, labelledBy, children }) {
  const drawerRef = useRef(null);

  useEffect(() => {
    if (drawerRef.current) {
      drawerRef.current.inert = !open;
    }
  }, [open]);

  return (
    <div
      ref={drawerRef}
      id={id}
      role="region"
      aria-labelledby={labelledBy}
      aria-hidden={open ? undefined : 'true'}
      className={`ux-layer__drawer${open ? ' is-open' : ''}`}
    >
      <div className="ux-layer__drawer-clip">
        <div className="ux-layer__drawer-content">{children}</div>
      </div>
    </div>
  );
}

function CaseImage({ image }) {
  const imgRef = useRef(null);
  const [status, setStatus] = useState('loading');
  const [retryKey, setRetryKey] = useState(0);

  useEffect(() => {
    const el = imgRef.current;
    if (el && el.complete && el.naturalWidth > 0) {
      setStatus('ready');
    }
  }, [retryKey]);

  return (
    <figure className={`ux-figure is-${status}`}>
      <div className="ux-figure__frame" style={{ aspectRatio: `${image.w} / ${image.h}` }}>
        {status === 'loading' && (
          <p className="ux-figure__note" role="status">
            Loading case study board...
          </p>
        )}
        {status === 'error' ? (
          <div className="ux-figure__error" role="alert">
            <p className="ux-figure__note">
              This board failed to load. What it shows: {image.alt}.
            </p>
            <button
              type="button"
              className="ux-btn ux-btn--ghost"
              onClick={() => {
                setStatus('loading');
                setRetryKey((k) => k + 1);
              }}
            >
              Retry loading image
            </button>
          </div>
        ) : (
          <img
            key={retryKey}
            ref={imgRef}
            src={image.src}
            width={image.w}
            height={image.h}
            alt={image.alt}
            loading="lazy"
            decoding="async"
            onLoad={() => setStatus('ready')}
            onError={() => setStatus('error')}
          />
        )}
      </div>
      {status !== 'error' && (
        <figcaption className="ux-figure__caption">
          <span>{image.alt}</span>
          <a href={image.src} target="_blank" rel="noopener noreferrer">
            Open full-size board
            <span className="ux-visually-hidden"> (opens in a new tab)</span>
          </a>
        </figcaption>
      )}
    </figure>
  );
}

function Figures({ figures }) {
  return (
    <dl className="ux-figures">
      {figures.map((f) => (
        <div key={f.value} className="ux-figures__item">
          <dt>{f.value}</dt>
          <dd>{f.label}</dd>
        </div>
      ))}
    </dl>
  );
}

function LayerBody({ layer, project }) {
  return (
    <>
      <div className="ux-layer__prose">
        {layer.blocks.map((b, i) => (
          <div className="ux-block" key={i}>
            {b.figures && project.figures && <Figures figures={project.figures} />}
            {b.heading && <h5 className="ux-block__heading">{b.heading}</h5>}
            {b.text && <p>{b.text}</p>}
            {b.list && (
              <ul>
                {b.list.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            )}
            {b.quote && <blockquote>{b.quote}</blockquote>}
          </div>
        ))}
      </div>
      {layer.image && <CaseImage image={layer.image} />}
    </>
  );
}

function CasePanel({ project, openLayers, toggleLayer }) {
  return (
    <article
      id={project.id}
      className="ux-case"
      data-project={project.id}
      aria-labelledby={`${project.id}-title`}
    >
      <div className="ux-case__inner">
        <header className="ux-case__head">
          <div className="ux-case__title-group">
            <p className="ux-case__index">
              {project.index} · {project.kind}
            </p>
            <h3 id={`${project.id}-title`} className="ux-case__name">
              {project.name}
            </h3>
          </div>
          <dl className="ux-case__meta">
            <div>
              <dt>Role</dt>
              <dd>
                {project.role} ({project.team.toLowerCase()})
              </dd>
            </div>
            <div>
              <dt>Stack</dt>
              <dd>{project.stack}</dd>
            </div>
          </dl>
        </header>

        <div className="ux-case__summary">
          <div className="ux-case__summary-col">
            <h4>Problem</h4>
            <p>{project.summary.problem}</p>
          </div>
          <div className="ux-case__summary-col">
            <h4>What I did</h4>
            <p>{project.summary.did}</p>
          </div>
          <div className="ux-case__summary-col">
            <h4>Result</h4>
            <p>{project.summary.result}</p>
          </div>
        </div>

        <div className="ux-case__links">
          {project.links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              target="_blank"
              rel="noopener noreferrer"
              className="ux-btn ux-btn--project"
              onClick={() => trackEvent('uiux_case_link', { project: project.id, label: l.label })}
            >
              {l.label}
              <span className="ux-visually-hidden"> (opens in a new tab)</span>
            </a>
          ))}
        </div>

        <div className="ux-layers">
          {project.layers.map((layer, idx) => {
            const key = `${project.id}-${layer.id}`;
            const isOpen = openLayers.has(key);
            return (
              <div key={key} className={`ux-layer${isOpen ? ' is-open' : ''}`} id={key}>
                <h4 className="ux-layer__heading">
                  <button
                    type="button"
                    id={`${key}-btn`}
                    aria-expanded={isOpen}
                    aria-controls={`${key}-panel`}
                    onClick={() => toggleLayer(key)}
                  >
                    <span className="ux-layer__title-wrap">
                      <span className="ux-layer__num">0{idx + 1}</span>
                      <span className="ux-layer__title">{layer.title}</span>
                    </span>
                    <span className="ux-layer__state" aria-hidden="true">
                      {isOpen ? 'Close layer' : 'Read layer'}
                    </span>
                  </button>
                </h4>
                <SlideDownDrawer
                  open={isOpen}
                  id={`${key}-panel`}
                  labelledBy={`${key}-btn`}
                >
                  <LayerBody layer={layer} project={project} />
                </SlideDownDrawer>
              </div>
            );
          })}
        </div>
      </div>
    </article>
  );
}

function CaseStudies({ openLayers, toggleLayer }) {
  return (
    <section id="cases" className="ux-cases" aria-labelledby="cases-title">
      <div className="ux-cases__intro">
        <h2 id="cases-title" className="ux-section-title">
          Case studies
        </h2>
        <p className="ux-cases__lede">
          Every project starts closed with a three-part summary for quick scanning. Open any layer
          below when you want the research, decisions or test notes.
        </p>
      </div>
      <div className="ux-cases__stack">
        {PROJECTS.map((p) => (
          <CasePanel
            key={p.id}
            project={p}
            openLayers={openLayers}
            toggleLayer={toggleLayer}
          />
        ))}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 4. Contact (#contact)                                               */
/* ------------------------------------------------------------------ */

const DIRECT_LINKS = [
  {
    channel: 'email',
    label: 'Email',
    value: 'adibnk11@gmail.com',
    action: 'Write an email',
    href: 'mailto:adibnk11@gmail.com',
  },
  {
    channel: 'whatsapp',
    label: 'WhatsApp',
    value: '+62 822-4103-3809',
    action: 'Message on WhatsApp',
    href: 'https://wa.me/6282241033809',
  },
  {
    channel: 'linkedin',
    label: 'LinkedIn',
    value: 'linkedin.com/in/m-adib-aulia-nurkhafif',
    action: 'Open LinkedIn profile',
    href: 'https://www.linkedin.com/in/m-adib-aulia-nurkhafif',
  },
  {
    channel: 'github',
    label: 'GitHub',
    value: 'github.com/1Frazel',
    action: 'Open GitHub profile',
    href: 'https://github.com/1Frazel',
  },
];

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function Contact() {
  const formRef = useRef(null);
  const [values, setValues] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState({});
  const [form, setForm] = useState({ status: 'idle', message: '' });
  const sending = form.status === 'sending';

  const validate = () => {
    const next = {};
    if (!values.name.trim()) {
      next.name = 'Enter your name so I know who to reply to.';
    }
    if (!values.email.trim()) {
      next.email = 'Enter an email address where I can reach you.';
    } else if (!EMAIL_PATTERN.test(values.email.trim())) {
      next.email = 'Enter a complete email address, such as name@company.com.';
    }
    if (!values.message.trim()) {
      next.message = 'Add a short note about the role or project.';
    }
    return next;
  };

  const onChange = (field) => (e) => {
    const val = e.target.value;
    setValues((prev) => ({ ...prev, [field]: val }));
    if (errors[field]) {
      setErrors((prev) => {
        const copy = { ...prev };
        delete copy[field];
        return copy;
      });
    }
  };

  const onSubmit = (e) => {
    e.preventDefault();
    const found = validate();
    if (Object.keys(found).length > 0) {
      setErrors(found);
      setForm({
        status: 'error',
        message: 'Check the highlighted fields above and try sending again.',
      });
      const firstField = Object.keys(found)[0];
      document.getElementById(`ux-${firstField}`)?.focus();
      return;
    }

    setErrors({});
    setForm({ status: 'sending', message: 'Sending your message now...' });
    trackEvent('contact_form_submit', { source: 'uiux_contact' });

    emailjs
      .sendForm('service_1jjdsvk', 'template_83t6kxr', formRef.current, 'qkYHUAd9cmK7BjIFb')
      .then(
        () => {
          trackEvent('contact_form_success', { source: 'uiux_contact' });
          setValues({ name: '', email: '', message: '' });
          setForm({
            status: 'success',
            message: 'Your message went through to adibnk11@gmail.com. I usually reply within two days.',
          });
        },
        () => {
          trackEvent('contact_form_error', { source: 'uiux_contact' });
          setForm({
            status: 'error',
            message:
              'The form service did not respond. Your message is still in the box, so you can retry or email adibnk11@gmail.com directly.',
          });
        }
      );
  };

  return (
    <section id="contact" className="ux-contact" aria-labelledby="contact-title">
      <div className="ux-contact__inner">
        <div className="ux-contact__intro">
          <h2 id="contact-title" className="ux-section-title">
            Contact
          </h2>
          <p className="ux-contact__lede">
            I am open to UI/UX designer, product designer and frontend engineer roles. Pick any
            direct channel below or send a message straight from the form.
          </p>
          <ul className="ux-contact__links">
            {DIRECT_LINKS.map((l) => (
              <li key={l.channel}>
                <a
                  href={l.href}
                  target={l.channel === 'email' ? undefined : '_blank'}
                  rel={l.channel === 'email' ? undefined : 'noopener noreferrer'}
                  onClick={() =>
                    trackEvent('contact_direct_click', {
                      source: 'uiux_contact',
                      channel: l.channel,
                    })
                  }
                >
                  <span className="ux-contact__meta">
                    <span className="ux-contact__label">{l.label}</span>
                    <span className="ux-contact__value">{l.value}</span>
                  </span>
                  <span className="ux-contact__action">{l.action}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <form
          ref={formRef}
          className="ux-form"
          onSubmit={onSubmit}
          noValidate
          aria-labelledby="form-title"
        >
          <h3 id="form-title" className="ux-form__title">
            Send a message
          </h3>

          <div className="ux-form__field">
            <label htmlFor="ux-name">Your name</label>
            <input
              id="ux-name"
              name="name"
              type="text"
              autoComplete="name"
              placeholder="Your name"
              value={values.name}
              onChange={onChange('name')}
              aria-invalid={errors.name ? 'true' : undefined}
              aria-describedby={errors.name ? 'ux-name-error' : undefined}
              required
              disabled={sending}
            />
            {errors.name && (
              <p id="ux-name-error" className="ux-form__field-error">
                Error: {errors.name}
              </p>
            )}
          </div>

          <div className="ux-form__field">
            <label htmlFor="ux-email">Your email</label>
            <input
              id="ux-email"
              name="email"
              type="email"
              autoComplete="email"
              placeholder="email@example.com"
              value={values.email}
              onChange={onChange('email')}
              aria-invalid={errors.email ? 'true' : undefined}
              aria-describedby={errors.email ? 'ux-email-error' : undefined}
              required
              disabled={sending}
            />
            {errors.email && (
              <p id="ux-email-error" className="ux-form__field-error">
                Error: {errors.email}
              </p>
            )}
          </div>

          <div className="ux-form__field">
            <label htmlFor="ux-message">Role or project details</label>
            <textarea
              id="ux-message"
              name="message"
              rows="5"
              placeholder="Drop your message here..."
              value={values.message}
              onChange={onChange('message')}
              aria-invalid={errors.message ? 'true' : undefined}
              aria-describedby={errors.message ? 'ux-message-error' : undefined}
              required
              disabled={sending}
            />
            {errors.message && (
              <p id="ux-message-error" className="ux-form__field-error">
                Error: {errors.message}
              </p>
            )}
          </div>

          {form.status !== 'idle' && (
            <p className={`ux-form__status is-${form.status}`} role="status" aria-live="polite">
              <strong>
                {form.status === 'sending' && 'Sending: '}
                {form.status === 'success' && 'Sent: '}
                {form.status === 'error' && 'Not sent: '}
              </strong>
              {form.message}
            </p>
          )}

          <button type="submit" className="ux-btn ux-btn--primary" disabled={sending}>
            {sending ? 'Sending message...' : 'Send message'}
          </button>
        </form>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Page shell                                                          */
/* ------------------------------------------------------------------ */

function UiUxPage({ onNavigateMain }) {
  const [active, setActive] = useState(0);
  const [expTab, setExpTab] = useState(0);
  const [workInView, setWorkInView] = useState(false);
  const [openLayers, setOpenLayers] = useState(() => new Set());

  const workSectionRef = useRef(null);

  useEffect(() => {
    const prevTitle = document.title;
    document.title = 'Muhammad Adib Aulia Nurkhafif · UI/UX Portfolio';
    document.documentElement.classList.add('ux-root');

    const preload = document.createElement('link');
    preload.rel = 'preload';
    preload.as = 'image';
    preload.href = ADIB_1;
    preload.setAttribute('fetchpriority', 'high');
    document.head.appendChild(preload);

    return () => {
      document.title = prevTitle;
      document.documentElement.classList.remove('ux-root');
      preload.remove();
    };
  }, []);

  // Crossfade page background to active project base while #work is in view
  useEffect(() => {
    const el = workSectionRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return undefined;
    const observer = new IntersectionObserver(
      ([entry]) => {
        setWorkInView(entry.isIntersecting);
      },
      { threshold: 0.35 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const openCaseLayer = useCallback((key, updateUrl = true) => {
    if (!ALL_LAYER_KEYS.has(key)) return;
    setOpenLayers((prev) => {
      if (prev.has(key)) return prev;
      const next = new Set(prev);
      next.add(key);
      return next;
    });
    if (updateUrl && window.location.hash !== `#${key}`) {
      window.history.pushState(null, '', `#${key}`);
    }
    trackEvent('uiux_layer_open', { layer: key });
    requestAnimationFrame(() => {
      const reduced =
        typeof window !== 'undefined' &&
        window.matchMedia &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      document.getElementById(key)?.scrollIntoView({
        behavior: reduced ? 'auto' : 'smooth',
        block: 'start',
      });
      document.getElementById(`${key}-btn`)?.focus({ preventScroll: true });
    });
  }, []);

  useEffect(() => {
    const syncFromHash = () => {
      const key = decodeURIComponent(window.location.hash.slice(1));
      if (ALL_LAYER_KEYS.has(key)) {
        openCaseLayer(key, false);
      }
    };
    syncFromHash();
    window.addEventListener('hashchange', syncFromHash);
    return () => window.removeEventListener('hashchange', syncFromHash);
  }, [openCaseLayer]);

  const toggleLayer = useCallback((key) => {
    setOpenLayers((prev) => {
      const next = new Set(prev);
      if (next.has(key)) {
        next.delete(key);
        if (window.location.hash === `#${key}`) {
          window.history.replaceState(null, '', window.location.pathname + window.location.search);
        }
      } else {
        next.add(key);
        window.history.replaceState(null, '', `#${key}`);
        trackEvent('uiux_layer_open', { layer: key });
      }
      return next;
    });
  }, []);

  useSectionReadingTracker({
    sectionId: 'top',
    sectionName: 'UI/UX Hero',
    eventPrefix: 'uiux_section',
  });
  useSectionReadingTracker({
    sectionId: 'work',
    sectionName: 'UI/UX Work',
    eventPrefix: 'uiux_section',
  });
  useSectionReadingTracker({
    sectionId: 'experience',
    sectionName: '99 Group Experience',
    eventPrefix: 'uiux_section',
  });
  useSectionReadingTracker({
    sectionId: 'cases',
    sectionName: 'UI/UX Case studies',
    eventPrefix: 'uiux_section',
  });
  useSectionReadingTracker({
    sectionId: 'contact',
    sectionName: 'UI/UX Contact',
    eventPrefix: 'uiux_section',
  });
  useCarouselSlideTracker({
    sectionId: 'work',
    category: 'uiux_work',
    items: PROJECTS.map((p) => ({ title: p.name, shortLabel: p.name, tag: p.index })),
    activeIndex: active,
  });
  useCarouselSlideTracker({
    sectionId: 'experience',
    category: 'uiux_99group_module',
    items: EXPERIENCE_MODULES.map((m) => ({ title: m.title, shortLabel: m.tab, tag: m.index })),
    activeIndex: expTab,
  });

  return (
    <div
      className="ux"
      data-page-project={workInView ? PROJECTS[active].id : 'neutral'}
    >
      <a href="#main" className="ux-skip">
        Skip to main content
      </a>
      <TopBar onNavigateMain={onNavigateMain} />
      <main id="main">
        <Hero />
        <WorkCarousel
          active={active}
          setActive={setActive}
          sectionRef={workSectionRef}
          onOpenCaseLayer={openCaseLayer}
        />
        <ExperienceSection activeTab={expTab} setActiveTab={setExpTab} />
        <CaseStudies openLayers={openLayers} toggleLayer={toggleLayer} />
        <Contact />
      </main>
      <footer className="ux-footer">
        <div className="ux-footer__inner">
          <p>Muhammad Adib Aulia Nurkhafif · Designed in Figma, built in React.</p>
          <a
            href={import.meta.env.BASE_URL || '/'}
            onClick={(e) => {
              e.preventDefault();
              onNavigateMain();
            }}
          >
            Back to main developer portfolio
          </a>
        </div>
      </footer>
    </div>
  );
}

export default UiUxPage;
