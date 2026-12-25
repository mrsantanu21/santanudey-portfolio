/**
 * Centralized, strongly-typed portfolio data and configuration.
 * Single source of truth for personal information, social links,
 * contact details, and project case studies.
 */

export interface ProjectMetric {
  value: string;
  label: string;
  howMeasured?: string;
}

export interface ProjectScreenshot {
  src: string;
  alt: string;
  caption: string;
}

export interface ProjectWorkflowStep {
  step: string;
  title: string;
  detail: string;
}

export interface CaseStudySection {
  heading: string;
  body: string;
}

export interface ProjectDetail {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  tagline?: string;
  category: string;
  overview: string;
  highlights: string[];
  stack: string[];
  github: string;
  liveUrl?: string;
  relatedRepo?: {
    label: string;
    url: string;
  };
  isDirectRepo: boolean;
  metrics: ProjectMetric[];
  screenshots?: ProjectScreenshot[];
  workflowSteps?: ProjectWorkflowStep[];
  caseStudySections?: CaseStudySection[];
}

export interface SiteConfig {
  owner: {
    name: string;
    monogram: string;
    role: string;
    heroRole: string;
    heroTitle: string;
    email: string;
    phone: string;
    formattedPhone: string;
    location: string;
    country: string;
    state: string;
    availability: string;
    availabilityShort: string;
    education: {
      degree: string;
      institution: string;
      field: string;
    };
  };
  social: {
    github: string;
    linkedin: string;
    whatsapp: string;
    facebook: string;
    instagram: string;
  };
  resume: {
    url: string;
    downloadName: string;
  };
  projects: Record<string, ProjectDetail>;
}

