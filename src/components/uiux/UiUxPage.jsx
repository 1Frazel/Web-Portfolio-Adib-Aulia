import React, { useEffect, useRef, useState } from 'react';
import './uiux.css';

import PROFILE_IMG from '../../assets/IMG_PP-edit-bg.png';

import RESUMEEZ_P1 from '../../assets/ui-ux/Resumeez - page 1.png';
import RESUMEEZ_P2 from '../../assets/ui-ux/Resumeez - page 2.png';
import RESUMEEZ_P3 from '../../assets/ui-ux/Resumeez - page 3.png';
// import RESUMEEZ_P4 from '../../assets/ui-ux/Resumeez - page 4.png';

import KOMPAS_P1 from '../../assets/ui-ux/kompas - page 1.png';
import KOMPAS_P2 from '../../assets/ui-ux/kompas - page 2.png';

import RECIPEEZ_P1 from '../../assets/ui-ux/Recipeez - page 1.png';
import RECIPEEZ_P2 from '../../assets/ui-ux/Recipeez - page 2.png';

import COVER_1 from '../../assets/ui-ux/Cover Chapter 1.png';
import COVER_2 from '../../assets/ui-ux/Cover Chapter 2.png';
import COVER_3 from '../../assets/ui-ux/Cover Chapter 3.png';

import RAISO_IMG from '../../assets/RAISO.png';

import { AiOutlineArrowLeft } from 'react-icons/ai';
import { BsLinkedin, BsSunFill, BsMoonStarsFill } from 'react-icons/bs';
import {
  FaExternalLinkAlt,
  FaExpandAlt,
  FaTimes,
  FaChevronLeft,
  FaChevronRight,
  FaChevronDown,
  FaGithub,
  FaFigma,
  FaCheckCircle,
  FaExclamationTriangle,
  FaTimesCircle,
} from 'react-icons/fa';
import { MdEmail } from 'react-icons/md';
import { IoLogoWhatsapp } from 'react-icons/io';

import emailjs from '@emailjs/browser';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import {
  trackEvent,
  useCarouselSlideTracker,
  useSectionReadingTracker,
} from '../../utils/analytics';

const RESUMEEZ_BOARDS = [
    {
    src: COVER_1,
    title: 'Resumeez: System Architecture & Evaluation Summary',
    shortLabel: '01. Architecture',
    tag: '01 / 04',
  },
  {
    src: RESUMEEZ_P1,
    title: 'Resumeez: Overview, Problem & Preventive Solution',
    shortLabel: '01. Problem & Solution',
    tag: '02 / 04',
  },
  {
    src: RESUMEEZ_P2,
    title: "Resumeez: Design Decisions & Shneiderman's 8 Golden Rules",
    shortLabel: '02. Golden Rules',
    tag: '03 / 04',
  },
  {
    src: RESUMEEZ_P3,
    title: 'Resumeez: Usability Testing, QA & UX Iterations',
    shortLabel: '03. Testing & Fixes',
    tag: '04 / 04',
  },
];

const KOMPAS_BOARDS = [
  {
    src: COVER_2,
    title: 'Kompas.com: Research, IA, Wireframes & UI Redesign',
    shortLabel: '01. Kompas.com Case Study Cover',
    tag: '01 / 03',
  },
  {
    src: KOMPAS_P1,
    title: 'Kompas.com: Reader Interviews, Personas, Sitemap & Taskflow',
    shortLabel: '02. Research & IA',
    tag: '02 / 03',
  },
  {
    src: KOMPAS_P2,
    title: 'Kompas.com: Wireframes, Zoned Homepage & Article Detail',
    shortLabel: '03. UI Redesign',
    tag: '03 / 03',
  },
];

const RECIPEEZ_BOARDS = [
  {
    src: COVER_3,
    title: 'Recipeez: Overview, Problem & Solution',
    shortLabel: '01. Recipeez Case Study Cover',
    tag: '01 / 03',
  },
  {
    src: RECIPEEZ_P1,
    title: 'Recipeez: Competitive Audit & 5 Core Mobile Flows',
    shortLabel: '02. Flows & Audit',
    tag: '02 / 03',
  },
  {
    src: RECIPEEZ_P2,
    title: 'Recipeez: Mobile Screens, 3-Tab Recipe View & Android Build',
    shortLabel: '03. Mobile Screens',
    tag: '03 / 03',
  },
];

const RAISO_BOARDS = [
  {
    src: RAISO_IMG,
    title: 'RAiso: Stationery E-Commerce App (Axure RP & Android Java)',
    shortLabel: '01. App Showcase',
    tag: '01 / 01',
  },
];

const NINETY_NINE_MODULES = [
  {
    id: 'header-cms',
    badge: 'Navigation & Headless CMS',
    title: 'HeaderV2 & Strapi Property Review Module',
    job: 'Frontend Engineer Intern',
    corporation: '99 Group (Rumah123.com)',
    skills: 'React · Next.js · TypeScript · Strapi CMS · Responsive Breakpoints',
    problem:
      'Navigation menus and editorial property reviews required engineering deploys for content changes and behaved inconsistently between mobile drawers and desktop megamenus.',
    craft:
      'Engineered the cross-device HeaderV2 component in React and TypeScript, and connected a modular property review section to Strapi Headless CMS so editorial teams could publish independently.',
    domDetail: 'React · Next.js · TypeScript · Strapi CMS · Responsive Breakpoints',
  },
  {
    id: 'nsrp-flow',
    badge: 'High-Traffic Discovery',
    title: 'New Search Result Page (NSRP), Nearby POI & Matchmaker',
    job: 'Frontend Engineer Intern',
    corporation: '99 Group (Rumah123.com)',
    skills: 'Complex Filter State · Interactive POI Tabs · Conversion UI',
    problem:
      'Home buyers comparing dozens of listings suffered from filter fatigue when switching between price brackets, transit proximity, and property types.',
    craft:
      'Built the New Search Result Page cards, multi-parameter filter bars, Nearby Point-of-Interest (POI) tabs, and the Matchmaker recommendation UI for the Growth and Conversion squads.',
    domDetail: 'Complex Filter State · Interactive POI Tabs · Conversion UI',
  },
  {
    id: 'perf-seo',
    badge: 'Performance & Telemetry',
    title: 'Search Debouncing, Segment Analytics & 120+ Tickets Shipped',
    job: 'Frontend Engineer Intern',
    corporation: '99 Group (Rumah123.com)',
    skills: 'Debounced Async Input · Segment SDK · JSON-LD SEO · 120+ Tickets',
    problem:
      'Rapid keystrokes in location search fired redundant network requests, while product managers needed granular funnel telemetry to measure drop-offs.',
    craft:
      'Added input debouncing on property search, wired Segment SDK tracking events across key conversion buttons, embedded structured SEO schemas, and resolved over 120 sprint and bug tickets.',
    domDetail: 'Debounced Async Input · Segment SDK · JSON-LD SEO · 120+ Tickets',
  },
];

const WIZARD_STEPS = [
  {
    step: '01',
    name: 'Personal Info',
    title: '01. Personal Info',
    rule: 'Error Prevention & Mandatory Locks',
    desc: 'Locks progression until name, email, and reachable contact links pass format checks, preventing broken contact headers on exported PDFs.',
    sampleText:
      'M. Adib Aulia Nurkhafif | Jakarta | adibnk11@gmail.com | linkedin.com/in/m-adib-aulia-nurkhafif',
    wordCount: 10,
    status: 'complete',
  },
  {
    step: '02',
    name: 'Work Experience',
    title: '02. Work Experience',
    rule: 'Structured Action-Impact Bullets',
    desc: 'Replaces freeform text boxes with guided role, company, date dropdowns, and bullet prompts so work history stays aligned across pages.',
    sampleText:
      'Frontend Engineer Intern at 99 Group (Rumah123.com). Built HeaderV2 and New Search Result Page components in React and TypeScript.',
    wordCount: 19,
    status: 'complete',
  },
  {
    step: '03',
    name: 'Education',
    title: '03. Education',
    rule: 'Standardized Date & GPA Formatting',
    desc: 'Uses dropdown selectors for graduation timelines instead of manual text typing, cutting date parsing errors in ATS scanners.',
    sampleText: 'B.Sc. in Computer Science, BINUS University (2022 to 2026), GPA 3.60 / 4.00.',
    wordCount: 13,
    status: 'complete',
  },
  {
    step: '04',
    name: 'Areas of Expertise',
    title: '04. Areas of Expertise',
    rule: 'Reduce Short-Term Memory Load',
    desc: 'Groups technical and design skills into clean comma-separated tokens that PDF.js regex parsers extract without table-cell corruption.',
    sampleText: 'Figma, React, TypeScript, Next.js, Tailwind CSS, Usability Testing, Strapi CMS',
    wordCount: 10,
    status: 'complete',
  },
  {
    step: '05',
    name: 'Profile Summary',
    title: '05. Profile Summary',
    rule: 'Real-Time Regex Word-Threshold Check',
    desc: 'Evaluates whether the summary contains at least 5 valid dictionary words. Try toggling the sample states below to see how our checker explains warnings.',
    sampleText: 'Product designer and frontend engineer building accessible web applications.',
    wordCount: 9,
    status: 'complete',
  },
  {
    step: '06',
    name: 'Achievements',
    title: '06. Achievements',
    rule: 'Dedicated Slot Missing in Campus CV',
    desc: 'Our university generator omitted achievement sections entirely. We added a dedicated step so awards and certifications never get crammed into footnotes.',
    sampleText: 'Resolved 120+ production frontend tickets across Growth and Conversion teams.',
    wordCount: 10,
    status: 'complete',
  },
  {
    step: '07',
    name: 'Finish & Export',
    title: '07. Finish & Export',
    rule: 'Decoupled Preview vs. Explicit Download',
    desc: 'Renders a live JSON-to-DOM A4 preview first. PDF generation only triggers when the user explicitly clicks Download PDF.',
    sampleText: 'A4 Standard Template | Bilingual Toggle (EN / ID) | Ready for ATS Parse',
    wordCount: 12,
    status: 'complete',
  },
];

