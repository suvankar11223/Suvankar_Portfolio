export interface ProjectMetric {
  label: string;
  value: string;
  context: string;
}

export interface ProjectDecision {
  title: string;
  rationale: string;
}

export interface ArchitectureNode {
  id: string;
  step: string;
  title: string;
  detail: string;
}

export interface CommitDay {
  date: string; // YYYY-MM-DD
  count: number;
}

export interface ProjectCaseStudy {
  slug: string;
  index: string;
  title: string;
  subtitle: string;
  category: string;
  dateRangeLabel: string;
  commitSummaryLabel: string;
  firstCommit: string; // YYYY-MM-DD
  lastCommit: string; // YYYY-MM-DD
  commitDays: CommitDay[];
  oneLiner: string;
  overview: string;
  problem: string;
  solution: string;
  stack: string[];
  githubUrl: string;
  liveUrl: string | null;
  liveUrlNote: string;
  tutorialCredit?: {
    label: string;
    url: string;
    additions: string;
  };
  screenshot: {
    src: string;
    alt: string;
    width: number;
    height: number;
  } | null;
  metrics: ProjectMetric[];
  architectureNodes: ArchitectureNode[];
  decisions: ProjectDecision[];
  challenges: string[];
  evaluationNotes: string[];
}

export const TIMELINE_SOURCE_CAPTION =
  "First and last commits read from each repository with git log on 2026-12-19.";

