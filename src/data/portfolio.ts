export const identity = {
  name: 'Aditya Kale',
  monogram: 'AK',
  location: 'Pune, India',
  timezone: 'Asia/Kolkata',
  role: 'AI Engineer & Creative Technologist',
  descriptor: 'ENGINEERING / ARTIFICIAL INTELLIGENCE / CREATIVE TECHNOLOGY',
  availability: 'Available for Select Work & Collaborations',
  heroHeadlineLine1: 'I BUILD THINGS',
  heroHeadlineLine2: 'THAT MATTER.',
  heroSubline: "And occasionally, things that shouldn't exist.",
  email: 'aditya@aurelis-digital.com',
  githubUrl: 'https://github.com/Aditya-Kale018',
  linkedinUrl: 'https://www.linkedin.com/in/aditya-kale-6aa978314',
  venture: 'Aurelis Digital',
  ventureRole: 'Founder, CEO & Agentic AI Head',
}

export const aboutContent = {
  index: '02',
  label: 'ABOUT / INTRODUCTION',
  headlineLead: 'Not just interested in technology.',
  headlineAccent: 'Interested in what it makes possible.',
  intro:
    "I'm Aditya Kale — an AI engineer and builder based in Pune, India, working at the edge where reasoning systems meet human craft. At Aurelis Digital, I architect agentic AI pipelines, design the interfaces they live inside, and ship the entire stack end to end.",
  subIntro:
    'I approach engineering the way a director approaches a scene: every abstraction, frame, and line of code should earn its place.',
  dimensions: [
    {
      num: '01',
      title: 'ENGINEER',
      subtitle: 'Software, Systems & Architecture',
      description:
        'Full-stack systems engineered for clarity, resilience, and real-world constraints. From FastAPI backends and relational schemas to responsive React interfaces built to feel instantaneous.',
      keywords: ['System Design', 'Full-Stack Architecture', 'APIs & Data Models'],
    },
    {
      num: '02',
      title: 'EXPLORER',
      subtitle: 'AI, Emerging Tech & Experimentation',
      description:
        'Obsessed with autonomous agents, Retrieval-Augmented Generation, and the frontier of applied machine learning — turning raw models into grounded systems that reason and act.',
      keywords: ['Agentic AI', 'RAG Pipelines', 'Applied ML'],
    },
    {
      num: '03',
      title: 'CREATOR',
      subtitle: 'Screenwriting, Storytelling & Design',
      description:
        'Drawn to cinema, narrative pacing, visual tension, and interactive craft. Because the strongest technical systems still need emotional resonance to be remembered.',
      keywords: ['Screenwriting', 'Editorial Design', 'Motion Direction'],
    },
  ],
}

export interface CaseStudyPhase {
  step: string
  title: string
  detail: string
}

export interface FlagshipProject {
  slug: string
  num: string
  title: string
  category: string
  year: string
  status: string
  accent: string
  tagline: string
  summary: string
  role: string
  contributions: string[]
  stack: string[]
  problem: string
  approach: string
  architecture: CaseStudyPhase[]
  highlights: string[]
  imageKey:
    | 'caseease'
    | 'sentry'
    | 'groupledger'
    | 'urbanpulse'
    | 'cityflow'
    | 'quantcore'
    | 'senate'
    | 'power'
  githubUrl?: string
  linkedSimulatorSlug?: string
}