const RESUMEEZ_ITERATIONS = [
  {
    id: 'double-download',
    title: '01. Stopping Accidental Double Downloads',
    before:
      'In v1, opening the final preview step automatically fired the browser PDF download trigger. Testers who tweaked a typo and re-checked the preview ended up with 3 or 4 duplicate PDF files.',
    after:
      'We decoupled the live JSON-to-DOM preview state from the PDF export action. Users now inspect the rendered A4 sheet freely and trigger download only via an explicit primary button.',
    metricNote: 'Uncovered during 30-student UAT sessions (83.4% overall satisfaction).',
  },
  {
    id: 'language-barrier',
    title: '02. Clearing the English ATS Jargon Barrier',
    before:
      'Several Indonesian students hesitated on section labels like "Areas of Expertise" and "Professional Summary", leaving them under 5 words and triggering ATS warnings.',
    after:
      'We added an instant Bilingual UI Toggle (ID | EN) alongside contextual onboarding tooltips that show concrete phrasing examples right above the input field.',
    metricNote: 'Helped push System Usability Scale (SUS) to 69.83 (above the 68.0 benchmark).',
  },
  {
    id: 'input-ergonomics',
    title: '03. Replacing Manual Date Typing with Selectors',
    before:
      'Free-text date and city fields produced inconsistent formats ("Feb 25", "02/2025", "2025-02") that looked messy on the template and failed standardized parsing.',
    after:
      'We replaced manual date strings with structured Month/Year dropdown selectors and validated all 18 functional paths (XSS sanitization, 10k-char limits, 5MB PDF uploads).',
    metricNote: '18 / 18 Blackbox QA test cases passed without regression.',
  },
];

const KOMPAS_COMPARE_MODES = [
  {
    id: 'before',
    title: 'Kompas.com Before: Unbounded Ad Clutter',
  },
  {
    id: 'after',
    title: 'Kompas.com After: Zoned Reading Hierarchy',
  },
];

const RECIPEEZ_FLOWS = [
  {
    id: 'fridge-search',
    tabLabel: '01. Fridge-First Search',
    title: 'Dual Search & Bottom-Sheet Filter',
    screenTitle: 'Dual Search & Bottom-Sheet Filter',
    uxProblem:
      'Home cooks open a recipe app in two very different moods: sometimes they want a specific dish ("Chicken Satay"), and other times they just need to use up leftover eggs and spinach in the fridge.',
    uxDecision:
      'Instead of cluttering the top bar with 20 filter chips, I split search into two clear modes (Dish Name vs. Fridge Ingredients) and tucked 14 cuisines, 7 diets, and calorie sliders inside a thumb-friendly bottom sheet.',
    mockPreview: {
      header: 'Search Mode: By Fridge Ingredients',
      pills: ['Eggs (On Hand)', 'Spinach (On Hand)', 'Under 550 kcal', 'High Protein'],
      resultTitle: 'Spinach & Feta Frittata',
      resultMeta: 'Matches 2/2 fridge items · 20 mins · 410 kcal',
      actionLabel: 'Open 3-Tab Recipe View',
    },
  },
  {
    id: 'cooking-tabs',
    tabLabel: '02. 3-Tab Cooking View',
    title: 'Zero-Scroll Segmented Recipe Screen',
    screenTitle: 'Zero-Scroll Segmented Recipe Screen',
    uxProblem:
      'Benchmarking 5 competing apps (Yummly, Mealime, Paprika, Whisk, CookBook) showed one shared frustration: long vertical pages force cooks to scroll up and down with messy hands between the ingredient list and step 4.',
    uxDecision:
      'I divided the recipe detail screen into three fixed top tabs: Overview (macros & prep time), Ingredients (interactive checklist + Add to Cart), and Directions (numbered steps that fit on screen).',
    mockPreview: {
      header: 'Recipe Detail · 3-Tab Segmented View',
      pills: ['[Overview]', '[Ingredients (8)]', '[Directions (Active)]'],
      resultTitle: 'Step 2 of 4: Simmer Aromatics',
      resultMeta: 'No vertical page jump needed · Tap tab to check ingredient amounts',
      actionLabel: 'Save to Offline SQLite Cookbook',
    },
  },
  {
    id: 'meal-planner',
    tabLabel: '03. Calorie Planner & Room DB',
    title: 'Smart Meal Planner & 12-Week Android Build',
    screenTitle: 'Smart Meal Planner & 12-Week Android Build',
    uxProblem:
      'Planning three meals a day manually takes too much effort, and mobile network drops in grocery aisles break apps that rely purely on live API calls.',
    uxDecision:
      'Built a Calorie-Target Surprise Planner (auto-generating 3 daily meals via Spoonacular API) paired with manual slot editing. On the Android side, I wired Retrofit and Glide for async pagination and SQLite/Room for offline saved recipes.',
    mockPreview: {
      header: 'Daily Target: 2,000 kcal (3 Meals Linked to Cart)',
      pills: ['Breakfast: 480 kcal', 'Lunch: 720 kcal', 'Dinner: 690 kcal', 'Offline Sync: Ready'],
      resultTitle: '1,890 / 2,000 kcal Planned',
      resultMeta: 'Java · Android Studio · Retrofit · Glide · SQLite Room Persistence',
      actionLabel: 'Export Missing Items to Shopping Cart',
    },
  },
];

const ATS_SIM_ORDER = ['complete', 'warning', 'missing'];
const KOMPAS_MODE_ORDER = ['before', 'after'];
const COOKING_SUBTAB_ORDER = ['overview', 'ingredients', 'directions'];

const CV_LINK = 'https://bit.ly/m-adib-aulia-cv';
const UIUX_PORTFOLIO_LINK = 'https://bit.ly/m-adib-aulia-ui-ux-portfolio';

const KOMPAS_FIGMA_PROTO =
  'https://www.figma.com/proto/O7oRbA6cNiRxGkXuKVX9bB/Kompas-Wireframe-by-Adib-Aulia?node-id=1-2&p=f&t=OcjlrlyIwd5DUlij-0&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=1%3A2&show-proto-sidebar=1';

const RECIPEEZ_FIGMA_PROTO =
  'https://www.figma.com/proto/k3CICS4F5GYnR0f3elBDGt/Recipeez-UI-Mockup?node-id=37-2&p=f&t=hcedQNNFzDes10JI-1&scaling=scale-down&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=1%3A4';

const NAV_SECTIONS = [
  { id: 'uiux-hero', label: 'Overview' },
  { id: 'case-99group', label: '99 Group' },
  { id: 'case-resumeez', label: '01. Resumeez' },
  { id: 'case-kompas', label: '02. Kompas.com' },
  { id: 'case-recipeez', label: '03. Recipeez' },
  { id: 'uiux-contact', label: 'Contact' },
];

/**
 * Custom requestAnimationFrame smooth scroll helper.
 * Works reliably in Chrome & Brave even when Windows OS "Animate controls and elements" is disabled
 * (which causes Chromium to ignore native window.scrollTo({ behavior: 'smooth' })).
 */
function animateWindowScrollTo(targetY, durationMs = 460) {
  if (typeof window === 'undefined') return;
  const startY = window.scrollY || window.pageYOffset;
  const deltaY = targetY - startY;
  if (Math.abs(deltaY) < 4) return;

  const startTime = performance.now();
  function step(now) {
    const elapsed = now - startTime;
    const progress = Math.min(1, elapsed / durationMs);
    // Cubic ease-out curve
    const eased = 1 - Math.pow(1 - progress, 3);
    window.scrollTo(0, Math.round(startY + deltaY * eased));
    if (progress < 1) {
      window.requestAnimationFrame(step);
    }
  }
  window.requestAnimationFrame(step);
}