export const PROJECTS: ProjectCaseStudy[] = [
  {
    slug: "staywise",
    index: "01",
    title: "Staywise",
    subtitle: "NYC Airbnb Room Type Predictor",
    category: "Applied ML · Full-Stack Inference",
    dateRangeLabel: "24 Nov 2026 → 18 Dec 2026",
    commitSummaryLabel: "16 commits · 2 active days",
    firstCommit: "2026-11-24",
    lastCommit: "2026-12-18",
    commitDays: [
      { date: "2026-11-24", count: 8 },
      { date: "2026-12-18", count: 8 },
    ],
    oneLiner:
      "Classifies 2019 NYC Airbnb listings into three room types across 48,895 records using host-grouped splits, calibrated HistGradientBoosting, and a FastAPI + React interface.",
    overview:
      "Staywise combines a React 19 interface, a FastAPI inference service, and two versioned scikit-learn pipelines (8-feature without-reviews and 10-feature with-reviews) to classify listings into Entire home/apt, Private room, or Shared room.",
    problem:
      "Random train/test splits on listing datasets leak host-level patterns across partitions, inflating accuracy and producing overconfident probabilities when evaluated on unseen hosts.",
    solution:
      "Trained two versioned HistGradientBoosting pipelines with sigmoid probability calibration on a 70/30 host-grouped holdout (GroupShuffleSplit on host_id, zero shared hosts). Wrapped inference in FastAPI with Pydantic validation, rate limiting, SHA-256 artifact checksum verification, Docker, and CodeQL/Trivy/pip-audit CI.",
    stack: [
      "React 19",
      "Vite",
      "TypeScript",
      "Tailwind CSS",
      "FastAPI",
      "Pydantic",
      "scikit-learn",
      "Docker",
      "GitHub Actions",
    ],
    githubUrl: "https://github.com/suvankar11223/AI-ROOM-PREDICTOR",
    liveUrl: "https://staywise-ui.vercel.app",
    liveUrlNote: "Verified HTTP 200 on 2026-12-19.",
    screenshot: {
      src: "/images/projects/staywise.webp",
      alt: "Staywise prediction interface showing NYC borough/neighbourhood inputs, listing attributes, and class probability bars.",
      width: 1200,
      height: 820,
    },
    metrics: [
      {
        label: "Dataset",
        value: "48,895",
        context: "2019 NYC Airbnb snapshot (14,596 held-out listings / 11,238 unseen hosts)",
      },
      {
        label: "Accuracy",
        value: "85.22% / 85.59%",
        context: "8-feature (without reviews) vs. 10-feature (with reviews) on host-grouped holdout",
      },
      {
        label: "Macro F1",
        value: "70.28% / 70.38%",
        context: "Equal-weighted across all three room types",
      },
      {
        label: "Top-label ECE",
        value: "0.0394 / 0.0417",
        context: "Sigmoid probability calibration via 3-fold StratifiedGroupKFold",
      },
    ],
    architectureNodes: [
      {
        id: "ui",
        step: "01",
        title: "React 19 + TypeScript UI",
        detail: "Mode selector (8 vs. 10 features), 5 boroughs & 221 neighbourhoods, and class probability bars.",
      },
      {
        id: "api",
        step: "02",
        title: "FastAPI + Pydantic",
        detail: "Validates mode and listing fields, enforces rate limits, and checks SHA-256 model artifact checksums.",
      },
      {
        id: "pipeline",
        step: "03",
        title: "scikit-learn Pipeline",
        detail: "ColumnTransformer (median/mode imputation + OneHotEncoder) + HistGradientBoostingClassifier.",
      },
      {
        id: "calibration",
        step: "04",
        title: "Sigmoid Calibration",
        detail: "CalibratedClassifierCV returns calibrated per-class probabilities alongside the predicted label.",
      },
    ],
    decisions: [
      {
        title: "Host-grouped split over random row split",
        rationale:
          "GroupShuffleSplit on host_id ensures zero hosts appear in both training and test sets, preventing host memorization from inflating holdout scores.",
      },
      {
        title: "Preprocessing inside the fitted pipeline",
        rationale:
          "Fitting imputation and OneHotEncoder(handle_unknown='ignore') inside the pipeline prevents test-set leakage and guarantees training/serving parity.",
      },
      {
        title: "Sigmoid calibration for displayed probabilities",
        rationale:
          "Because the UI displays per-class probabilities, CalibratedClassifierCV with 3-fold StratifiedGroupKFold aligns confidence with observed frequencies.",
      },
    ],
    challenges: [
      "Shared-room listings are heavily underrepresented, yielding 28.84% shared-room recall on the holdout set even with balanced class weights.",
      "The 10-feature with-reviews model achieves slightly higher overall accuracy (85.59% vs. 85.22%) but lower shared-room precision (59.35% vs. 61.74%), so it is not uniformly better.",
    ],
    evaluationNotes: [
      "Trained and evaluated strictly on the 2019 NYC Airbnb cross-sectional snapshot; this is room-type classification, not rental price forecasting or current market prediction.",
      "Holdout metrics from ml/model_metadata.json: Brier score 0.2264 / 0.2229, log loss 0.3968 / 0.3905, balanced accuracy 67.08% / 67.36%.",
    ],
  },
  {
    slug: "koyoki",
    index: "02",
    title: "Koyoki Kombat",
    subtitle: "AI Roast-Battle Arcade & Persona Engine",
    category: "Full-Stack AI · FastAPI & Next.js",
    dateRangeLabel: "12 Dec 2025 → 19 Dec 2026",
    commitSummaryLabel: "10 commits · 2 active days",
    firstCommit: "2025-12-12",
    lastCommit: "2026-12-19",
    commitDays: [
      { date: "2025-12-12", count: 7 },
      { date: "2026-12-19", count: 3 },
    ],
    oneLiner:
      "Multi-agent roast-battle game pairing a Next.js 16 arcade UI with a FastAPI backend that synthesizes fighter personas, orchestrates turns via OpenRouter & Groq, and scores each exchange with an independent AI judge.",
    overview:
      "Koyoki Kombat turns social profiles or built-in demo fighters into structured AI personas that compete in bounded turn-based roast battles. The Next.js frontend talks to a hardened FastAPI backend (deployed on Render) featuring a centralized model registry, prompt-injection sanitization, per-match budgets, and automated CI with Playwright E2E.",
    problem:
      "LLM-powered interactive games frequently break from malformed JSON outputs, prompt injection in user/scraped text, runaway token costs during retries, or unbounded in-memory session growth.",
    solution:
      "Built a FastAPI orchestration service with a canonical ModelRegistry (token budgets, timeouts, cost-tier-locked fallbacks), untrusted-text sanitization with delimiter escaping, sliding-window rate limiting, retry handling that retries transient 429s while refusing permanent 402s, and bounded TTL match eviction verified under a 120-match soak test.",
    stack: [
      "Next.js 16",
      "React 19",
      "Tailwind CSS",
      "Framer Motion",
      "FastAPI",
      "Pydantic",
      "OpenRouter",
      "Groq",
      "Playwright",
      "Render",
    ],
    githubUrl: "https://github.com/suvankar11223/koyoki-",
    liveUrl: "https://koyoki-release.vercel.app",
    liveUrlNote:
      "Frontend (koyoki-release.vercel.app) HTTP 200 and Render API (/health) HTTP 200 verified on 2026-12-20; free-tier Render cold starts may delay the first request.",
    screenshot: {
      src: "/images/projects/koyoki.webp",
      alt: "Koyoki Kombat gameplay screen showing two pixel-art fighters, health bars, roast speech bubble, AI Judge verdict card with specificity/creativity/accuracy scores, and latency telemetry bar.",
      width: 1200,
      height: 685,
    },
    metrics: [
      {
        label: "Tests (Mock Mode)",
        value: "48 unit + 6 E2E",
        context: "40 backend pytest tests, 8 JS contract tests, 6 Playwright specs in CI",
      },
      {
        label: "API Surface",
        value: "9 endpoints",
        context: "Health/ready probes, model registry, fighters, match loop, judge, fatality",
      },
      {
        label: "Soak Test",
        value: "120 matches",
        context: "500+ simulated turns verify bounded in-memory TTL eviction",
      },
      {
        label: "Model Registry",
        value: "6+ specs",
        context: "OpenRouter & Groq configs with locked cost-tier fallbacks",
      },
    ],
    architectureNodes: [
      {
        id: "arcade-ui",
        step: "01",
        title: "Next.js 16 Arcade UI",
        detail: "Fighter selection, live battle HUD, speech bubbles, verdict cards, and per-turn latency/model telemetry.",
      },
      {
        id: "security",
        step: "02",
        title: "FastAPI Security & Limits",
        detail: "Validates match IDs, strips control chars & escapes untrusted delimiters, and enforces rate/match budgets.",
      },
      {
        id: "profiler",
        step: "03",
        title: "Persona Profiler & Registry",
        detail: "ProfileAggregator normalizes social/demo inputs into FighterPersona specs; ModelRegistry locks fallback cost tiers.",
      },
      {
        id: "judge",
        step: "04",
        title: "Independent AI Judge",
        detail: "Scores each roast on specificity, creativity, and accuracy to apply bounded HP damage and trigger rematch/verdict.",
      },
    ],
    decisions: [
      {
        title: "Cost-tier-locked fallback policy",
        rationale:
          "ModelRegistry prevents silent fallback from free/low-cost models to expensive high-tier models during provider errors.",
      },
      {
        title: "Untrusted-data prompt fencing",
        rationale:
          "sanitize_untrusted_text strips control characters, truncates input, and neutralizes </untrusted_profile_data> escapes before LLM calls.",
      },
      {
        title: "Transient 429 vs. permanent 402 retry split",
        rationale:
          "Retry logic backs off on rate-limit 429 responses while failing fast on 402 quota errors instead of wasting latency.",
      },
    ],
    challenges: [
      "Reasoning models (e.g., openai/gpt-5-mini) consume completion tokens on hidden thinking, requiring higher per-role token budgets (1,200–4,000) to avoid empty responses.",
      "Render free-tier backend cold starts can cause initial /health requests to time out before waking (640 ms once warm).",
    ],
    evaluationNotes: [
      "Automated CI tests (40 pytest, 8 JS contract, 6 Playwright E2E) run with MOCK_MODE=true; they verify orchestration, security, and bounded memory rather than live LLM latency.",
      "Live /health verified 2026-12-20 with default_fighter: google/gemini-2.5-flash-lite, profiler & judge: openai/gpt-4o-mini, redis: not_configured.",
    ],
  },
  {
    slug: "mental-health-pulse",
    index: "03",
    title: "Mental Health Pulse",
    subtitle: "Student Well-Being Score Estimator",
    category: "Backend Engineering · Single-Origin ML Service",
    dateRangeLabel: "23 Nov 2026 → 18 Dec 2026",
    commitSummaryLabel: "12 commits · 2 active days",
    firstCommit: "2026-11-23",
    lastCommit: "2026-12-18",
    commitDays: [
      { date: "2026-11-23", count: 6 },
      { date: "2026-12-18", count: 6 },
    ],
    oneLiner:
      "Estimates a student's statistical well-being score from 12 habit inputs via a single-origin FastAPI + scikit-learn service hardened with probes and non-root Docker.",
    overview:
      "Mental Health Pulse serves both its web interface and scikit-learn inference API from a single FastAPI origin, pairing a 12-input habit form with production-minded validation, rate limiting, and container CI.",
    problem:
      "Lightweight ML web apps often fail in deployment due to CORS misconfiguration, unvalidated categorical inputs, unsafe concurrent model loading, or missing health checks.",
    solution:
      "Served static HTML/CSS/JS and FastAPI endpoints from one origin, implemented a thread-safe Joblib model loader, strict Pydantic schema validation, sliding-window rate limiting, request-ID logging, liveness/readiness probes, and a multi-stage non-root Docker image with mypy and security CI.",
    stack: [
      "Python 3.11",
      "FastAPI",
      "Pydantic",
      "scikit-learn",
      "Pandas",
      "Joblib",
      "HTML / CSS / JS",
      "Docker",
      "GitHub Actions",
      "Vercel",
    ],
    githubUrl: "https://github.com/suvankar11223/Dimaag-ki-shakti-jaano",
    liveUrl: "https://mental-health-pulse.vercel.app",
    liveUrlNote: "Verified HTTP 200 on 2026-12-19.",
    screenshot: {
      src: "/images/projects/mental-health-pulse.webp",
      alt: "Mental Health Pulse interface showing the 12-input habit form and estimated well-being score gauge.",
      width: 1200,
      height: 626,
    },
    metrics: [
      {
        label: "Inputs",
        value: "12 habits",
        context: "Sleep, screen time, phone unlocks, study hours, physical activity, and profile",
      },
      {
        label: "Model",
        value: "RandomForest",
        context: "RandomForestRegressor in scikit-learn 1.6.1 pipeline (29.2 MB artifact)",
      },
      {
        label: "Test Suite",
        value: "31 / 31",
        context: "pytest unit & integration tests passing in CI (ruff, mypy strict, 0 CVEs)",
      },
      {
        label: "CI Workflows",
        value: "6 pipelines",
        context: "CI, security, staging/prod deploy, release, and scheduled maintenance",
      },
    ],
    architectureNodes: [
      {
        id: "origin",
        step: "01",
        title: "Single-Origin UI",
        detail: "Static HTML/CSS/JS served directly by FastAPI, eliminating CORS configuration.",
      },
      {
        id: "guard",
        step: "02",
        title: "Pydantic + Rate Limit",
        detail: "Rejects unsupported categories, attaches request-IDs, and enforces sliding-window limits.",
      },
      {
        id: "loader",
        step: "03",
        title: "Thread-Safe Model",
        detail: "Joblib-loaded scikit-learn 1.6.1 model gated by /health/ready.",
      },
      {
        id: "response",
        step: "04",
        title: "Score Response",
        detail: "Returns { predicted_mental_health_score } with educational disclaimer.",
      },
    ],
    decisions: [
      {
        title: "Single-origin FastAPI serving",
        rationale:
          "Serving UI and API from one FastAPI process removes cross-origin complexity and keeps container deployment minimal.",
      },
      {
        title: "Strict categorical rejection",
        rationale:
          "Unsupported categories fail validation explicitly rather than silently coercing, while optional unknown countries map deterministically to 'Other'.",
      },
    ],
    challenges: [
      "Pinned scikit-learn 1.6.1 compatibility required for the serialized Mental_Health_Model.pkl artifact.",
    ],
    evaluationNotes: [
      "Educational statistical estimate only — explicitly NOT a clinical diagnosis or substitute for professional care.",
    ],
  },
];

export function getProjectBySlug(slug: string): ProjectCaseStudy | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}
