// Every fact here comes from docs/ui-ux-portfolio-case-studies.md.
// Do not add numbers or claims that are not in that file.

import RESUMEEZ_COVER from '../../assets/ui-ux/web/resumeez-cover.webp';
import RESUMEEZ_PROBLEM from '../../assets/ui-ux/web/resumeez-problem.webp';
import RESUMEEZ_DECISIONS from '../../assets/ui-ux/web/resumeez-decisions.webp';
import RESUMEEZ_TESTING from '../../assets/ui-ux/web/resumeez-testing.webp';
import KOMPAS_COVER from '../../assets/ui-ux/web/kompas-cover.webp';
import KOMPAS_RESEARCH from '../../assets/ui-ux/web/kompas-research.webp';
import KOMPAS_REDESIGN from '../../assets/ui-ux/web/kompas-redesign.webp';
import RECIPEEZ_COVER from '../../assets/ui-ux/web/recipeez-cover.webp';
import RECIPEEZ_FLOWS from '../../assets/ui-ux/web/recipeez-flows.webp';
import RECIPEEZ_MOBILE from '../../assets/ui-ux/web/recipeez-mobile.webp';

const KOMPAS_FIGMA =
  'https://www.figma.com/proto/O7oRbA6cNiRxGkXuKVX9bB/Kompas-Wireframe-by-Adib-Aulia?node-id=1-2&p=f&t=OcjlrlyIwd5DUlij-0&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=1%3A2&show-proto-sidebar=1';
const RECIPEEZ_FIGMA =
  'https://www.figma.com/proto/k3CICS4F5GYnR0f3elBDGt/Recipeez-UI-Mockup?node-id=37-2&p=f&t=hcedQNNFzDes10JI-1&scaling=scale-down&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=1%3A4';