function DeckPreviewer({ sectionId, boards, projectName, onOpenLightbox }) {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = boards[activeIdx] || boards[0];

  // Integrate DeckPreviewer with PostHog useCarouselSlideTracker (views, 5s engaged reads, dwell time)
  useCarouselSlideTracker({
    sectionId,
    category: `uiux_deck_${projectName.toLowerCase().replace(/[^a-z0-9]/g, '')}`,
    items: boards,
    activeIndex: activeIdx,
    engagedThresholdSec: 5,
  });

  const handleSelectSlide = (nextIdx) => {
    if (nextIdx === activeIdx) return;
    const direction = nextIdx > activeIdx ? 'next' : 'prev';
    const board = boards[nextIdx];
    trackEvent('deck_inline_tab_switch', {
      project: projectName,
      from_index: activeIdx,
      to_index: nextIdx,
      direction,
      board_tag: board?.tag,
      board_title: board?.title,
    });
    setActiveIdx(nextIdx);
  };

  return (
    <div className="deck-previewer" aria-label={`${projectName} presentation boards`}>
      <div className="deck-previewer__header">
        <div>
          <span className="deck-previewer__eyebrow">
            Presentation Deck ({boards.length} {boards.length === 1 ? 'Board' : 'Boards'})
          </span>
          <h4 className="deck-previewer__title">{current.title}</h4>
        </div>

        {boards.length > 1 && (
          <div
            className="deck-previewer__tabs"
            role="tablist"
            aria-label={`${projectName} slide selector`}
          >
            {boards.map((board, idx) => (
              <button
                key={board.tag}
                type="button"
                role="tab"
                aria-selected={activeIdx === idx}
                className={`deck-tab-btn ${activeIdx === idx ? 'deck-tab-btn--active' : ''}`}
                onClick={() => handleSelectSlide(idx)}
              >
                {board.shortLabel}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* True Horizontal Sliding Carousel Track: Outgoing slide moves out while incoming slide moves in simultaneously */}
      <div className="uiux-slide-viewport">
        <div
          className="uiux-slide-track"
          style={{ transform: `translate3d(-${activeIdx * 100}%, 0, 0)` }}
        >
          {boards.map((board, idx) => (
            <div
              key={board.tag}
              className="uiux-slide-cell"
              aria-hidden={activeIdx !== idx}
            >
              <button
                type="button"
                tabIndex={activeIdx === idx ? 0 : -1}
                className="showcase-stage"
                onClick={() => onOpenLightbox(boards, idx, projectName)}
                aria-label={`Inspect ${board.title} in fullscreen lightbox`}
              >
                <img
                  src={board.src}
                  alt={board.title}
                  width="1280"
                  height="720"
                  loading="lazy"
                />
                <span className="showcase-stage__bar">
                  <strong>
                    Slide {board.tag}: {board.title}
                  </strong>
                  <span className="showcase-stage__zoom">
                    <FaExpandAlt aria-hidden="true" /> Inspect Fullscreen
                  </span>
                </span>
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function UiUxPage({ onNavigateMain }) {
  const [lightbox, setLightbox] = useState({
    open: false,
    items: [],
    index: 0,
    project: '',
  });
  const lightboxSessionRef = useRef({
    openedAt: 0,
    viewedIndices: new Set(),
  });
  const [isDarkMode, setIsDarkMode] = useState(() => {
    try {
      return localStorage.getItem('uiux-theme') === 'dark';
    } catch {
      return false;
    }
  });

  // Progressive disclosure & navigation states
  const [showFullBio, setShowFullBio] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('uiux-hero');
  const bioDrawerRef = useRef(null);

  // Horizontal Sliding Track Tab States
  // Note: activeWizardIdx defaults to 0 (01. Personal Info) per user feedback
  const [active99Tab, setActive99Tab] = useState(0);
  const [activeWizardIdx, setActiveWizardIdx] = useState(0);
  const [atsSimulationMode, setAtsSimulationMode] = useState('complete');
  const [activeIterationIdx, setActiveIterationIdx] = useState(0);
  const [kompasMode, setKompasMode] = useState('after');
  const [activeRecipeezIdx, setActiveRecipeezIdx] = useState(0);
  const [activeCookingSubTab, setActiveCookingSubTab] = useState('directions');

  // Contact Form UI States (R-27: idle, sending, success, error)
  const [formState, setFormState] = useState({
    status: 'idle',
    feedback: '',
  });
  const formRef = useRef();

  // =========================================================================
  // POSTHOG SECTION READING & DWELL TRACKERS (All 7 UI/UX Portfolio Sections)
  // =========================================================================
  useSectionReadingTracker({
    sectionId: 'uiux-hero',
    sectionName: 'UI/UX Editorial Hero',
    eventPrefix: 'section',
    milestones: [10, 30, 60],
  });

  useSectionReadingTracker({
    sectionId: 'case-99group',
    sectionName: '99 Group Production Spotlight',
    eventPrefix: 'case_study',
    milestones: [15, 30, 60],
    extraProps: { project: '99 Group (Rumah123.com)' },
  });

  useSectionReadingTracker({
    sectionId: 'case-resumeez',
    sectionName: 'Resumeez',
    eventPrefix: 'case_study',
    milestones: [15, 30, 60],
    extraProps: { project: 'Resumeez' },
  });

  useSectionReadingTracker({
    sectionId: 'case-kompas',
    sectionName: 'Kompas.com',
    eventPrefix: 'case_study',
    milestones: [15, 30, 60],
    extraProps: { project: 'Kompas.com' },
  });

  useSectionReadingTracker({
    sectionId: 'case-recipeez',
    sectionName: 'Recipeez',
    eventPrefix: 'case_study',
    milestones: [15, 30, 60],
    extraProps: { project: 'Recipeez' },
  });

  useSectionReadingTracker({
    sectionId: 'uiux-more',
    sectionName: 'RAiso Stationery App',
    eventPrefix: 'case_study',
    milestones: [15, 30, 60],
    extraProps: { project: 'RAiso' },
  });

  useSectionReadingTracker({
    sectionId: 'uiux-contact',
    sectionName: 'UI/UX Contact',
    eventPrefix: 'section',
    milestones: [10, 30],
  });

  // =========================================================================
  // POSTHOG CAROUSEL / WORKBENCH SLIDE DWELL & ENGAGED READ TRACKERS
  // =========================================================================
  useCarouselSlideTracker({
    sectionId: 'case-99group',
    category: 'uiux_99group_module',
    items: NINETY_NINE_MODULES,
    activeIndex: active99Tab,
    engagedThresholdSec: 5,
  });

  useCarouselSlideTracker({
    sectionId: 'case-resumeez',
    category: 'uiux_resumeez_wizard',
    items: WIZARD_STEPS,
    activeIndex: activeWizardIdx,
    engagedThresholdSec: 5,
  });

  useCarouselSlideTracker({
    sectionId: 'case-resumeez',
    category: 'uiux_resumeez_iteration',
    items: RESUMEEZ_ITERATIONS,
    activeIndex: activeIterationIdx,
    engagedThresholdSec: 5,
  });

  useCarouselSlideTracker({
    sectionId: 'case-kompas',
    category: 'uiux_kompas_anatomy',
    items: KOMPAS_COMPARE_MODES,
    activeIndex: KOMPAS_MODE_ORDER.indexOf(kompasMode),
    engagedThresholdSec: 5,
  });

  useCarouselSlideTracker({
    sectionId: 'case-recipeez',
    category: 'uiux_recipeez_flow',
    items: RECIPEEZ_FLOWS,
    activeIndex: activeRecipeezIdx,
    engagedThresholdSec: 5,
  });

  // Scroll-spy for active section indicator
  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return;

    const sectionElements = NAV_SECTIONS.map((s) => document.getElementById(s.id)).filter(Boolean);
    const spyObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-22% 0px -62% 0px', threshold: 0.05 }
    );

    sectionElements.forEach((el) => spyObserver.observe(el));
    return () => spyObserver.disconnect();
  }, []);

  // Track when the user scrolls to Resumeez's Testing, Metrics & Iteration block
  useEffect(() => {
    const metricsEl = document.getElementById('resumeez-metrics-bento');
    if (!metricsEl || typeof IntersectionObserver === 'undefined') return;

    let hasFired = false;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasFired) {
            hasFired = true;
            trackEvent('case_study_metrics_viewed', {
              project: 'Resumeez',
              subsection: 'Testing, Metrics & Iteration',
            });
          }
        });
      },
      { threshold: 0.3 }
    );

    observer.observe(metricsEl);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.classList.add('uiux-mode');
    window.scrollTo({ top: 0, behavior: 'instant' });
    return () => {
      document.body.classList.remove('uiux-mode');
      document.body.classList.remove('uiux-dark');
    };
  }, []);

  useEffect(() => {
    document.body.classList.toggle('uiux-dark', isDarkMode);
    try {
      localStorage.setItem('uiux-theme', isDarkMode ? 'dark' : 'light');
    } catch {
      // ignore storage errors
    }
  }, [isDarkMode]);

  const recordLightboxClose = (currentLightbox) => {
    if (!currentLightbox.open || currentLightbox.items.length === 0) return;
    const dwellSeconds = Math.max(
      1,
      Math.round((Date.now() - lightboxSessionRef.current.openedAt) / 1000)
    );
    const activeBoard = currentLightbox.items[currentLightbox.index];
    trackEvent('lightbox_close', {
      project: currentLightbox.project,
      last_board_title: activeBoard?.title,
      last_board_tag: activeBoard?.tag,
      dwell_seconds: dwellSeconds,
      slides_viewed_count: lightboxSessionRef.current.viewedIndices.size,
    });
  };

  useEffect(() => {
    function handleKeyDown(e) {
      if (e.key === 'Escape' && mobileMenuOpen) {
        setMobileMenuOpen(false);
      }
      if (!lightbox.open) return;
      if (e.key === 'Escape') {
        recordLightboxClose(lightbox);
        setLightbox((prev) => ({ ...prev, open: false }));
      } else if (e.key === 'ArrowRight' && lightbox.items.length > 1) {
        const nextIndex = (lightbox.index + 1) % lightbox.items.length;
        lightboxSessionRef.current.viewedIndices.add(nextIndex);
        trackEvent('lightbox_slide_change', {
          project: lightbox.project,
          from_index: lightbox.index,
          to_index: nextIndex,
          board_title: lightbox.items[nextIndex]?.title,
          board_tag: lightbox.items[nextIndex]?.tag,
          direction: 'next',
          method: 'keyboard',
        });
        setLightbox((prev) => ({
          ...prev,
          index: nextIndex,
        }));
      } else if (e.key === 'ArrowLeft' && lightbox.items.length > 1) {
        const prevIndex = (lightbox.index - 1 + lightbox.items.length) % lightbox.items.length;
        lightboxSessionRef.current.viewedIndices.add(prevIndex);
        trackEvent('lightbox_slide_change', {
          project: lightbox.project,
          from_index: lightbox.index,
          to_index: prevIndex,
          board_title: lightbox.items[prevIndex]?.title,
          board_tag: lightbox.items[prevIndex]?.tag,
          direction: 'prev',
          method: 'keyboard',
        });
        setLightbox((prev) => ({
          ...prev,
          index: prevIndex,
        }));
      }
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightbox, mobileMenuOpen]);

  const openLightbox = (items, index, projectName) => {
    lightboxSessionRef.current = {
      openedAt: Date.now(),
      viewedIndices: new Set([index]),
    };
    const board = items[index];
    trackEvent('lightbox_open', {
      project: projectName,
      board_title: board?.title,
      board_tag: board?.tag,
      board_index: index,
    });
    setLightbox({ open: true, items, index, project: projectName });
  };

  const closeLightbox = () => {
    recordLightboxClose(lightbox);
    setLightbox((prev) => ({ ...prev, open: false }));
  };

  const nextSlide = (e) => {
    e.stopPropagation();
    const nextIndex = (lightbox.index + 1) % lightbox.items.length;
    lightboxSessionRef.current.viewedIndices.add(nextIndex);
    trackEvent('lightbox_slide_change', {
      project: lightbox.project,
      from_index: lightbox.index,
      to_index: nextIndex,
      board_title: lightbox.items[nextIndex]?.title,
      board_tag: lightbox.items[nextIndex]?.tag,
      direction: 'next',
      method: 'button',
    });
    setLightbox((prev) => ({
      ...prev,
      index: nextIndex,
    }));
  };

  const prevSlide = (e) => {
    e.stopPropagation();
    const prevIndex = (lightbox.index - 1 + lightbox.items.length) % lightbox.items.length;
    lightboxSessionRef.current.viewedIndices.add(prevIndex);
    trackEvent('lightbox_slide_change', {
      project: lightbox.project,
      from_index: lightbox.index,
      to_index: prevIndex,
      board_title: lightbox.items[prevIndex]?.title,
      board_tag: lightbox.items[prevIndex]?.tag,
      direction: 'prev',
      method: 'button',
    });
    setLightbox((prev) => ({
      ...prev,
      index: prevIndex,
    }));
  };

  const handleToggleTheme = () => {
    const nextDark = !isDarkMode;
    trackEvent('uiux_theme_toggle', {
      to_theme: nextDark ? 'dark' : 'light',
    });
    setIsDarkMode(nextDark);
  };

  const handleQuickJump = (sectionHash, label) => {
    setMobileMenuOpen(false);
    trackEvent('uiux_quick_jump_click', {
      target_section: sectionHash,
      label,
    });
  };

  const handleBioToggle = () => {
    const nextOpen = !showFullBio;
    setShowFullBio(nextOpen);
    trackEvent('uiux_bio_toggle', {
      expanded: nextOpen,
      action: nextOpen ? 'expand_scroll_down' : 'collapse',
    });

    if (nextOpen) {
      window.setTimeout(() => {
        if (bioDrawerRef.current) {
          const rect = bioDrawerRef.current.getBoundingClientRect();
          const currentScroll = window.scrollY || window.pageYOffset;
          const desiredScroll = Math.max(currentScroll + 115, currentScroll + rect.top - 140);
          animateWindowScrollTo(desiredScroll, 480);
        }
      }, 60);
    }
  };

  const handleMobileMenuToggle = () => {
    const nextOpen = !mobileMenuOpen;
    setMobileMenuOpen(nextOpen);
    trackEvent('uiux_mobile_menu_toggle', {
      expanded: nextOpen,
    });
  };

  const handleSendEmail = (e) => {
    e.preventDefault();
    setFormState({
      status: 'sending',
      feedback: 'Sending your message...',
    });
    trackEvent('contact_form_submit', {
      source: 'uiux_contact',
    });
    emailjs
      .sendForm('service_1jjdsvk', 'template_83t6kxr', formRef.current, 'qkYHUAd9cmK7BjIFb')
      .then(
        () => {
          trackEvent('contact_form_success', {
            source: 'uiux_contact',
          });
          setFormState({
            status: 'success',
            feedback: 'Thanks for reaching out! Your message has been sent to adibnk11@gmail.com.',
          });
          toast.success('Message sent!', {
            position: 'top-center',
            autoClose: 3000,
          });
          e.target.reset();
        },
        () => {
          trackEvent('contact_form_error', {
            source: 'uiux_contact',
          });
          setFormState({
            status: 'error',
            feedback:
              'Could not send via form right now. Please email adibnk11@gmail.com or message me on WhatsApp directly.',
          });
          toast.error('Failed to send message. Please use direct email or WhatsApp.', {
            position: 'top-center',
            autoClose: 3000,
          });
        }
      );
  };

  const atsSimIndex = ATS_SIM_ORDER.indexOf(atsSimulationMode);
  const kompasModeIndex = KOMPAS_MODE_ORDER.indexOf(kompasMode);
  const cookingSubTabIndex = COOKING_SUBTAB_ORDER.indexOf(activeCookingSubTab);

  return (
    <div className="uiux-page">
      {/* STICKY TOP BAR */}
      <div className="uiux-topbar" role="banner">
        <div className="uiux-container uiux-topbar__inner">
          <a
            href="#uiux-hero"
            className="uiux-brand"
            onClick={() => handleQuickJump('#uiux-hero', 'Overview')}
          >
            <span className="uiux-brand__mono">UI/UX + FE</span>
            <span className="uiux-brand__title">Adib Aulia</span>
          </a>

          <div
            className="uiux-quick-jump"
            role="navigation"
            aria-label="Case study sections"
          >
            {NAV_SECTIONS.map((sec) => (
              <a
                key={sec.id}
                href={`#${sec.id}`}
                className={activeSection === sec.id ? 'is-active' : ''}
                onClick={() => handleQuickJump(`#${sec.id}`, sec.label)}
              >
                {sec.label}
              </a>
            ))}
          </div>

          <div className="uiux-topbar__actions">
            <button
              type="button"
              className="uiux-mobile-jump-btn"
              aria-expanded={mobileMenuOpen}
              aria-controls="uiux-mobile-nav-sheet"
              onClick={handleMobileMenuToggle}
            >
              <span>Sections</span>
              <FaChevronDown
                aria-hidden="true"
                className={`uiux-chevron ${mobileMenuOpen ? 'is-open' : ''}`}
              />
            </button>

            <button
              type="button"
              onClick={handleToggleTheme}
              className="uiux-theme-btn"
              aria-pressed={isDarkMode}
              title={isDarkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              aria-label={isDarkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            >
              {isDarkMode ? (
                <BsSunFill aria-hidden="true" />
              ) : (
                <BsMoonStarsFill aria-hidden="true" />
              )}
              <span>{isDarkMode ? 'Light' : 'Dark'}</span>
            </button>

            <button type="button" onClick={onNavigateMain} className="uiux-switch-btn">
              <AiOutlineArrowLeft aria-hidden="true" />
              <span className="uiux-switch-btn__text">Dev Portfolio</span>
            </button>
          </div>
        </div>

        {/* MOBILE SECTION DRAWER */}
        {mobileMenuOpen && (
          <div
            id="uiux-mobile-nav-sheet"
            className="uiux-mobile-sheet"
            role="navigation"
            aria-label="Mobile section navigation"
          >
            <div className="uiux-container uiux-mobile-sheet__grid">
              {NAV_SECTIONS.map((sec) => (
                <a
                  key={sec.id}
                  href={`#${sec.id}`}
                  className={`uiux-mobile-sheet__link ${
                    activeSection === sec.id ? 'is-active' : ''
                  }`}
                  onClick={() => handleQuickJump(`#${sec.id}`, sec.label)}
                >
                  {sec.label}
                </a>
              ))}
            </div>
          </div>
        )}
      </div>

      <main>
        {/* =====================================================================
            1. HUMAN EDITORIAL HERO (First-person voice, animated bio scroll-down)
            ===================================================================== */}
        <section id="uiux-hero" className="uiux-hero">
          <div className="uiux-container">
            <div className="uiux-hero__grid">
              <div className="uiux-hero__main">
                <p className="uiux-kicker">
                  M. Adib Aulia Nurkhafif · UI/UX Designer &amp; Frontend Engineer
                </p>
                <h1 className="uiux-hero__headline">
                  I design interfaces that untangle messy data, then build them in front-end production.
                </h1>
                <p className="uiux-hero__lead">
                  Most design handoffs break when a static Figma frame meets real API payloads, edge
                  cases, and narrow phone screens. Over the past year at{' '}
                  <strong>99 Group (Rumah123.com)</strong> and at <strong>BINUS University</strong>,
                  I have worked on both sides: interviewing users, mapping flows, and writing the
                  TypeScript and Android code that ships them.
                </p>

                <div className="uiux-cta-row">
                  <a
                    href="#case-resumeez"
                    className="uiux-btn uiux-btn--primary"
                    onClick={() =>
                      trackEvent('uiux_hero_cta_click', {
                        label: 'Jump to Case Studies',
                        target_section: '#case-resumeez',
                      })
                    }
                  >
                    Jump to Case Studies
                  </a>
                  <a
                    href={CV_LINK}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="uiux-btn uiux-btn--secondary"
                    onClick={() =>
                      trackEvent('cv_download_click', {
                        source: 'uiux_hero',
                        target_url: CV_LINK,
                      })
                    }
                  >
                    View CV <FaExternalLinkAlt aria-hidden="true" />
                  </a>
                  <a
                    href={UIUX_PORTFOLIO_LINK}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="uiux-btn uiux-btn--secondary"
                    onClick={() =>
                      trackEvent('portfolio_pdf_download_click', {
                        source: 'uiux_hero',
                        target_url: UIUX_PORTFOLIO_LINK,
                      })
                    }
                  >
                    UI/UX Portfolio <FaExternalLinkAlt aria-hidden="true" />
                  </a>
                </div>
              </div>

              {/* Compact Studio Identity Card with Smooth Scroll-Down Expand Animation */}
              <aside className="uiux-hero__aside" aria-label="Designer profile and toolkit">
                <div className="uiux-author-row">
                  <div className="uiux-author-avatar">
                    <img
                      src={PROFILE_IMG}
                      alt="M. Adib Aulia Nurkhafif"
                      width="68"
                      height="68"
                      fetchpriority="high"
                    />
                  </div>
                  <div className="uiux-author-info">
                    <h2>M. Adib Aulia Nurkhafif</h2>
                    <p>Jakarta, Indonesia · Available for UI/UX &amp; Frontend roles</p>
                    <div className="uiux-author-links">
                      <a
                        href="https://www.linkedin.com/in/m-adib-aulia-nurkhafif"
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() =>
                          trackEvent('social_click', {
                            platform: 'linkedin',
                            location: 'uiux_hero_aside',
                          })
                        }
                      >
                        LinkedIn
                      </a>
                      <span aria-hidden="true">·</span>
                      <a
                        href="https://github.com/1Frazel"
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() =>
                          trackEvent('social_click', {
                            platform: 'github',
                            location: 'uiux_hero_aside',
                          })
                        }
                      >
                        GitHub
                      </a>
                      <span aria-hidden="true">·</span>
                      <a
                        href="#uiux-contact"
                        onClick={() =>
                          trackEvent('uiux_quick_jump_click', {
                            target_section: '#uiux-contact',
                            label: 'Hero Aside Contact',
                          })
                        }
                      >
                        Contact
                      </a>
                    </div>
                  </div>
                </div>

                <div className="uiux-core-pillars">
                  <div className="uiux-pillar">
                    <span className="uiux-pillar__label">Design &amp; Research</span>
                    <p>Figma, Axure RP, User Interviews, Wireframing, Usability &amp; UAT Testing</p>
                  </div>
                  <div className="uiux-pillar">
                    <span className="uiux-pillar__label">Frontend &amp; Mobile</span>
                    <p>React, Next.js, TypeScript, Tailwind CSS, Strapi CMS, Java (Android)</p>
                  </div>
                </div>

                <button
                  type="button"
                  className="uiux-bio-toggle"
                  aria-expanded={showFullBio}
                  aria-controls="uiux-bio-drawer"
                  onClick={handleBioToggle}
                >
                  <span>
                    {showFullBio
                      ? 'Hide academic & credential details'
                      : 'View education & full credential spec'}
                  </span>
                  <FaChevronDown
                    aria-hidden="true"
                    className={`uiux-chevron ${showFullBio ? 'is-open' : ''}`}
                  />
                </button>

                <div
                  id="uiux-bio-drawer"
                  ref={bioDrawerRef}
                  className={`uiux-bio-drawer ${showFullBio ? 'is-open' : ''}`}
                  aria-hidden={!showFullBio}
                >
                  <div className="uiux-bio-drawer__inner">
                    <dl className="uiux-meta-dl">
                      <div>
                        <dt>Industry Experience</dt>
                        <dd>Frontend Engineer Intern, 99 Group (02/2025 to 02/2026)</dd>
                      </div>
                      <div>
                        <dt>Education</dt>
                        <dd>
                          B.Sc. Computer Science, BINUS University (2022 to 2026 · GPA 3.60 / 4.00)
                        </dd>
                      </div>
                      <div>
                        <dt>Testing &amp; Architecture</dt>
                        <dd>
                          System Usability Scale (SUS), Blackbox QA, REST APIs, SQLite/Room, SEO
                        </dd>
                      </div>
                    </dl>
                  </div>
                </div>
              </aside>
            </div>
          </div>
        </section>

        {/* =====================================================================
            2. PRODUCTION SPOTLIGHT: 1 YEAR AT 99 GROUP (RUMAH123.COM)
            ===================================================================== */}
        <section id="case-99group" className="case-section">
          <div className="uiux-container">
            <div className="spotlight-band">
              <div className="spotlight-band__header">
                <div>
                  <span className="case-eyebrow">
                    Production Engineering Spotlight · 02/2025 to 02/2026
                  </span>
                  <h2 className="case-title">
                    One Year Shipping Frontend Architecture at 99 Group (Rumah123.com)
                  </h2>
                  <p className="case-pitch">
                    Good UI design only counts if it survives production traffic. As a Frontend
                    Engineer Intern working across the Growth, Conversion, and Consumer teams, I
                    built and maintained high-traffic property search interfaces in React, Next.js,
                    TypeScript, and Strapi CMS.
                  </p>
                </div>

                <div className="spotlight-stats" aria-label="99 Group key outcomes">
                  <div className="spotlight-stat">
                    <strong>12 Mos</strong>
                    <span>Agile Scrum Internship</span>
                  </div>
                  <div className="spotlight-stat">
                    <strong>120+</strong>
                    <span>Sprint &amp; Bug Tickets Shipped</span>
                  </div>
                  <div className="spotlight-stat">
                    <strong>3 Squads</strong>
                    <span>Growth, Conversion, Consumer</span>
                  </div>
                </div>
              </div>

              {/* Interactive Production Module Workbench with Horizontal Sliding Track */}
              <div className="workbench-card">
                <div className="workbench-card__bar">
                  <span className="workbench-card__tag">
                    Interactive Production Breakdown · Select a shipped module
                  </span>
                  <div
                    className="workbench-tabs"
                    role="tablist"
                    aria-label="99 Group shipped frontend modules"
                  >
                    {NINETY_NINE_MODULES.map((mod, idx) => (
                      <button
                        key={mod.id}
                        type="button"
                        role="tab"
                        aria-selected={active99Tab === idx}
                        className={`workbench-tab ${active99Tab === idx ? 'is-active' : ''}`}
                        onClick={() => {
                          if (idx === active99Tab) return;
                          const direction = idx > active99Tab ? 'next' : 'prev';
                          trackEvent('99group_module_tab_click', {
                            module_id: mod.id,
                            module_title: mod.title,
                            from_index: active99Tab,
                            to_index: idx,
                            direction,
                          });
                          setActive99Tab(idx);
                        }}
                      >
                        {mod.badge}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="uiux-slide-viewport">
                  <div
                    className="uiux-slide-track"
                    style={{ transform: `translate3d(-${active99Tab * 100}%, 0, 0)` }}
                  >
                    {NINETY_NINE_MODULES.map((mod, idx) => (
                      <div
                        key={mod.id}
                        className="uiux-slide-cell spotlight-module-panel"
                        role="tabpanel"
                        aria-hidden={active99Tab !== idx}
                      >
                        <div className="spotlight-module-panel__main">
                          <h3>{mod.title}</h3>
                          <div className="spotlight-pair">
                            <div className="spotlight-pair__col">
                              <span className="spotlight-pair__label">
                                The UX &amp; Engineering Friction
                              </span>
                              <p>{mod.problem}</p>
                            </div>
                            <div className="spotlight-pair__col">
                              <span className="spotlight-pair__label">
                                What I Built &amp; Shipped
                              </span>
                              <p>{mod.craft}</p>
                            </div>
                          </div>
                        </div>
                        <div className="spotlight-module-panel__footer">
                          <span className="dom-spec-pill">{mod.domDetail}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* =====================================================================
            3. CASE STUDY 01: RESUMEEZ (Interactive Wizard & ATS Rule Workbench)
            ===================================================================== */}
        <section id="case-resumeez" className="case-section">
          <div className="uiux-container">
            <div className="project-shell">
              <div className="case-header-row">
                <div>
                  <span className="case-eyebrow">
                    Case Study 01 · UI/UX Designer &amp; QA Lead (Team of 3)
                  </span>
                  <h2 className="case-title">
                    Resumeez: Stopping Bad CV Formatting Before It Happens
                  </h2>
                  <p className="case-pitch">
                    When my university classmates prepared for internship applications, the campus
                    auto-CV generator dumped their profiles across five half-empty pages and gave
                    zero feedback on whether an Applicant Tracking System (ATS) could read the PDF.
                    We built a guided builder and rule-based PDF.js evaluator to fix both.
                  </p>
                </div>

                <div className="uiux-cta-row">
                  <a
                    href="https://portfolio-thesis.firebaseapp.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="uiux-btn uiux-btn--primary"
                    onClick={() =>
                      trackEvent('case_study_cta_click', {
                        project: 'Resumeez',
                        label: 'Try Live Resumeez App',
                        target_url: 'https://portfolio-thesis.firebaseapp.com/',
                      })
                    }
                  >
                    Try Live Resumeez App <FaExternalLinkAlt aria-hidden="true" />
                  </a>
                </div>
              </div>

              <div className="narrative-trio">
                <article className="narrative-card">
                  <span className="narrative-card__kicker">Why the Campus Tool Failed</span>
                  <h3>Five scattered pages and no room for achievements</h3>
                  <p>
                    Our campus portal exported student resumes with huge margins that stretched two
                    semesters of coursework across five pages. Worse, it lacked a dedicated section
                    for competitions or projects, and students had no way to check if their uploaded
                    PDF text was actually extractable by hiring software.
                  </p>
                </article>

                <article className="narrative-card">
                  <span className="narrative-card__kicker">Preventive Builder Architecture</span>
                  <h3>Constraining layout while keeping live A4 feedback</h3>
                  <p>
                    Instead of letting users drag text boxes around and accidentally break ATS
                    columns, I designed a split-screen editor in React and TypeScript. The left pane
                    walks through 7 focused steps; the right pane renders a live JSON-to-DOM preview
                    across 2 standardized, single-column-safe templates.
                  </p>
                </article>

                <article className="narrative-card">
                  <span className="narrative-card__kicker">Explainable PDF.js Evaluator</span>
                  <h3>Showing exactly why a section failed</h3>
                  <p>
                    Opaque percentage scores frustrate job seekers. When a user uploads an existing
                    resume, our checker extracts the raw text streams via <code>PDF.js</code> and
                    runs regex word-threshold rules across 6 core categories, flagging whether each
                    section is Complete, Header-Only, or Missing.
                  </p>
                </article>
              </div>

              {/* INTERACTIVE WORKBENCH 01: 7-Step Wizard (Default: 01 Personal Info) + Live ATS Rule Simulator */}
              <div className="workbench-card">
                <div className="workbench-card__bar">
                  <div>
                    <span className="workbench-card__tag">
                      Interactive Component Demo · Shneiderman&apos;s 8 Golden Rules in Action
                    </span>
                    <h3 className="workbench-card__heading">
                      Step through the 7-stage wizard and test the ATS regex rule engine
                    </h3>
                  </div>
                </div>

                <div className="wizard-workbench">
                  <div
                    className="wizard-step-list"
                    role="tablist"
                    aria-label="Resumeez 7-step guided wizard"
                  >
                    {WIZARD_STEPS.map((item, idx) => (
                      <button
                        key={item.step}
                        type="button"
                        role="tab"
                        aria-selected={activeWizardIdx === idx}
                        className={`wizard-step-btn ${activeWizardIdx === idx ? 'is-active' : ''}`}
                        onClick={() => {
                          if (idx === activeWizardIdx) return;
                          const direction = idx > activeWizardIdx ? 'next' : 'prev';
                          trackEvent('resumeez_wizard_step_click', {
                            step: item.step,
                            name: item.name,
                            rule: item.rule,
                            from_index: activeWizardIdx,
                            to_index: idx,
                            direction,
                          });
                          setActiveWizardIdx(idx);
                        }}
                      >
                        <span className="wizard-step-btn__num">{item.step}</span>
                        <span className="wizard-step-btn__name">{item.name}</span>
                      </button>
                    ))}
                  </div>

                  <div className="wizard-inspector" role="tabpanel">
                    {/* Sliding Track for the 7 Wizard Steps */}
                    <div className="uiux-slide-viewport">
                      <div
                        className="uiux-slide-track"
                        style={{ transform: `translate3d(-${activeWizardIdx * 100}%, 0, 0)` }}
                      >
                        {WIZARD_STEPS.map((stepItem, idx) => (
                          <div
                            key={stepItem.step}
                            className="uiux-slide-cell wizard-step-slide"
                            aria-hidden={activeWizardIdx !== idx}
                          >
                            <span className="wizard-inspector__eyebrow">
                              Step {stepItem.step} of 07 · UX Rule: {stepItem.rule}
                            </span>
                            <h4>{stepItem.name}</h4>
                            <p>{stepItem.desc}</p>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="ats-sim-controls">
                      <span className="ats-sim-controls__label">
                        Simulate PDF.js Parse State for {WIZARD_STEPS[activeWizardIdx].name}:
                      </span>
                      <div
                        className="ats-sim-pills"
                        role="tablist"
                        aria-label="Simulate ATS score state"
                      >
                        <button
                          type="button"
                          role="tab"
                          aria-selected={atsSimulationMode === 'complete'}
                          className={`ats-pill ${
                            atsSimulationMode === 'complete' ? 'is-active' : ''
                          }`}
                          onClick={() => {
                            if (atsSimulationMode === 'complete') return;
                            trackEvent('resumeez_ats_sim_toggle', {
                              step: WIZARD_STEPS[activeWizardIdx].step,
                              step_name: WIZARD_STEPS[activeWizardIdx].name,
                              from_state: atsSimulationMode,
                              to_state: 'complete',
                              direction: 'prev',
                            });
                            setAtsSimulationMode('complete');
                          }}
                        >
                          &ge;5 Words (Pass)
                        </button>
                        <button
                          type="button"
                          role="tab"
                          aria-selected={atsSimulationMode === 'warning'}
                          className={`ats-pill ${
                            atsSimulationMode === 'warning' ? 'is-active' : ''
                          }`}
                          onClick={() => {
                            if (atsSimulationMode === 'warning') return;
                            const direction = atsSimulationMode === 'complete' ? 'next' : 'prev';
                            trackEvent('resumeez_ats_sim_toggle', {
                              step: WIZARD_STEPS[activeWizardIdx].step,
                              step_name: WIZARD_STEPS[activeWizardIdx].name,
                              from_state: atsSimulationMode,
                              to_state: 'warning',
                              direction,
                            });
                            setAtsSimulationMode('warning');
                          }}
                        >
                          &lt;5 Words (Warning)
                        </button>
                        <button
                          type="button"
                          role="tab"
                          aria-selected={atsSimulationMode === 'missing'}
                          className={`ats-pill ${
                            atsSimulationMode === 'missing' ? 'is-active' : ''
                          }`}
                          onClick={() => {
                            if (atsSimulationMode === 'missing') return;
                            trackEvent('resumeez_ats_sim_toggle', {
                              step: WIZARD_STEPS[activeWizardIdx].step,
                              step_name: WIZARD_STEPS[activeWizardIdx].name,
                              from_state: atsSimulationMode,
                              to_state: 'missing',
                              direction: 'next',
                            });
                            setAtsSimulationMode('missing');
                          }}
                        >
                          Missing Header
                        </button>
                      </div>
                    </div>

                    {/* Sliding Track for the 3 ATS Simulation States */}
                    <div className="uiux-slide-viewport">
                      <div
                        className="uiux-slide-track"
                        style={{ transform: `translate3d(-${atsSimIndex * 100}%, 0, 0)` }}
                      >
                        <div
                          className="uiux-slide-cell"
                          aria-hidden={atsSimulationMode !== 'complete'}
                        >
                          <div className="ats-live-preview ats-live-preview--complete">
                            <div className="ats-live-preview__status">
                              <FaCheckCircle aria-hidden="true" />
                              <strong>Complete Section (&ge;5 valid words extracted)</strong>
                            </div>
                            <code className="ats-live-preview__code">
                              {`Extracted Stream: "${WIZARD_STEPS[activeWizardIdx].sampleText}" (${WIZARD_STEPS[activeWizardIdx].wordCount} valid words -> PASS)`}
                            </code>
                          </div>
                        </div>

                        <div
                          className="uiux-slide-cell"
                          aria-hidden={atsSimulationMode !== 'warning'}
                        >
                          <div className="ats-live-preview ats-live-preview--warning">
                            <div className="ats-live-preview__status">
                              <FaExclamationTriangle aria-hidden="true" />
                              <strong>
                                Header-Only Warning (&lt;5 words detected after heading)
                              </strong>
                            </div>
                            <code className="ats-live-preview__code">
                              {`Extracted Stream: "${WIZARD_STEPS[activeWizardIdx].name}: N/A" (1 valid word -> FLAGGED: Add concrete details)`}
                            </code>
                          </div>
                        </div>

                        <div
                          className="uiux-slide-cell"
                          aria-hidden={atsSimulationMode !== 'missing'}
                        >
                          <div className="ats-live-preview ats-live-preview--missing">
                            <div className="ats-live-preview__status">
                              <FaTimesCircle aria-hidden="true" />
                              <strong>
                                Missing Section (Heading token not found in PDF stream)
                              </strong>
                            </div>
                            <code className="ats-live-preview__code">
                              {`Extracted Stream: null (Regex could not locate "${WIZARD_STEPS[activeWizardIdx].name}" section header)`}
                            </code>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* TESTING & ITERATION BLOCK: Stated ONCE cleanly with Horizontal Sliding Track */}
              <div id="resumeez-metrics-bento" className="testing-story-grid">
                <div className="testing-story-grid__metrics">
                  <span className="case-eyebrow">What Happened When 30 Students Tested v1</span>
                  <h3>Why 30% of early testers hit friction, and how we fixed it</h3>
                  <p>
                    We evaluated Resumeez with 30 university students alongside blackbox QA
                    scenarios. While most testers completed their CV on the first try, watching the
                    remaining 30% struggle exposed three concrete UX flaws that we fixed in v2.
                  </p>

                  <div className="verified-metrics-row" aria-label="Verified testing metrics">
                    <div className="verified-metric">
                      <span className="verified-metric__num verified-metric__num--accent">
                        83.4%
                      </span>
                      <span className="verified-metric__label">
                        UAT agreement across 30 student respondents
                      </span>
                    </div>
                    <div className="verified-metric">
                      <span className="verified-metric__num">69.83</span>
                      <span className="verified-metric__label">
                        System Usability Scale (Grade C+, above 68.0 benchmark)
                      </span>
                    </div>
                    <div className="verified-metric">
                      <span className="verified-metric__num">18 / 18</span>
                      <span className="verified-metric__label">
                        Blackbox QA checks passed (XSS, 10k-char, 5MB limits)
                      </span>
                    </div>
                  </div>
                </div>

                <div className="testing-story-grid__iterations">
                  <div
                    className="iteration-selector"
                    role="tablist"
                    aria-label="Resumeez UX iterations after testing"
                  >
                    {RESUMEEZ_ITERATIONS.map((it, idx) => (
                      <button
                        key={it.id}
                        type="button"
                        role="tab"
                        aria-selected={activeIterationIdx === idx}
                        className={`iteration-tab-btn ${
                          activeIterationIdx === idx ? 'is-active' : ''
                        }`}
                        onClick={() => {
                          if (idx === activeIterationIdx) return;
                          const direction = idx > activeIterationIdx ? 'next' : 'prev';
                          trackEvent('resumeez_iteration_tab_click', {
                            iteration_id: it.id,
                            iteration_title: it.title,
                            from_index: activeIterationIdx,
                            to_index: idx,
                            direction,
                          });
                          setActiveIterationIdx(idx);
                        }}
                      >
                        {it.title}
                      </button>
                    ))}
                  </div>

                  <div className="uiux-slide-viewport">
                    <div
                      className="uiux-slide-track"
                      style={{ transform: `translate3d(-${activeIterationIdx * 100}%, 0, 0)` }}
                    >
                      {RESUMEEZ_ITERATIONS.map((it, idx) => (
                        <div
                          key={it.id}
                          className="uiux-slide-cell"
                          role="tabpanel"
                          aria-hidden={activeIterationIdx !== idx}
                        >
                          <div className="iteration-compare-card">
                            <div className="iteration-compare-card__block iteration-compare-card__block--before">
                              <span className="iteration-badge">v1 Friction Observed</span>
                              <p>{it.before}</p>
                            </div>
                            <div className="iteration-compare-card__block iteration-compare-card__block--after">
                              <span className="iteration-badge iteration-badge--fix">
                                v2 Shipped Fix
                              </span>
                              <p>{it.after}</p>
                            </div>
                            <p className="iteration-compare-card__note">{it.metricNote}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <DeckPreviewer
                sectionId="case-resumeez"
                boards={RESUMEEZ_BOARDS}
                projectName="Resumeez"
                onOpenLightbox={openLightbox}
              />
            </div>
          </div>
        </section>

        {/* =====================================================================
            4. CASE STUDY 02: KOMPAS.COM (Editorial Layout + Interactive Ad-Zoning Compare)
            ===================================================================== */}
        <section id="case-kompas" className="case-section">
          <div className="uiux-container">
            <div className="project-shell project-shell--editorial">
              <div className="case-header-row">
                <div>
                  <span className="case-eyebrow">
                    Case Study 02 · UI Designer &amp; UX Researcher (Team of 5)
                  </span>
                  <h2 className="case-title">
                    Kompas.com: Making News Readable Without Deleting the Ads That Pay for It
                  </h2>
                  <p className="case-pitch">
                    Concept redesigns often cheat by stripping every advertisement off a news site.
                    After interviewing three daily Indonesian readers, we took a more realistic
                    path: keeping commercial banner slots alive while fencing them out of the
                    article reading column.
                  </p>
                </div>

                <div className="uiux-cta-row">
                  <a
                    href={KOMPAS_FIGMA_PROTO}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="uiux-btn uiux-btn--primary"
                    onClick={() =>
                      trackEvent('case_study_cta_click', {
                        project: 'Kompas.com',
                        label: 'Open Kompas Figma Prototype',
                        target_url: KOMPAS_FIGMA_PROTO,
                      })
                    }
                  >
                    <FaFigma aria-hidden="true" /> Open Kompas Figma Prototype{' '}
                    <FaExternalLinkAlt aria-hidden="true" />
                  </a>
                </div>
              </div>

              <div className="kompas-split-layout">
                <div className="kompas-narrative">
                  <div className="persona-strip">
                    <span className="narrative-card__kicker">Who We Interviewed Onsite</span>
                    <h3>The &ldquo;Saw it on TikTok, verify it on Kompas&rdquo; habit</h3>
                    <p>
                      We ran interviews with <strong>Janice (20, university student)</strong>,{' '}
                      <strong>Aisha (31, lecturer)</strong>, and{' '}
                      <strong>Anton (39, shopkeeper)</strong>. None of them browsed news portals for
                      fun; they all discovered breaking stories on TikTok or Instagram first, then
                      opened Kompas.com because they trusted its reporting to verify facts.
                    </p>
                    <p>
                      Once on the page, however, floating banners covered headlines, stock photos
                      felt disconnected from the article topic, and short news pieces were chopped
                      across 3 or 4 paginated reload clicks.
                    </p>
                  </div>

                  <div className="kompas-decisions-list">
                    <div className="kompas-decision-item">
                      <strong>Grouping scattered navbar categories</strong>
                      <p>
                        We consolidated Lifestyle, Health, Food, and Education into a predictable
                        top hierarchy and separated open reading from login-gated comments and
                        subscriptions.
                      </p>
                    </div>
                    <div className="kompas-decision-item">
                      <strong>Fencing ads into fixed dimensions</strong>
                      <p>
                        Instead of injecting ads mid-sentence, we reserved dedicated{' '}
                        <code>1140&times;200</code> top leaderboards and <code>260&times;150</code>{' '}
                        sidebar slots with generous card whitespace and a reader Dark/Light toggle.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Right: Interactive Ad-Zoning & Reading Ergonomics Comparator with Horizontal Sliding Track */}
                <div className="workbench-card kompas-workbench">
                  <div className="workbench-card__bar">
                    <span className="workbench-card__tag">Interactive Layout Anatomy</span>
                    <div
                      className="workbench-tabs"
                      role="tablist"
                      aria-label="Compare original vs redesigned Kompas layout"
                    >
                      <button
                        type="button"
                        role="tab"
                        aria-selected={kompasMode === 'before'}
                        className={`workbench-tab ${kompasMode === 'before' ? 'is-active' : ''}`}
                        onClick={() => {
                          if (kompasMode === 'before') return;
                          trackEvent('kompas_layout_compare_toggle', {
                            mode: 'before',
                            from_mode: 'after',
                            to_mode: 'before',
                            direction: 'prev',
                          });
                          setKompasMode('before');
                        }}
                      >
                        Before: Unbounded Ads
                      </button>
                      <button
                        type="button"
                        role="tab"
                        aria-selected={kompasMode === 'after'}
                        className={`workbench-tab ${kompasMode === 'after' ? 'is-active' : ''}`}
                        onClick={() => {
                          if (kompasMode === 'after') return;
                          trackEvent('kompas_layout_compare_toggle', {
                            mode: 'after',
                            from_mode: 'before',
                            to_mode: 'after',
                            direction: 'next',
                          });
                          setKompasMode('after');
                        }}
                      >
                        After: Zoned Hierarchy
                      </button>
                    </div>
                  </div>

                  <div className="uiux-slide-viewport">
                    <div
                      className="uiux-slide-track"
                      style={{ transform: `translate3d(-${kompasModeIndex * 100}%, 0, 0)` }}
                    >
                      {/* Slide 0: Before (Unbounded Ads) */}
                      <div
                        className="uiux-slide-cell kompas-wireframe-sim is-cluttered"
                        role="tabpanel"
                        aria-hidden={kompasMode !== 'before'}
                      >
                        <div className="sim-ad-banner sim-ad-banner--intrude">
                          Unbounded Pop-up Banner (Shifts headline down on load)
                        </div>
                        <div className="sim-nav-crowded">
                          14+ Unsorted Category Links Crowded in Navbar
                        </div>
                        <div className="sim-article-grid sim-article-grid--cluttered">
                          <div className="sim-article-body">
                            <strong>Headline Interrupted by Mid-Paragraph Ads</strong>
                            <p>
                              Paragraph 1... Readers lose their place when inline promotional boxes
                              interrupt the column every two sentences.
                            </p>
                            <div className="sim-ad-banner sim-ad-banner--inline">
                              Inline Ad Slot Inside Reading Column
                            </div>
                            <p>Page 1 of 4 · Forced pagination reload to read 300 words.</p>
                          </div>
                          <div className="sim-sidebar-clutter">
                            <div className="sim-ad-banner">Stacked Ad 1</div>
                            <div className="sim-ad-banner">Stacked Ad 2</div>
                          </div>
                        </div>
                      </div>

                      {/* Slide 1: After (Zoned Hierarchy) */}
                      <div
                        className="uiux-slide-cell kompas-wireframe-sim is-zoned"
                        role="tabpanel"
                        aria-hidden={kompasMode !== 'after'}
                      >
                        <div className="sim-nav-clean">
                          <span>Kompas.com</span>
                          <span>Grouped Categories · Trending Word · Search · Theme Toggle</span>
                        </div>
                        <div className="sim-ad-banner sim-ad-banner--zoned">
                          Bounded Leaderboard Ad Zone (1140&times;200 reserved height, zero layout
                          shift)
                        </div>
                        <div className="sim-article-grid sim-article-grid--zoned">
                          <div className="sim-article-body sim-article-body--calm">
                            <strong>Single-Flow Article Column with Breathable Measure</strong>
                            <p>
                              Continuous top-to-bottom reading flow with verified photo captions,
                              clear typographic hierarchy, and login-gated comments tucked cleanly
                              at the bottom.
                            </p>
                          </div>
                          <div className="sim-sidebar-clean">
                            <div className="sim-ad-banner sim-ad-banner--zoned">
                              Bounded Sidebar Ad (260&times;150)
                            </div>
                            <div className="sim-related-box">Related Verified Stories</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <DeckPreviewer
                sectionId="case-kompas"
                boards={KOMPAS_BOARDS}
                projectName="Kompas.com"
                onOpenLightbox={openLightbox}
              />
            </div>
          </div>
        </section>

        {/* =====================================================================
            5. CASE STUDY 03: RECIPEEZ (Interactive Mobile Flow Explorer)
            ===================================================================== */}
        <section id="case-recipeez" className="case-section">
          <div className="uiux-container">
            <div className="project-shell">
              <div className="case-header-row">
                <div>
                  <span className="case-eyebrow">
                    Case Study 03 · Solo UI/UX Designer &amp; Android Developer (12-Week Build)
                  </span>
                  <h2 className="case-title">
                    Recipeez: Designing Around Messy Hands and Dense Recipe APIs
                  </h2>
                  <p className="case-pitch">
                    The Spoonacular API returns rich nutritional macros, ingredient measures, and
                    multi-step instructions. When you dump all of that onto a single scrolling phone
                    screen, someone standing over a hot stove cannot find the salt measurement. I
                    designed Recipeez in Figma and built the native Android app in Java to keep
                    cooking screens calm.
                  </p>
                </div>

                <div className="uiux-cta-row">
                  <a
                    href={RECIPEEZ_FIGMA_PROTO}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="uiux-btn uiux-btn--primary"
                    onClick={() =>
                      trackEvent('case_study_cta_click', {
                        project: 'Recipeez',
                        label: 'Open Recipeez Figma Prototype',
                        target_url: RECIPEEZ_FIGMA_PROTO,
                      })
                    }
                  >
                    <FaFigma aria-hidden="true" /> Open Recipeez Prototype{' '}
                    <FaExternalLinkAlt aria-hidden="true" />
                  </a>
                  <a
                    href="https://github.com/1Frazel/Recipeez/releases/tag/v0.0.1-alpha"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="uiux-btn uiux-btn--secondary"
                    onClick={() =>
                      trackEvent('case_study_cta_click', {
                        project: 'Recipeez',
                        label: 'Android APK Release (v0.0.1-alpha)',
                        target_url: 'https://github.com/1Frazel/Recipeez/releases/tag/v0.0.1-alpha',
                      })
                    }
                  >
                    <FaGithub aria-hidden="true" /> Android Alpha Release{' '}
                    <FaExternalLinkAlt aria-hidden="true" />
                  </a>
                </div>
              </div>

              {/* INTERACTIVE MOBILE FLOW EXPLORER with Horizontal Sliding Track */}
              <div className="workbench-card">
                <div className="workbench-card__bar">
                  <span className="workbench-card__tag">
                    Interactive Mobile Architecture · Explore the 3 Core Flows
                  </span>
                  <div
                    className="workbench-tabs"
                    role="tablist"
                    aria-label="Recipeez mobile UX flows"
                  >
                    {RECIPEEZ_FLOWS.map((flow, idx) => (
                      <button
                        key={flow.id}
                        type="button"
                        role="tab"
                        aria-selected={activeRecipeezIdx === idx}
                        className={`workbench-tab ${activeRecipeezIdx === idx ? 'is-active' : ''}`}
                        onClick={() => {
                          if (idx === activeRecipeezIdx) return;
                          const direction = idx > activeRecipeezIdx ? 'next' : 'prev';
                          trackEvent('recipeez_flow_tab_click', {
                            flow_id: flow.id,
                            flow_title: flow.screenTitle,
                            from_index: activeRecipeezIdx,
                            to_index: idx,
                            direction,
                          });
                          setActiveRecipeezIdx(idx);
                        }}
                      >
                        {flow.tabLabel}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="uiux-slide-viewport">
                  <div
                    className="uiux-slide-track"
                    style={{ transform: `translate3d(-${activeRecipeezIdx * 100}%, 0, 0)` }}
                  >
                    {RECIPEEZ_FLOWS.map((flow, idx) => (
                      <div
                        key={flow.id}
                        className="uiux-slide-cell recipeez-explorer"
                        role="tabpanel"
                        aria-hidden={activeRecipeezIdx !== idx}
                      >
                        <div className="recipeez-explorer__copy">
                          <span className="narrative-card__kicker">{flow.tabLabel}</span>
                          <h3>{flow.screenTitle}</h3>
                          <div className="recipeez-story-block">
                            <strong>The Kitchen Reality</strong>
                            <p>{flow.uxProblem}</p>
                          </div>
                          <div className="recipeez-story-block">
                            <strong>My UI &amp; Android Engineering Decision</strong>
                            <p>{flow.uxDecision}</p>
                          </div>
                        </div>

                        {/* Interactive Phone Frame Simulation */}
                        <div className="phone-sim" aria-label="Interactive mobile screen preview">
                          <div className="phone-sim__notch" aria-hidden="true" />
                          <div className="phone-sim__header">{flow.mockPreview.header}</div>

                          {flow.id === 'cooking-tabs' ? (
                            <div className="phone-sim__interactive-tabs">
                              <div
                                className="phone-sim__subtabs"
                                role="tablist"
                                aria-label="Recipe view tabs"
                              >
                                {COOKING_SUBTAB_ORDER.map((sub) => (
                                  <button
                                    key={sub}
                                    type="button"
                                    role="tab"
                                    tabIndex={activeRecipeezIdx === idx ? 0 : -1}
                                    aria-selected={activeCookingSubTab === sub}
                                    className={`phone-subtab ${
                                      activeCookingSubTab === sub ? 'is-active' : ''
                                    }`}
                                    onClick={() => {
                                      if (sub === activeCookingSubTab) return;
                                      const fromI = COOKING_SUBTAB_ORDER.indexOf(
                                        activeCookingSubTab
                                      );
                                      const toI = COOKING_SUBTAB_ORDER.indexOf(sub);
                                      trackEvent('recipeez_phone_subtab_click', {
                                        from_subtab: activeCookingSubTab,
                                        to_subtab: sub,
                                        direction: toI > fromI ? 'next' : 'prev',
                                      });
                                      setActiveCookingSubTab(sub);
                                    }}
                                  >
                                    {sub.charAt(0).toUpperCase() + sub.slice(1)}
                                  </button>
                                ))}
                              </div>
                              <div className="uiux-slide-viewport">
                                <div
                                  className="uiux-slide-track"
                                  style={{
                                    transform: `translate3d(-${cookingSubTabIndex * 100}%, 0, 0)`,
                                  }}
                                >
                                  <div
                                    className="uiux-slide-cell"
                                    aria-hidden={activeCookingSubTab !== 'overview'}
                                  >
                                    <div className="phone-sim__card">
                                      <strong>Garlic Herb Roast Chicken</strong>
                                      <p>Prep: 35 mins · 490 kcal · 38g Protein · 14g Carbs</p>
                                    </div>
                                  </div>
                                  <div
                                    className="uiux-slide-cell"
                                    aria-hidden={activeCookingSubTab !== 'ingredients'}
                                  >
                                    <div className="phone-sim__card">
                                      <strong>8 Ingredients (Tap to send to Cart)</strong>
                                      <p>
                                        [x] 400g Chicken Breast · [x] 3 Cloves Garlic · [ ] Fresh
                                        Rosemary
                                      </p>
                                    </div>
                                  </div>
                                  <div
                                    className="uiux-slide-cell"
                                    aria-hidden={activeCookingSubTab !== 'directions'}
                                  >
                                    <div className="phone-sim__card">
                                      <strong>Step 2 of 4: Sear in Skillet</strong>
                                      <p>
                                        Sear 4 minutes per side until golden without scrolling past
                                        ingredient lists.
                                      </p>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          ) : (
                            <>
                              <div className="phone-sim__pills">
                                {flow.mockPreview.pills.map((pill) => (
                                  <span key={pill} className="phone-sim__pill">
                                    {pill}
                                  </span>
                                ))}
                              </div>
                              <div className="phone-sim__card">
                                <strong>{flow.mockPreview.resultTitle}</strong>
                                <p>{flow.mockPreview.resultMeta}</p>
                              </div>
                            </>
                          )}

                          <div className="phone-sim__bottom-nav" aria-hidden="true">
                            <span>Home</span>
                            <span>CookBook</span>
                            <span>Cart</span>
                            <span>Planner</span>
                            <span>Settings</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <DeckPreviewer
                sectionId="case-recipeez"
                boards={RECIPEEZ_BOARDS}
                projectName="Recipeez"
                onOpenLightbox={openLightbox}
              />
            </div>
          </div>
        </section>

        {/* =====================================================================
            6. EARLIER ANDROID CRAFT: RAISO STATIONERY E-COMMERCE
            ===================================================================== */}
        <section id="uiux-more" className="case-section">
          <div className="uiux-container">
            <div className="archive-strip">
              <div className="archive-strip__copy">
                <span className="case-eyebrow">
                  Earlier Mobile Craft · Axure RP &amp; Android Java
                </span>
                <h2 className="case-title">
                  RAiso: Stationery E-Commerce Prototype to Native App
                </h2>
                <p className="case-pitch">
                  Before building Recipeez, I designed RAiso in <strong>Axure RP</strong> to
                  practice high-fidelity interactive prototyping, then translated the catalog,
                  product detail, and checkout views into a functional Android application using{' '}
                  <strong>Java and Android Studio</strong>.
                </p>
              </div>
              <div className="archive-strip__media">
                <button
                  type="button"
                  className="showcase-stage"
                  onClick={() => openLightbox(RAISO_BOARDS, 0, 'RAiso')}
                  aria-label="Inspect RAiso mobile views in fullscreen lightbox"
                >
                  <img
                    src={RAISO_IMG}
                    alt="RAiso Stationery E-Commerce App screens"
                    width="1200"
                    height="675"
                    loading="lazy"
                  />
                  <span className="showcase-stage__bar">
                    <strong>RAiso: Axure RP Prototype &amp; Android Screens</strong>
                    <span className="showcase-stage__zoom">
                      <FaExpandAlt aria-hidden="true" /> Inspect Fullscreen
                    </span>
                  </span>
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* =====================================================================
            7. CONTACT & FOOTER (#uiux-contact)
            ===================================================================== */}
        <section id="uiux-contact" className="case-section">
          <div className="uiux-container">
            <div className="project-shell">
              <div className="contact-editorial-grid">
                <div>
                  <span className="case-eyebrow">Contact</span>
                  <h2 className="case-title">Let&apos;s talk about design or frontend roles</h2>
                  <p className="case-pitch">
                    I am currently open to UI/UX Designer, Product Designer, and Frontend Engineer
                    opportunities. Reach out directly through any channel below or send a note using
                    the form.
                  </p>

                  <div className="contact-links-list">
                    <a
                      href="mailto:adibnk11@gmail.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="contact-link-row"
                      onClick={() =>
                        trackEvent('contact_direct_click', {
                          source: 'uiux_contact',
                          channel: 'email',
                        })
                      }
                    >
                      <span>
                        <MdEmail aria-hidden="true" className="contact-link-row__icon" />
                        adibnk11@gmail.com
                      </span>
                      <small>Send Email</small>
                    </a>

                    <a
                      href="https://wa.me/6282241033809"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="contact-link-row"
                      onClick={() =>
                        trackEvent('contact_direct_click', {
                          source: 'uiux_contact',
                          channel: 'whatsapp',
                        })
                      }
                    >
                      <span>
                        <IoLogoWhatsapp aria-hidden="true" className="contact-link-row__icon" />
                        +62 822-4103-3809
                      </span>
                      <small>Chat on WhatsApp</small>
                    </a>

                    <a
                      href="https://www.linkedin.com/in/m-adib-aulia-nurkhafif"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="contact-link-row"
                      onClick={() =>
                        trackEvent('contact_direct_click', {
                          source: 'uiux_contact',
                          channel: 'linkedin',
                        })
                      }
                    >
                      <span>
                        <BsLinkedin aria-hidden="true" className="contact-link-row__icon" />
                        linkedin.com/in/m-adib-aulia-nurkhafif
                      </span>
                      <small>Connect on LinkedIn</small>
                    </a>

                    <a
                      href="https://github.com/1Frazel"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="contact-link-row"
                      onClick={() =>
                        trackEvent('contact_direct_click', {
                          source: 'uiux_contact',
                          channel: 'github',
                        })
                      }
                    >
                      <span>
                        <FaGithub aria-hidden="true" className="contact-link-row__icon" />
                        github.com/1Frazel
                      </span>
                      <small>View GitHub</small>
                    </a>
                  </div>
                </div>

                <div>
                  <form ref={formRef} onSubmit={handleSendEmail} className="uiux-contact-form">
                    <h3 className="uiux-contact-form__title">Send a direct message</h3>

                    <label htmlFor="uiux-name">Your Name</label>
                    <input
                      id="uiux-name"
                      type="text"
                      name="name"
                      placeholder="Your name"
                      required
                      disabled={formState.status === 'sending'}
                    />

                    <label htmlFor="uiux-email">Your Email</label>
                    <input
                      id="uiux-email"
                      type="email"
                      name="email"
                      placeholder="email@example.com"
                      required
                      disabled={formState.status === 'sending'}
                    />

                    <label htmlFor="uiux-message">Project or Role Details</label>
                    <textarea
                      id="uiux-message"
                      name="message"
                      rows="5"
                      placeholder="Drop your message here..."
                      required
                      disabled={formState.status === 'sending'}
                    />

                    {formState.status !== 'idle' && (
                      <div
                        className={`uiux-form-status uiux-form-status--${formState.status}`}
                        role="status"
                        aria-live="polite"
                      >
                        {formState.status === 'success' && <FaCheckCircle aria-hidden="true" />}
                        {formState.status === 'error' && (
                          <FaExclamationTriangle aria-hidden="true" />
                        )}
                        <span>{formState.feedback}</span>
                      </div>
                    )}

                    <div>
                      <button
                        type="submit"
                        className="uiux-btn uiux-btn--primary"
                        disabled={formState.status === 'sending'}
                      >
                        {formState.status === 'sending'
                          ? 'Sending Message...'
                          : 'Send Message to Adib'}
                      </button>
                    </div>
                  </form>
                  <ToastContainer />
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <div className="uiux-footer" role="contentinfo">
        <div className="uiux-container uiux-footer__inner">
          <p>
            <strong>M. Adib Aulia Nurkhafif</strong> · Designed in Figma &amp; Engineered in React
          </p>
          <button type="button" onClick={onNavigateMain} className="uiux-footer__link">
            Switch to Main Developer Portfolio
          </button>
        </div>
      </div>

      {/* LIGHTBOX MODAL FOR FULL-SCREEN CASE STUDY BOARDS */}
      {lightbox.open && lightbox.items.length > 0 && (
        <div
          className="uiux-lightbox"
          onClick={closeLightbox}
          role="dialog"
          aria-modal="true"
          aria-label={lightbox.items[lightbox.index].title}
        >
          <div className="uiux-lightbox__content" onClick={(e) => e.stopPropagation()}>
            <div className="uiux-lightbox__header">
              <h4>
                {lightbox.items[lightbox.index].title} ({lightbox.items[lightbox.index].tag})
              </h4>
              <div className="uiux-lightbox__controls">
                {lightbox.items.length > 1 && (
                  <>
                    <button
                      type="button"
                      className="uiux-lightbox__btn"
                      onClick={prevSlide}
                      title="Previous Slide"
                      aria-label="Previous Slide"
                    >
                      <FaChevronLeft aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      className="uiux-lightbox__btn"
                      onClick={nextSlide}
                      title="Next Slide"
                      aria-label="Next Slide"
                    >
                      <FaChevronRight aria-hidden="true" />
                    </button>
                  </>
                )}
                <button
                  type="button"
                  className="uiux-lightbox__btn"
                  onClick={closeLightbox}
                  title="Close Lightbox"
                  aria-label="Close Lightbox"
                >
                  <FaTimes aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="uiux-lightbox__body">
              <img
                src={lightbox.items[lightbox.index].src}
                alt={lightbox.items[lightbox.index].title}
                width="1600"
                height="900"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default UiUxPage;