export const flagshipProjects: FlagshipProject[] = [
  {
    slug: 'caseease',
    num: '01',
    title: 'CaseEase',
    category: 'Legal Tech · AI & Civic Systems',
    year: '2025',
    status: 'Platform & Architecture',
    accent: '#B9F36B',
    tagline: 'End-to-end digital clarity for India’s legal case lifecycle.',
    summary:
      'An AI-assisted legal and civic technology platform designed to digitise case filing in India from initial FIR intake to courtroom tracking — with timestamped visibility at every stage.',
    role: 'System Architect & Full-Stack Engineer',
    contributions: [
      'Designed the end-to-end case lifecycle state machine across police, clerk, legal, and citizen roles.',
      'Architected document validation, jurisdiction routing, and transparent citizen status timelines.',
      'Structured retrieval-assisted legal context workflows for faster case readiness and review.',
    ],
    stack: ['Next.js', 'TypeScript', 'Node.js', 'PostgreSQL', 'RAG', 'REST APIs'],
    problem:
      'Navigating legal case filing often leaves citizens in the dark between initial submission, investigation, and court docket preparation. Handoffs are fragmented across disconnected offices and paper trails.',
    approach:
      'CaseEase models the entire judicial journey as a verifiable state machine. Every submission, review, and transfer is structured, timestamped, and surfaced through role-specific views so citizens and staff share one source of truth.',
    architecture: [
      {
        step: '01',
        title: 'Digital Intake & Validation',
        detail:
          'Structured FIR and case forms verify required fields, attachments, and station jurisdiction before entering the queue.',
      },
      {
        step: '02',
        title: 'Lifecycle State Engine',
        detail:
          'Deterministic transitions move cases through investigation, administrative review, and legal clearance with preserved audit history.',
      },
      {
        step: '03',
        title: 'Retrieval & Docket Support',
        detail:
          'Organizes case records, evidence links, and hearing metadata into ready-to-review docket packets.',
      },
      {
        step: '04',
        title: 'Citizen Visibility Layer',
        detail:
          'Translates backend stage changes into clear timelines, expected next actions, and escalation notices.',
      },
    ],
    highlights: [
      'Immutable timestamped role handoffs between police, clerks, and legal reviewers.',
      'Transparent citizen-facing progress timeline reducing opaque waiting periods.',
      'Modular relational schema built to accommodate jurisdiction-specific workflows.',
    ],
    imageKey: 'caseease',
    linkedSimulatorSlug: 'caseease',
  },
  {
    slug: 'sentry',
    num: '02',
    title: 'sentry',
    category: 'Autonomous IT · Monitoring Concept',
    year: '2025',
    status: 'System Concept & Prototype',
    accent: '#B9F36B',
    tagline: 'Calm, autonomous IT monitoring and incident response.',
    summary:
      'An autonomous IT monitoring and incident-response concept exploring how agentic workflows can observe infrastructure signals, correlate anomalies, triage root causes, and draft operator-ready remediation steps.',
    role: 'Concept Creator & AI Systems Designer',
    contributions: [
      'Defined the multi-stage observe → correlate → triage → respond autonomous incident pipeline.',
      'Designed calm, low-noise telemetry surfaces focused on signal hierarchy over alert fatigue.',
      'Explored human-in-the-loop escalation policies for safe autonomous remediation.',
    ],
    stack: ['Python', 'FastAPI', 'AI Agents', 'LLMs', 'Event Pipelines', 'React'],
    problem:
      'Modern engineering teams drown in fragmented alerts across logs, metrics, and traces. During high-stress outages, engineers spend more time assembling context than actually resolving the incident.',
    approach:
      'sentry treats monitoring as an agentic reasoning loop. Instead of forwarding raw alerts, specialist diagnostic agents correlate recent changes, service dependencies, and anomaly windows to produce concise, auditable incident briefs.',
    architecture: [
      {
        step: '01',
        title: 'Signal Ingestion',
        detail:
          'Collects structured health checks, latency spikes, error bursts, and deployment events into a unified timeline.',
      },
      {
        step: '02',
        title: 'Anomaly Correlation',
        detail:
          'Clusters related symptoms across upstream and downstream services to suppress alert storms.',
      },
      {
        step: '03',
        title: 'Agentic Triage',
        detail:
          'Specialist reasoning steps inspect recent logs and historical patterns to isolate probable root causes.',
      },
      {
        step: '04',
        title: 'Escalation & Playbooks',
        detail:
          'Surfaces proposed remediation playbooks with explicit confidence and human-approval gates.',
      },
    ],
    highlights: [
      'Built around signal restraint — surfacing one coherent incident brief instead of dozens of raw pings.',
      'Explicit human-in-the-loop approval boundary before any corrective action executes.',
      'Modular architecture designed for pluggable observability sources.',
    ],
    imageKey: 'sentry',
  },
  {
    slug: 'groupledger',
    num: '03',
    title: 'GroupLedger',
    category: 'Blockchain · Transparent Tracking',
    year: '2025',
    status: 'Academic & Engineering Build',
    accent: '#EAE9E2',
    tagline: 'Verifiable contribution tracking for college teams and student groups.',
    summary:
      'A blockchain-based ledger built to make college group contributions, expense splits, and shared funds transparent, tamper-evident, and easy to audit without relying on messy spreadsheets.',
    role: 'Developer & Architecture Lead',
    contributions: [
      'Modeled immutable contribution and expense-recording flows tailored to student teams.',
      'Designed clear audit trails showing who contributed, what was spent, and remaining group balances.',
      'Focused on simple, approachable UX so non-technical students can verify records effortlessly.',
    ],
    stack: ['Blockchain', 'Smart Contracts', 'TypeScript', 'React', 'Node.js'],
    problem:
      'College clubs, event committees, and project teams frequently manage pooled money through ad-hoc chat messages and mutable spreadsheets, making reconciliation stressful and eroding trust.',
    approach:
      'GroupLedger introduces an append-only, cryptographically verifiable ledger for shared group funds. Every contribution and disbursement is recorded transparently so any member can audit the balance at any moment.',
    architecture: [
      {
        step: '01',
        title: 'Group & Member Setup',
        detail:
          'Establishes shared pools with clear contributor identities and defined participation scopes.',
      },
      {
        step: '02',
        title: 'Contribution Recording',
        detail:
          'Logs incoming contributions and expense claims as structured, immutable ledger entries.',
      },
      {
        step: '03',
        title: 'Verification & Consensus',
        detail:
          'Preserves tamper-evident history so edits cannot silently rewrite past group balances.',
      },
      {
        step: '04',
        title: 'Readable Audit View',
        detail:
          'Presents ledger state as clean balances, settlement summaries, and transaction histories.',
      },
    ],
    highlights: [
      'Eliminates spreadsheet version drift across multi-member college teams.',
      'Translates cryptographic verification into clean, everyday financial summaries.',
      'Built with modular smart-contract and web-interface separation.',
    ],
    imageKey: 'groupledger',
  },
  {
    slug: 'urbanpulseai',
    num: '04',
    title: 'UrbanPulseAI',
    category: 'Urban Tech · AI & Digital Twin',
    year: '2025',
    status: 'Research & Simulation Build',
    accent: '#B9F36B',
    tagline: 'Intelligent urban mobility modeling and adaptive corridor control.',
    summary:
      'An intelligent urban technology project focused on adaptive traffic reasoning, congestion forecasting, anomaly detection, and emergency-priority routing mirrored inside an interactive city digital twin.',
    role: 'AI Engineer & Simulation Designer',
    contributions: [
      'Engineered the multi-stage traffic intelligence pipeline from GIS graph ingestion to flow advisories.',
      'Designed dynamic route optimization and emergency corridor clearing logic for dense urban grids.',
      'Built an interactive digital-twin walkthrough to visualize live traffic scenarios safely.',
    ],
    stack: ['Python', 'Agentic AI', 'Time-Series Forecasting', 'GIS Analytics', 'Digital Twin'],
    problem:
      'Fixed-timer traffic intersections fail to adapt to sudden surges, bottlenecks, weather events, and emergency vehicles — compounding delays across interconnected city corridors.',
    approach:
      'UrbanPulseAI models the urban road network as a dynamic graph. Forecasting and anomaly detection anticipate pressure points early, allowing adaptive routing and emergency priority corridors to coordinate smoothly.',
    architecture: [
      {
        step: '01',
        title: 'GIS Graph Ingestion',
        detail:
          'Represents junctions, arterial corridors, lane capacities, and speed baselines as a live spatial graph.',
      },
      {
        step: '02',
        title: 'Forecast & Anomaly Engine',
        detail:
          'Anticipates congestion build-up and flags sudden speed drops or stalled segments before spillover.',
      },
      {
        step: '03',
        title: 'Adaptive Routing & Priority',
        detail:
          'Recomputes corridor weights and clears coordinated emergency routes for ambulances and fire units.',
      },
      {
        step: '04',
        title: 'Digital Twin Surface',
        detail:
          'Lets operators inspect simulated flow states, timing recommendations, and corridor health.',
      },
    ],
    highlights: [
      'Interactive live-simulated digital twin walkthrough accessible directly in the portfolio.',
      'Balances routine arterial flow with high-priority emergency corridor clearance.',
      'Built upon the urban traffic engine architecture originally explored in City Flow Command.',
    ],
    imageKey: 'urbanpulse',
    linkedSimulatorSlug: 'city-flow-command',
  },
  {
    slug: 'city-flow-command',
    num: '05',
    title: 'City Flow Command',
    category: 'Agentic AI · ML · Digital Twin',
    year: '2025',
    status: 'Interactive Prototype',
    accent: '#B9F36B',
    tagline: 'Adaptive traffic signals and green emergency corridors for cities like Pune.',
    summary:
      'An adaptive traffic system for cities like Pune: it retimes signals live, opens emergency corridors for ambulances and fire, and mirrors the whole network in a digital twin you can run scenarios against.',
    role: 'AI Systems Engineer & Simulation Lead',
    contributions: [
      'Designed the GIS corridor ingestion and 15-minute congestion forecasting architecture.',
      'Built dynamic edge-weight routing and emergency corridor priority coordination.',
      'Shipped a live-simulated interactive control deck for testing surge and ambulance scenarios.',
    ],
    stack: ['Agentic AI', 'Time-Series Forecasting', 'Route Optimization', 'GIS Analytics', 'Digital Twin'],
    problem:
      'Conventional fixed-phase intersections cannot respond to sudden congestion spikes, stalled segments, or emergency vehicles moving across dense arterial grids.',
    approach:
      'City Flow Command streams road telemetry into a predictive digital twin, flagging anomalies early and coordinating conflicting signal phases to keep priority corridors clear.',
    architecture: [
      { step: '01', title: 'Data Sources', detail: 'Signal controllers, camera counters, GPS probe speeds, weather feeds, and the city GIS graph.' },
      { step: '02', title: 'Ingestion Layer', detail: 'Aligns timestamps, maps segments, checks sensor health, and estimates live queue lengths.' },
      { step: '03', title: 'Processing Engine', detail: 'Runs congestion forecasts, anomaly classification, and dynamic edge-weight scoring.' },
      { step: '04', title: 'Decision Modules', detail: 'Coordinates route optimization, signal retiming, and conflict-free emergency corridors.' },
    ],
    highlights: [
      'Includes an interactive live corridor simulator with emergency-wave toggles.',
      'Mirrors production traffic intelligence architecture safely in the browser.',
      'Designed for dense urban corridors like Pune.',
    ],
    imageKey: 'cityflow',
    linkedSimulatorSlug: 'city-flow-command',
  },
  {
    slug: 'quantcore-ai',
    num: '06',
    title: 'QuantCore AI',
    category: 'Python · Quantitative Backtesting',
    year: '2025',
    status: 'Backend Engine & Simulator',
    accent: '#B9F36B',
    tagline: 'FastAPI backtesting server turning equities history into signals and curves.',
    summary:
      'A Python server that pulls equities data from yfinance, runs strategies (RSI, MA crossover) against a given capital and date range, and returns a backtest as both numbers and charts.',
    role: 'Backend & Quantitative Systems Developer',
    contributions: [
      'Built session-aligned OHLCV ingestion and cleaning pipelines with Pandas and yfinance.',
      'Implemented RSI and moving-average crossover signal engines with execution ledger tracking.',
      'Exposed chart-ready equity curve, drawdown, and risk metrics over FastAPI.',
    ],
    stack: ['Python', 'FastAPI', 'Pandas', 'yfinance', 'Time-Series Analysis', 'Backtesting'],
    problem:
      'Evaluating trading hypotheses manually across spreadsheets is error-prone and hides drawdown risk, execution assumptions, and session gaps.',
    approach:
      'QuantCore AI packages repeatable indicator pipelines and portfolio replay into a typed FastAPI service returning both summary risk numbers and visual equity payloads.',
    architecture: [
      { step: '01', title: 'Universe & Data', detail: 'Selects tickers, date range, starting capital, and adjusted OHLCV market history.' },
      { step: '02', title: 'Indicator Engine', detail: 'Computes RSI, moving averages, rolling returns, and volatility bands in Pandas.' },
      { step: '03', title: 'Execution Ledger', detail: 'Replays buy/sell/hold events across cash balance, position sizing, and mark-to-market value.' },
      { step: '04', title: 'Risk & Output', detail: 'Reports return curves, drawdown snapshots, trade logs, and chart-ready payloads.' },
    ],
    highlights: [
      'Interactive browser Strategy Backtest Lab lets visitors tweak capital, RSI, and MA windows.',
      'Clean separation between data ingestion, signal logic, and execution accounting.',
      'Returns reproducible chart payloads suitable for any frontend dashboard.',
    ],
    imageKey: 'quantcore',
    linkedSimulatorSlug: 'quantcore-ai',
  },
  {
    slug: 'senate-ai',
    num: '07',
    title: 'Senate AI',
    category: 'RAG · Multi-Agent Systems',
    year: '2025',
    status: 'Multi-Agent Prototype',
    accent: '#B9F36B',
    tagline: 'A digital cabinet where specialist agents debate before recommending.',
    summary:
      'A digital cabinet for early-stage startups. Legal, Finance, Marketing, Hiring, Operations and CEO agents each reason over their own retrieval corpus, then converge on one devised plan.',
    role: 'Agentic AI Architect & Full-Stack Builder',
    contributions: [
      'Structured department-scoped retrieval corpora so each specialist agent reasons with clean context.',
      'Designed multi-agent debate and contradiction resolution before CEO synthesis.',
      'Built an interactive debate room walkthrough to explore consensus trade-offs.',
    ],
    stack: ['Multi-Agent Orchestration', 'RAG Pipelines', 'Vector Retrieval', 'LangChain', 'Next.js'],
    problem:
      'Single-prompt startup advice blends legal, financial, and marketing concerns together without exposing conflicts between priorities.',
    approach:
      'Senate AI isolates specialist perspectives into dedicated retrieval agents, surfaces disagreements explicitly during a debate step, and lets a CEO arbiter synthesize one grounded decision memo.',
    architecture: [
      { step: '01', title: 'Brief Intake', detail: 'Captures founder question, operating constraints, timeline, and desired memo format.' },
      { step: '02', title: 'Corpus Retrieval', detail: 'Routes context to Legal, Finance, Marketing, Hiring, Operations, and CEO stores.' },
      { step: '03', title: 'Agent Debate', detail: 'Compares evidence, ranks trade-offs, and surfaces risk blockers early.' },
      { step: '04', title: 'CEO Synthesis', detail: 'Consolidates one decision memo with owners, milestones, and open questions.' },
    ],
    highlights: [
      'Prevents noisy cross-department hallucination via isolated retrieval corpora.',
      'Interactive Debate Room lets visitors test startup dilemmas directly on the site.',
      'Produces structured, auditable decision memos instead of generic chat replies.',
    ],
    imageKey: 'senate',
    linkedSimulatorSlug: 'senate-ai',
  },
  {
    slug: 'reducing-power-consumption',
    num: '08',
    title: 'Reducing Power Consumption',
    category: 'Hardware · Sensing',
    year: '2024',
    status: 'Hardware Build & Testing',
    accent: '#B9F36B',
    tagline: 'Room-aware energy metering reducing power draw 35–40% in testing.',
    summary:
      'A hardware build that meters electricity use and regulates it against room brightness, humidity and temperature. Measured 35–40% less consumption in testing.',
    role: 'Embedded Systems Builder & Control Designer',
    contributions: [
      'Integrated ambient brightness, temperature, and humidity sensors with signal smoothing.',
      'Authored threshold-based relay and dimming control logic balancing comfort against load.',
      'Measured 35–40% reduced energy consumption during room testing.',
    ],
    stack: ['Embedded Systems', 'Sensor Fusion', 'Threshold Automation', 'Energy Optimization', 'Python'],
    problem:
      'Static lighting and cooling schedules waste substantial electricity when daylight is ample or room occupancy shifts.',
    approach:
      'By fusing real-time environmental telemetry with safe relay thresholds, the controller regulates loads dynamically rather than running at fixed full output.',
    architecture: [
      { step: '01', title: 'Ambient Sensing', detail: 'Continuously reads LDR brightness, temperature, humidity, and meter telemetry.' },
      { step: '02', title: 'Signal Conditioning', detail: 'Smooths noisy sensor channels and debounces transient readings.' },
      { step: '03', title: 'Threshold Engine', detail: 'Compares comfort bounds against energy targets using sensor fusion rules.' },
      { step: '04', title: 'Relay & Measurement', detail: 'Applies safe load switching while logging baseline vs. optimized delta.' },
    ],
    highlights: [
      'Measured 35–40% lower electricity consumption during controlled testing.',
      'Paired with a live Room Sensor Automation Panel simulator in this portfolio.',
      'Includes isolation-aware relay logic and manual override safety.',
    ],
    imageKey: 'power',
    linkedSimulatorSlug: 'reducing-power-consumption',
  },
]