export const PROJECTS = [
  {
    id: 'resumeez',
    index: '01',
    name: 'Resumeez',
    kind: 'Web app',
    pitch: 'A resume builder and ATS checker that tells students why a section passes or fails.',
    role: 'UI/UX Designer and QA Lead',
    team: 'Team of 3',
    stack: 'Figma, React, Vite, TypeScript, Tailwind CSS, PDF.js, Firebase',
    cover: {
      src: RESUMEEZ_COVER,
      w: 1600,
      h: 900,
      alt: 'Resumeez summary board showing the resume builder home screen, the 7-step wizard, scoring states and test results',
    },
    summary: {
      problem:
        'Our campus CV generator spread one resume across 5 pages, had no place for achievements, and never told students whether an ATS could read the PDF.',
      did: 'I designed a 7-step guided builder with a live preview, plus a PDF checker that scores 6 ATS sections and explains each result.',
      result: '83.4% of 30 testers agreed it helped them build a structured, ATS-ready CV.',
    },
    figures: [
      { value: '83.4%', label: 'of 30 UAT respondents agreed it helped them' },
      { value: '69.83', label: 'SUS score, above the 68.0 benchmark' },
      { value: '18 / 18', label: 'black-box QA cases passed' },
    ],
    links: [{ label: 'Open the live app', href: 'https://portfolio-thesis.firebaseapp.com/' }],
    layers: [
      {
        id: 'problem',
        title: 'Problem',
        image: {
          src: RESUMEEZ_PROBLEM,
          w: 1600,
          h: 900,
          alt: 'Before and after comparison of the 5-page campus CV printout next to the single-page Resumeez resume',
        },
        blocks: [
          {
            text: 'While preparing for our university internship program, we checked the CV our campus portal generated for us. Three flaws stood out right away:',
          },
          {
            list: [
              'One resume stretched across 5 pages with wide gaps and weak hierarchy.',
              'A rigid layout left no place for achievements or project impact.',
              'The portal gave zero feedback on whether Applicant Tracking Systems could read the exported PDF.',
            ],
          },
          {
            text: 'We addressed both sides of the problem: guide students into a clean 6-section format while they write, and check uploaded PDFs client-side with PDF.js rules they can verify.',
          },
        ],
      },
      {
        id: 'decisions',
        title: 'Decisions',
        image: {
          src: RESUMEEZ_DECISIONS,
          w: 1600,
          h: 900,
          alt: 'The 7-step wizard progression, split-screen live preview builder, and three color-coded scoring states in the checker',
        },
        blocks: [
          {
            heading: 'Seven guided steps instead of one long form',
            text: "Applying Shneiderman's 8 Golden Rules, I broke 8 resume entities into a 7-step wizard: Personal Information, Work Experience, Education, Areas of Expertise, Profile Summary, Additional Sections and Finish Up. Focusing on one step at a time keeps short-term memory load low.",
          },
          {
            heading: 'Live preview while typing, and early error locks',
            text: 'You type in the left pane while the right pane renders JSON to the resume preview in real time. Required fields lock progression until you complete them, and the checker rejects any upload that is not a valid PDF.',
          },
          {
            heading: 'An ATS checker that explains each score',
            text: 'Instead of showing a single score with no explanation, the checker places each of the 6 ATS sections into one of three states:',
            list: [
              'Complete when the section header and at least 5 valid words appear under it.',
              'Header-only warning when the header appears with fewer than 5 valid words.',
              'Missing when the parser cannot find that section in the PDF.',
            ],
          },
          {
            heading: 'Bilingual toggle and responsive layouts',
            text: 'I put an instant Indonesian and English toggle in the navbar and built breakpoints from desktop down to mobile so students could edit and check CVs on their phones.',
          },
        ],
      },
      {
        id: 'testing',
        title: 'Testing',
        image: {
          src: RESUMEEZ_TESTING,
          w: 1600,
          h: 900,
          alt: 'Testing summary showing 83.4% UAT approval, 69.83 SUS score, 18 of 18 black-box QA passes, and three post-test UX fixes',
        },
        blocks: [
          { figures: true },
          {
            heading: 'What testing changed',
            list: [
              'I separated the preview state from the download trigger to stop accidental double downloads, giving saved resume cards explicit Edit, Download and Delete buttons.',
              'I added English ATS onboarding tooltips and a warning banner explaining that most multinational ATS parsers train on English.',
              'I replaced manual date and city text inputs with dropdown selectors and month/year pickers.',
            ],
          },
          {
            text: 'As QA Lead, I also ran 18 black-box test scenarios covering XSS input sanitization, 10,000-character layout stress tests and the 5 MB PDF upload cap.',
          },
        ],
      },
      {
        id: 'reflection',
        title: 'Reflection',
        blocks: [
          {
            quote:
              'Visual clarity has to work within rule-based parsing rules, not compete with them. Designing for real edge cases meant balancing a guided experience with explicit system constraints.',
          },
        ],
      },
    ],
  },
  {
    id: 'kompas',
    index: '02',
    name: 'Kompas.com',
    kind: 'UX research and redesign',
    pitch: "A calmer reading flow for Indonesia's news portal, without removing the ads that fund it.",
    role: 'UI Designer and UX Researcher',
    team: 'Team of 5',
    stack: 'Figma, Draw.io, hand-sketched wireframes',
    cover: {
      src: KOMPAS_COVER,
      w: 1600,
      h: 900,
      alt: 'Kompas redesign cover showing hand-drawn wireframes next to the redesigned homepage with bounded ad slots',
    },
    summary: {
      problem:
        'Readers we interviewed described pop-up ads breaking up articles, photos that did not match the story, and cramped text split across multiple pages.',
      did: 'We ran onsite interviews, mapped a cleaner sitemap and task flow, and redesigned the homepage and article page around fixed ad zones.',
      result: 'A reader-focused layout that preserves commercial ad slots while keeping articles calm from top to bottom.',
    },
    links: [{ label: 'Open the Figma prototype', href: KOMPAS_FIGMA }],
    layers: [
      {
        id: 'research',
        title: 'Research',
        image: {
          src: KOMPAS_RESEARCH,
          w: 1600,
          h: 925,
          alt: 'Personas Janice, Aisha and Anton from onsite interviews, alongside the sitemap and taskflow diagrams',
        },
        blocks: [
          {
            text: 'We interviewed three readers onsite: Janice (20, student), Aisha (31, lecturer) and Anton (39, shopkeeper).',
          },
          {
            heading: 'A reading habit that shaped the redesign',
            text: 'All three discovered breaking news first as short clips on TikTok or Instagram, then opened Kompas.com to verify facts and read the full report.',
          },
          {
            heading: 'What got in their way',
            list: [
              'Pop-ups and inline banners interrupted paragraphs mid-sentence.',
              'Unrelated thumbnail photos disconnected headlines from the actual story.',
              'Cramped typography, multi-page article splits and tight margins wore readers out.',
            ],
          },
        ],
      },
      {
        id: 'structure',
        title: 'Structure',
        blocks: [
          {
            heading: 'Category sitemap',
            text: 'We consolidated Lifestyle, Health, Food and Education into logical groups inside the primary navigation bar.',
          },
          {
            heading: 'Task flow without login walls',
            text: 'We separated core reading and search flows from login-gated actions (comments and subscriptions) so casual readers arriving from social media can read right away without signing in.',
          },
          {
            heading: 'Balancing reading comfort and ad revenue',
            quote:
              'Removing advertisements completely is unrealistic for a media company. Our goal was to redesign the information hierarchy and whitespace distribution so readers enjoy a calm, structured reading flow while keeping commercial ad slots.',
          },
        ],
      },
      {
        id: 'redesign',
        title: 'Redesign',
        image: {
          src: KOMPAS_REDESIGN,
          w: 1600,
          h: 900,
          alt: 'Low-fidelity wireframes next to the redesigned Kompas homepage, article detail view and desktop user profile',
        },
        blocks: [
          {
            heading: 'A homepage with bounded ad zones',
            list: [
              'Wider spacing between news cards cuts visual noise across sections.',
              'Ads stay strictly inside a 1140 by 200 top banner and 260 by 150 right-sidebar slots, never inside article paragraphs.',
              'A clearer typographic scale puts main breaking headlines ahead of secondary feeds.',
            ],
          },
          {
            heading: 'Single-flow article and user pages',
            text: 'We reorganized the article detail page into a continuous top-to-bottom column with generous margins, and brought profile details, comment history and subscription controls together on one desktop user page.',
          },
          {
            heading: 'Utility header',
            text: 'The top header brings together a dark and light mode switch, a trending-word ticker, a subscribe button and an accessible search bar.',
          },
        ],
      },
      {
        id: 'reflection',
        title: 'Reflection',
        blocks: [
          {
            text: 'We turned qualitative quotes from three reader interviews into concrete layout rules worked out together by a 5-person design team, without cutting the commercial ad inventory a newsroom relies on.',
          },
        ],
      },
    ],
  },
  {
    id: 'recipeez',
    index: '03',
    name: 'Recipeez',
    kind: 'Android app',
    pitch: "An Android recipe finder that starts from what's already in your fridge.",
    role: 'Solo UI/UX Designer and Android Developer',
    team: 'Solo project',
    stack: 'Figma, Java, XML, Android Studio, Spoonacular API, Retrofit, Glide, SQLite',
    cover: {
      src: RECIPEEZ_COVER,
      w: 1600,
      h: 900,
      alt: 'Recipeez cover board showing the Android recipe browser, ingredient filter sheet and meal planner screens',
    },
    summary: {
      problem:
        'The Spoonacular API returns dense nutrition and ingredient payloads that overwhelm a small phone screen.',
      did: 'I benchmarked 5 recipe apps, mapped 5 mobile user flows in Figma, then built the Android app solo in Java over 12 weeks.',
      result: 'A working end-to-end Android app with fridge-first ingredient search, a meal planner, offline SQLite storage and handled empty and error states.',
    },
    links: [
      {
        label: 'Download the early access APK',
        href: 'https://github.com/1Frazel/Recipeez/releases/tag/v0.0.1-alpha',
      },
      { label: 'Open the Figma prototype', href: RECIPEEZ_FIGMA },
    ],
    layers: [
      {
        id: 'discovery',
        title: 'Discovery',
        blocks: [
          {
            text: 'I audited five recipe and meal apps (Yummly, Mealime, Paprika, Whisk and CookBook) to see how they turn heavy nutrition data into scannable mobile screens. Three patterns shaped Recipeez:',
          },
          {
            list: [
              'Multi-parameter filtering across calories, macros, 14 cuisines and 7 diets.',
              'Segmented tabs that split long recipe pages into short views.',
              'Fridge-first search that matches recipes to ingredients already at home.',
            ],
          },
        ],
      },
      {
        id: 'flows',
        title: 'Flows',
        image: {
          src: RECIPEEZ_FLOWS,
          w: 1600,
          h: 900,
          alt: 'Competitive UX audit of five recipe apps alongside the five core user flows for Recipeez',
        },
        blocks: [
          {
            heading: 'Dual search and filter bottom sheet',
            text: 'A modal filter bottom sheet branches recipe-name search from comma-separated ingredient search without cluttering the main header.',
          },
          {
            heading: 'Meal planner linked to the shopping cart',
            text: 'Users can generate a calorie-based surprise plan (three meals a day) or fill meal slots manually, and push missing ingredients straight to the shopping cart.',
          },
          {
            quote:
              'I used progressive disclosure, combining 2-column grids, bottom sheets and segmented tabs, to keep dense nutritional and cooking data scannable on small screens.',
          },
        ],
      },
      {
        id: 'mobile-ui',
        title: 'Mobile UI',
        image: {
          src: RECIPEEZ_MOBILE,
          w: 1600,
          h: 900,
          alt: 'Recipeez Android screens showing the 2-column dish grid, 3-tab recipe view, personal cookbook and 5-tab navigation bar',
        },
        blocks: [
          {
            heading: '2-column recipe browser',
            text: 'High-contrast dish cards pair food photography and titles with quick Save and Cart actions, below cuisine and diet filter chips.',
          },
          {
            heading: '3-tab recipe detail instead of endless scrolling',
            text: 'I split the recipe screen into Overview, Ingredients and Directions tabs so cooks do not have to scroll up and down between measurements and steps with messy hands.',
          },
          {
            heading: 'Cookbook and 5-tab bottom bar',
            text: 'Saved dishes group into Breakfast, Lunch, Dinner and Meal Plan categories, anchored by a 5-tab bottom bar: Home, CookBook, Shopping Cart, Meal Planner and Settings.',
          },
        ],
      },
      {
        id: 'build',
        title: 'Build',
        blocks: [
          {
            text: 'I built the app solo across 12 weeks following a 5-stage Waterfall SDLC: Requirements Analysis, Design, Development, Testing and Maintenance.',
          },
          {
            list: [
              'I used Retrofit for asynchronous REST calls and JSON parsing against the live Spoonacular API.',
              'I wired Glide with RecyclerView pagination so dish photos load smoothly while scrolling.',
              'I set up local SQLite tables so saved cookbook recipes stay readable offline.',
              'I added explicit empty, loading and error screens for zero-result searches and failed network calls.',
            ],
          },
        ],
      },
      {
        id: 'reflection',
        title: 'Reflection',
        blocks: [
          {
            text: 'Building the client myself showed me how third-party API payload shapes directly dictate mobile component hierarchy and client-side state flows.',
          },
        ],
      },
    ],
  },
];