export const siteConfig: SiteConfig = {
  owner: {
    name: 'Santanu Dey',
    monogram: 'SD',
    role: 'Software Engineer',
    heroRole: 'CSE UNDERGRADUATE · FULL-STACK & AI SYSTEMS',
    heroTitle: 'Building full-stack web platforms & AI-assisted engineering systems.',
    email: 'mrsantanudey459@gmail.com',
    phone: '+919144246356',
    formattedPhone: '+91 9144246356',
    location: 'West Bengal, India · Open to Remote & On-Site',
    country: 'India',
    state: 'West Bengal',
    availability: 'Open to Software Engineering & AI/ML Internships',
    availabilityShort: 'Open to internships',
    education: {
      degree: 'B.Tech in Computer Science & Engineering',
      institution: 'Cooch Behar Government Engineering College',
      field: 'Computer Science and Engineering',
    },
  },
  social: {
    github: 'https://github.com/mrsantanu21',
    linkedin: 'https://linkedin.com/in/santanudey04/',
    whatsapp: 'https://wa.me/919144246356',
    facebook: 'https://www.facebook.com/santanu.dey.11',
    instagram: 'https://www.instagram.com/theskyarc_/',
  },
  resume: {
    url: '/resume.pdf',
    downloadName: 'Santanu_Dey_Resume.pdf',
  },
  projects: {
    record2: {
      id: 'record2',
      number: '01',
      title: 'Record 2.0',
      subtitle: 'Adaptive Problem Reporting & Response Coordination Platform',
      tagline: '"Start with the problem. Not the form."',
      category: 'Hackathon Project · Full-Stack Development · AI-Assisted Systems',
      overview:
        'Record 2.0 is a full-stack, AI-assisted incident reporting and response coordination platform built to simplify how people report real-world problems—from accidents and emergencies to infrastructure failures, workplace hazards, and security issues.\n\nInstead of forcing users through rigid multi-page forms, reporters can start naturally with text, voice input, photographs, documents, camera capture, or browser GPS location. Google Gemini analyzes the submitted context and generates adaptive follow-up questions, while a human-in-the-loop review screen lets users verify and edit every detail before receiving a unique REC-YYYY-NNNN tracking code.',
      highlights: [
        'AI-Assisted Triage & Grounded Analysis: Google Gemini (@google/genai) suggests incident category, urgency, and title while keeping AI observations (observedFromImage, visibleHazards, uncertainties) strictly separate from user-confirmed facts.',
        'Adaptive Follow-Up Engine: Dynamically renders 10 validated input types (location confirmation, single/multi-choice chips, safety risk cards, text, datetime, uploads, voice) one at a time via AdaptiveRegistry, with full editability.',
        'Evidence-First Multimodal Intake: Supports live camera capture (getUserMedia), multi-file uploads (up to 10 files, 5 MB each), Web Speech API voice input, and explicit-confirmation browser geolocation.',
        'Resilient Manual Fallback: Bounded retries, timeouts, and a circuit breaker protect the Gemini integration; if AI is unavailable (503), the UI seamlessly switches to one-at-a-time manual adaptive questions.',
        'Protected Coordinator Workspace: Access-code-protected triage queue (/coordinator) with status transitions (Submitted → Under Review → In Progress → Resolved → Closed), public reporter updates, and confidential internal notes.',
        'Security, Validation & Optional Auth: Shared Zod v4 schemas across client and server, binary file-signature checks, rate limiting, protected attachment streaming, and optional Supabase Auth (PKCE + jose JWKS verification).',
      ],
      stack: [
        'React 18',
        'TypeScript',
        'Vite',
        'Tailwind CSS',
        'React Router',
        'Node.js',
        'Express',
        'SQLite (node:sqlite)',
        'Google Gemini API',
        'Supabase Auth',
        'Zod',
        'Node.js Test Runner',
      ],
      github: 'https://github.com/mrsantanu21/Record-2.0',
      liveUrl: 'https://record-2.vercel.app/',
      relatedRepo: {
        label: 'Earlier Version / Related Repository',
        url: 'https://github.com/mrsantanu21/Record',
      },
      isDirectRepo: true,
      metrics: [
        {
          value: '10 Types',
          label: 'Validated adaptive input components rendered via AdaptiveRegistry',
          howMeasured: 'Frontend AdaptiveRegistry component & shared Zod schema',
        },
        {
          value: 'SQLite WAL',
          label: 'Built-in node:sqlite persistence with REC-YYYY-NNNN tracking codes',
          howMeasured: 'Backend database schema & migration setup',
        },
        {
          value: 'Fallback',
          label: 'Manual adaptive workflow when Gemini AI is unavailable',
          howMeasured: 'Circuit breaker & 503 fallback path in RapidEvidenceReporting',
        },
      ],
      screenshots: [
        {
          src: '/record2-home.png',
          alt: 'Record 2.0 live application landing screen showing problem-first natural language intake, voice, photo, file, and location actions',
          caption: 'Live production intake view on record-2.vercel.app — problem-first entry with voice, photo, file, and location controls.',
        },
      ],
      workflowSteps: [
        {
          step: '01',
          title: 'Problem-First Intake',
          detail: 'User describes the issue via text, voice, camera photo, document, or GPS location.',
        },
        {
          step: '02',
          title: 'Gemini Triage / Fallback',
          detail: 'Express API validates payload with Zod and queries Gemini for category, urgency & follow-ups (or triggers manual fallback).',
        },
        {
          step: '03',
          title: 'Human-in-the-Loop Review',
          detail: 'Reporter inspects and edits AI-structured fields, answers, and attachments on /report/preview.',
        },
        {
          step: '04',
          title: 'Tracking & Coordination',
          detail: 'SQLite persists the report with a REC-YYYY-NNNN code; coordinators manage status, public updates & internal notes.',
        },
      ],
      caseStudySections: [
        {
          heading: '1. THE PROBLEM',
          body: 'People experiencing accidents, utility failures, workplace hazards, or security incidents often need to report what happened quickly under stress. Most reporting tools assume the reporter already knows administrative categories and can complete long, rigid forms before any help is coordinated.',
        },
        {
          heading: '2. WHY TRADITIONAL REPORTING SYSTEMS ARE INEFFICIENT',
          body: 'Upfront field overload causes drop-offs; ambiguous category dropdowns force users to guess internal taxonomy; evidence uploads are disconnected from narrative context; and static forms ask irrelevant questions while missing critical situation-specific details.',
        },
        {
          heading: '3. THE SOLUTION',
          body: 'Record 2.0 flips the flow around "Start with the problem. Not the form." Reporters begin with a plain-language description, photo, document, voice note, or location. The system triages the report, asks only relevant follow-up questions, preserves a single editable draft, and issues a trackable REC-YYYY-NNNN code.',
        },
        {
          heading: '4. ADAPTIVE AI REPORTING WORKFLOW',
          body: 'Draft state is preserved in sessionStorage via a shared reducer. As the reporter adds text or evidence on /report/rapid or /report/conversation, POST /api/ai/analyze returns structured triage metadata and contextual follow-up prompts rendered one at a time by AdaptiveRegistry. Users can edit any prior answer and always review the final structured report on /report/preview before submission.',
        },
        {
          heading: '5. FRONTEND & BACKEND ARCHITECTURE',
          body: 'Organized as an npm workspace monorepo with frontend/, backend/, and shared/. The React 18 + Vite + React Router frontend communicates over REST with an Express 4 + TypeScript API server. Both sides import identical Zod v4 contracts and draft helpers from shared/ to eliminate client-server schema drift.',
        },
        {
          heading: '6. GOOGLE GEMINI INTEGRATION',
          body: 'The backend uses @google/genai (defaulting to gemini-3.5-flash-lite) with multimodal prompt support for uploaded images. AI outputs strictly separate observedFromImage, visibleHazards, and uncertainties from user-confirmed facts. Calls are wrapped in timeouts, bounded retries, secret redaction, and a circuit breaker—falling back cleanly to manual adaptive questions if Gemini is unconfigured or returns 503.',
        },
        {
          heading: '7. DATABASE & DATA PERSISTENCE',
          body: 'Built on Node.js built-in node:sqlite in WAL mode with foreign_keys = ON and versioned schema_migrations. Stores incidents, unique REC-YYYY-NNNN codes, status history timelines, public coordinator updates, confidential internal notes, and attachment metadata, paired with a 24-hour orphan upload cleanup job.',
        },
        {
          heading: '8. SECURITY & VALIDATION CONSIDERATIONS',
          body: 'Uploads are constrained to 5 MB and 10 attachments, validated against MIME types and binary magic-byte / null-byte signatures, and stored under randomized filenames. GET /api/attachments/:id restricts access to draft owners, coordinators, or matching tracking codes. Rate limiters protect AI, upload, and coordinator verification endpoints, while coordinator routes use timing-safe access-code checks (failing closed if unset) and optional Supabase Auth uses PKCE + jose JWKS JWT verification.',
        },
        {
          heading: '9. KEY TECHNICAL CHALLENGES',
          body: 'Preventing AI hallucinations from overwriting user-entered facts (solved via explicit field separation and human-in-the-loop preview), avoiding silent GPS overwrites of manual locations (solved via pending-location confirmation state), and keeping reporting functional during AI outages (solved via circuit-breaker + manual adaptive fallback).',
        },
      ],
    },
    railflow: {
      id: 'railflow',
      number: '02',
      title: 'Full-Stack Railway Reservation System',
      subtitle: 'Production Multi-Tier Architecture & Automated Deployment Pipeline',
      category: 'Full-Stack · Cloud Architecture · Multi-Tier CI/CD',
      overview:
        'A robust railway reservation platform featuring multi-tier cloud deployment originating from protected GitHub branches, containerized API services on Render, a React + Vite frontend on Vercel, and a managed MongoDB Atlas cluster with live connection pooling.\n\nEngineered to handle high-concurrency booking bursts with zero lock contention, deterministic seat availability caching, and end-to-end type safety across the entire client-server boundary.',
      highlights: [
        'Multi-Tier CI/CD Pipeline: Automated builds triggered on push to GitHub main with active branch protection rules; static output on Vercel and containerized services on Render.',
        'Standardized Build Tooling: Deterministic Vite build pipeline with zero manual overrides, fine-grained chunk splitting, and isolated environment variables.',
        'Cross-Origin Security: Production CORS policy governing secure API communication between Vercel frontend and Render backend endpoints.',
        'Data Tier Resilience: MongoDB Atlas cloud cluster configured with live connection pooling, compound indexing, and zero-downtime failover.',
      ],
      stack: ['React', 'TypeScript', 'Vite', 'Node.js', 'Python', 'MongoDB Atlas', 'Render', 'Vercel', 'CI/CD'],
      github: 'https://github.com/mrsantanu21/RailFlow',
      isDirectRepo: true,
      metrics: [
        {
          value: '<45ms',
          label: 'Edge-cached static asset delivery on Vercel Global CDN',
          howMeasured: 'Vercel Edge network response timing',
        },
        {
          value: '3-Tier',
          label: 'Decoupled architecture: Vite on Vercel, container on Render, MongoDB Atlas',
          howMeasured: 'Production deployment configuration',
        },
        {
          value: 'Automated',
          label: 'Branch-protected CI/CD pipeline triggered on main push',
          howMeasured: 'GitHub Actions workflow configuration',
        },
      ],
    },
  },
};