export interface ArchiveItem {
  num: string
  title: string
  kind: string
  summary: string
  slug: string
}

export const archiveProjects: ArchiveItem[] = [
  {
    num: 'A1',
    title: 'City Flow Command',
    kind: 'Agentic AI · Digital Twin',
    summary: 'Adaptive urban traffic control & emergency corridor simulation for cities like Pune.',
    slug: 'city-flow-command',
  },
  {
    num: 'A2',
    title: 'QuantCore AI',
    kind: 'Python · Quantitative Backtesting',
    summary: 'FastAPI backtesting engine executing RSI & MA crossover strategies with yfinance data.',
    slug: 'quantcore-ai',
  },
  {
    num: 'A3',
    title: 'Senate AI',
    kind: 'RAG · Multi-Agent Cabinet',
    summary: 'Six specialist startup agents reasoning over isolated corpora to converge on one plan.',
    slug: 'senate-ai',
  },
  {
    num: 'A4',
    title: 'Reducing Power Consumption',
    kind: 'Hardware · Embedded Sensing',
    summary: 'Room-aware energy metering and threshold regulation measuring 35–40% lower draw in testing.',
    slug: 'reducing-power-consumption',
  },
]

export interface BeyondItem {
  num: string
  tag: string
  title: string
  description: string
  imageKey?: 'cinema' | 'writing' | 'exploration'
  aspect: 'wide' | 'portrait' | 'square'
}

export const beyondItems: BeyondItem[] = [
  {
    num: '01',
    tag: 'CINEMA',
    title: 'Frame, pacing & silence.',
    description:
      'Films teach more about software design than most textbooks — how tension builds, when to cut, and why negative space carries the scene.',
    imageKey: 'cinema',
    aspect: 'wide',
  },
  {
    num: '02',
    tag: 'SCREENWRITING',
    title: 'Structure before spectacle.',
    description:
      'Writing scenes strips an idea down to intent, conflict, and rhythm. Every product flow is a story told through interaction.',
    imageKey: 'writing',
    aspect: 'square',
  },
  {
    num: '03',
    tag: 'VISUAL EXPLORATION',
    title: 'Light, contrast & restraint.',
    description:
      'Studying architecture, optical caustics, editorial typography, and dark-room color theory to keep digital work tactile and unmistakable.',
    imageKey: 'exploration',
    aspect: 'square',
  },
]

export const beyondTags = [
  'Cinema',
  'Screenwriting',
  'Storytelling',
  'Gaming',
  'Visual Exploration',
  'Creative Experimentation',
]

export interface CapabilityCategory {
  num: string
  category: string
  note: string
  skills: string[]
  connected: string[]
}

export const capabilityCategories: CapabilityCategory[] = [
  {
    num: '01',
    category: 'Programming',
    note: 'Core languages spanning low-level systems thinking, algorithmic problem solving, and backend engineering.',
    skills: ['C', 'C++', 'Python', 'Java'],
    connected: ['QuantCore AI', 'DSA Experiments', 'Embedded Control'],
  },
  {
    num: '02',
    category: 'Development',
    note: 'Full-stack product engineering from high-contrast editorial interfaces to typed API services.',
    skills: ['React', 'Node.js', 'FastAPI'],
    connected: ['CaseEase', 'Aurelis Digital', 'UrbanPulseAI'],
  },
  {
    num: '03',
    category: 'AI / ML',
    note: 'Grounded intelligence — designing systems that retrieve real evidence, invoke tools, and reason across steps.',
    skills: ['Machine Learning', 'LLMs', 'RAG', 'AI Agents'],
    connected: ['Senate AI', 'sentry', 'UrbanPulseAI'],
  },
  {
    num: '04',
    category: 'Engineering',
    note: 'Durable foundations that keep complex systems predictable, observable, and maintainable under change.',
    skills: ['APIs', 'Databases', 'System Design'],
    connected: ['CaseEase', 'sentry', 'City Flow Command'],
  },
  {
    num: '05',
    category: 'Exploration',
    note: 'Curious edges where engineering meets play, decentralization, and autonomous workflows.',
    skills: ['Blockchain', 'Automation', 'Game Development'],
    connected: ['GroupLedger', 'Playground Lab', 'Power Automation'],
  },
]
