export type ProjectStatus = 'documented' | 'ongoing' | 'planned' | 'demo';

export type ProjectCategory =
  | 'AI / Generative AI'
  | 'ML / Computer Vision'
  | 'Data Science & Analytics'
  | 'Web / Software'
  | 'IoT / Research';

export type ProjectVisualKind =
  | 'pm25'
  | 'ecomission'
  | 'padishield'
  | 'alumni'
  | 'powerbi'
  | 'irrigation'
  | 'knn'
  | 'moodle'
  | 'foodorder'
  | 'rag'
  | 'defect'
  | 'demo-agent'
  | 'demo-retail';

export interface ProjectLink {
  label: string;
  url: string;
  note?: string;
}

export interface ProjectRecord {
  id: string;
  slug: string;
  title: string;
  shortTitle: string;
  status: ProjectStatus;
  statusLabel: string;
  featured?: boolean;
  isArchive?: boolean;
  category: ProjectCategory;
  categoryLine: string;
  timeframe: string;
  roleLabel: string;
  teamContext: string;
  accentTone: 'cobalt' | 'teal' | 'navy' | 'amber';
  visualKind: ProjectVisualKind;
  visualCaption: string;
  summary: string;
  overview: string;
  challenge: string;
  approach: string[];
  personalContribution: string[];
  teamOutput?: string;
  stack: string[];
  outcomes: string[];
  limitations: string[];
  links: ProjectLink[];
  unavailableLinkNote?: string;
  relatedResearchSlug?: string;
}

export const PROJECT_CATEGORIES: Array<'All' | ProjectCategory> = [
  'All',
  'AI / Generative AI',
  'ML / Computer Vision',
  'Data Science & Analytics',
  'Web / Software',
  'IoT / Research',
];

export const PROJECTS: ProjectRecord[] = [
  {
    id: 'P1',
    slug: 'pm25-air-quality-dashboard',
    title: 'Metropolitan PM2.5 Air Quality and Monitoring Completeness Dashboard (2021–2024)',
    shortTitle: 'Metropolitan PM2.5 Dashboard',
    status: 'documented',
    statusLabel: 'Documented',
    featured: true,
    category: 'Data Science & Analytics',
    categoryLine: 'Data Science · Data Analytics · Web Application',
    timeframe: 'December 2026',
    roleLabel: 'Team Member — Data Analysis & Dashboard Implementation',
    teamContext: 'Academic team project',
    accentTone: 'teal',
    visualKind: 'pm25',
    visualCaption: 'Illustrative preview representing the six-page Streamlit analytical layout',
    summary:
      'Interactive six-page Streamlit dashboard examining daily PM2.5 concentrations and monitoring completeness across 92 sites in 10 US metropolitan areas (129,372 observed site-days).',
    overview:
      'Built on EPA AirData observations spanning 2021–2024, this dashboard pairs air-quality exploration with explicit monitoring-completeness diagnostics. Rather than treating aggregated averages as complete records, it surfaces site-level missingness, temporal coverage, and spatial context across six structured views.',
    challenge:
      'Environmental monitoring networks contain irregular reporting gaps and uneven station coverage across metropolitan areas. Comparing trends or distributions without inspecting missingness risks drawing misleading conclusions.',
    approach: [
      'Preprocessed and structured daily PM2.5 observations covering 92 monitoring sites across 10 US metropolitan areas.',
      'Organized the application into six dedicated pages: overview, trends and seasonality, distribution and comparison, data quality and missingness, spatial relationships, and methods/evaluation.',
      'Added interactive filtering and Plotly visual encodings to inspect site-days, seasonal patterns, and completeness gaps side by side.',
      'Documented data provenance and analytical scope directly inside the repository and methods page.',
    ],
    personalContribution: [
      'Contributed to data preprocessing, exploratory data analysis, and visual completeness checks.',
      'Co-developed interactive Streamlit views, Plotly charts, and Git/GitHub workflow documentation within the team.',
    ],
    teamOutput:
      'Six-page multi-view dashboard application with reproducible preprocessing notes and repository documentation.',
    stack: ['Python', 'Streamlit', 'Plotly', 'Git', 'GitHub', 'EPA AirData'],
    outcomes: [
      'Repository documents 129,372 observed site-days across 92 monitoring sites and 10 US metropolitan areas (2021–2024).',
      'Six navigable analytical pages integrating air quality exploration with data-quality diagnostics.',
    ],
    limitations: [
      'Does not estimate personal exposure or establish causal health findings.',
      'Public live demo URL is not currently confirmed; preview shown here is an illustrative layout composition.',
    ],
    links: [
      {
        label: 'GitHub Repository',
        url: 'https://github.com/saif2bd/PM-analysis-dashboard',
        note: 'Primary repository',
      },
    ],
  },
  {
    id: 'P2',
    slug: 'ecomission-marine-conservation-game',
    title: 'EcoMission: 3D Marine Conservation Game',
    shortTitle: 'EcoMission (3D Game)',
    status: 'ongoing',
    statusLabel: 'Ongoing',
    featured: true,
    category: 'Web / Software',
    categoryLine: 'Web Development · Educational Technology · 3D Interactive Software',
    timeframe: 'Final-year project (in development)',
    roleLabel: 'Team Architecture, System Integration & Persistence Lead',
    teamContext: 'Final-year team project · Industry stakeholder context: Fuze Ecoteer',
    accentTone: 'navy',
    visualKind: 'ecomission',
    visualCaption: 'Illustrative scene schematic — actual Three.js screenshots pending',
    summary:
      'Browser-based 3D educational game following a sea turtle’s conservation journey, featuring implemented beach and nearshore levels, environmental hazards, quizzes, and local checkpoint persistence.',
    overview:
      'EcoMission is a final-year undergraduate software project exploring interactive marine-conservation education in the browser. Framed around six planned levels following a sea turtle’s lifecycle and informed by stakeholder context from Fuze Ecoteer, the current build implements initial beach and nearshore stages with environmental hazards and integrated educational quizzes.',
    challenge:
      'Combining real-time 3D browser rendering, structured educational quizzes, and reliable offline-friendly progress saving without introducing a heavy backend infrastructure.',
    approach: [
      'Structured the application with TypeScript, Vite, and Three.js for modular scene and gameplay management.',
      'Designed client-side checkpoint and progress persistence using IndexedDB so players can resume sessions locally.',
      'Sequenced conservation hazards alongside concise quiz checkpoints to reinforce learning objectives during play.',
    ],
    personalContribution: [
      'System architecture, module integration, and requirements coordination across the team.',
      'Core gameplay flow coordination and IndexedDB-backed progress/checkpoint persistence design.',
    ],
    teamOutput:
      'Six-level conservation roadmap with initial beach and nearshore levels currently implemented; remaining levels, formal testing, and final deployment are still in progress.',
    stack: ['Three.js', 'TypeScript', 'Vite', 'IndexedDB'],
    outcomes: [
      'Initial beach and nearshore stages implemented with hazards, quiz prompts, and local persistence architecture.',
    ],
    limitations: [
      'All six planned levels are not yet completed; final user testing and deployment remain pending.',
      'Repository and live demo links have not been supplied publicly yet.',
    ],
    links: [],
    unavailableLinkNote: 'Repository and live demo URL not yet supplied publicly.',
  },
  {
    id: 'P3',
    slug: 'padishield-ai',
    title: 'PadiShield AI',
    shortTitle: 'PadiShield AI',
    status: 'ongoing',
    statusLabel: 'Ongoing',
    featured: true,
    category: 'IoT / Research',
    categoryLine: 'Applied AI · IoT · Agritech · Entrepreneurship',
    timeframe: 'Hult Prize AIU 2026/2027',
    roleLabel: 'Co-Founder and Computer Vision & AI Lead (team role)',
    teamContext: 'Hult Prize AIU 2026/2027 team software prototype',
    accentTone: 'cobalt',
    visualKind: 'padishield',
    visualCaption: 'Illustrative warehouse monitoring schematic — prototype uses simulated readings',
    summary:
      'Early-stage software prototype exploring post-harvest rice-storage monitoring through environmental parameters, acoustic exploration, risk scenarios, and an interactive warehouse interface.',
    overview:
      'Developed as a team entry for Hult Prize AIU 2026/2027, PadiShield AI demonstrates a conceptual workflow for monitoring stored paddy grain using temperature, humidity, and proposed acoustic sensing. The web prototype visualizes illustrative risk scenarios and an interactive warehouse view, while AI modeling and vision grading remain active research directions.',
    challenge:
      'Post-harvest grain spoilage is influenced by environmental conditions and pest activity, yet rural storage operators need affordable, interpretable early-warning workflows prior to deploying field hardware.',
    approach: [
      'Built an interactive web prototype communicating storage-zone status, illustrative sensor readings, and risk scenarios.',
      'Outlined an AI evaluation roadmap focusing first on acoustic data exploration and environmental signal processing.',
      'Scoped computer-vision grain grading as a subsequent research option dependent on labeled datasets.',
    ],
    personalContribution: [
      'Leading AI framing, model-evaluation planning, acoustic research direction, and data-processing concepts for the team.',
      'Collaborating on software prototype communication and technical validation scope.',
    ],
    teamOutput:
      'Software concept prototype presenting proposed hardware architecture, monitoring interface, and illustrative scenarios.',
    stack: ['Applied AI Concept', 'Acoustic Exploration', 'IoT Architecture', 'Web Prototype'],
    outcomes: [
      'Interactive team prototype published for competition demonstration (Hult Prize AIU 2026/2027).',
    ],
    limitations: [
      'All displayed readings in the demonstration are illustrative; hardware sensing and field validation are proposed, not completed.',
      'No claims are made regarding proven detection accuracy, commercial deployment, or achieved food-waste reduction.',
    ],
    links: [
      {
        label: 'Project Prototype',
        url: 'https://padishieldai.vercel.app/',
        note: 'Team prototype (external link not verified in build runtime)',
      },
    ],
  },
  {
    id: 'P4',
    slug: 'aiu-alumni-portal',
    title: 'AIU Alumni Portal',
    shortTitle: 'AIU Alumni Portal',
    status: 'documented',
    statusLabel: 'Documented',
    featured: true,
    category: 'Web / Software',
    categoryLine: 'Full-Stack · Web Development · Database Engineering',
    timeframe: 'Oct 2025–Feb 2026',
    roleLabel: 'Requirements Analysis & Database-Oriented Design',
    teamContext: 'Four-member academic team project',
    accentTone: 'navy',
    visualKind: 'alumni',
    visualCaption: 'Illustrative database schema and portal architecture diagram',
    summary:
      'Collaborative web portal for managing alumni profiles and records, grounded in structured requirements analysis, relational schema design, and front-end web interfaces.',
    overview:
      'Created by a four-member undergraduate team, the AIU Alumni Portal addresses alumni information organization through a web-based interface supported by structured data modeling. My work emphasized requirements specification and relational database design alongside collaborative development.',
    challenge:
      'Consolidating alumni profiles, cohort metadata, and communication records into a normalized schema that remains straightforward to query and maintain across web views.',
    approach: [
      'Conducted requirements analysis to map user roles, alumni record attributes, and core management workflows.',
      'Modeled relational SQL tables and entity relationships to preserve data integrity across alumni entries.',
      'Implemented web views using HTML, CSS, and JavaScript within a shared team repository.',
    ],
    personalContribution: [
      'Requirements analysis and database-oriented system design.',
      'Collaborative development and schema alignment with front-end team workflows.',
    ],
    teamOutput:
      'Shared repository containing the team’s alumni portal interface, documentation, and database-backed structure.',
    stack: ['HTML', 'CSS', 'JavaScript', 'SQL', 'Database Design'],
    outcomes: [
      'Completed academic team deliverable covering portal interface, requirements, and relational data modeling.',
    ],
    limitations: [
      'Hosted repository is a team/fork codebase rather than a solely authored original production system.',
    ],
    links: [
      {
        label: 'GitHub Repository (Team / Fork)',
        url: 'https://github.com/saif2bd/Project-based-Learning-Project',
        note: 'Collaborative academic project repository',
      },
    ],
  },
  {
    id: 'P5',
    slug: 'data-jobs-salary-dashboard',
    title: 'Data Jobs Salary Dashboard (Power BI)',
    shortTitle: 'Data Jobs Salary Dashboard',
    status: 'documented',
    statusLabel: 'Documented',
    featured: true,
    category: 'Data Science & Analytics',
    categoryLine: 'Data Analytics · Business Intelligence',
    timeframe: 'March 2026',
    roleLabel: 'Sole Author — Portfolio Project',
    teamContext: 'Individual portfolio project (two iterations)',
    accentTone: 'teal',
    visualKind: 'powerbi',
    visualCaption: 'Illustrative BI layout preview depicting salary bands and remote-work slices',
    summary:
      'Two-iteration Power BI reporting project analyzing data-sector salaries, job titles, demand patterns, remote-work proportions, and geographic distributions with DAX and Power Query.',
    overview:
      'Designed across two iterations—a comprehensive multi-view exploration followed by a focused single-page executive summary—this Power BI project transforms raw job-market records into an interactive reporting model covering compensation, role demand, remote arrangements, and regional patterns.',
    challenge:
      'Balancing analytical breadth with rapid executive readability when comparing salaries across disparate titles, experience tiers, and work modes.',
    approach: [
      'Cleaned and shaped source data using Power Query before constructing a structured relational data model.',
      'Authored DAX measures for core KPIs, salary comparisons, and dynamic filter contexts.',
      'Built interactive slicers, drill-through views, and a refined single-page dashboard iteration focused on decision clarity.',
    ],
    personalContribution: [
      'End-to-end data preparation, modeling, DAX calculations, visual layout, and iteration refinement.',
    ],
    stack: ['Microsoft Power BI', 'Power Query', 'DAX', 'Data Modeling', 'Data Visualization'],
    outcomes: [
      'Two documented dashboard iterations available in the GitHub repository.',
    ],
    limitations: [
      'Reflects the underlying job-market dataset scope rather than live salary feeds.',
    ],
    links: [
      {
        label: 'GitHub Repository',
        url: 'https://github.com/saif2bd/Power_BI_Dashboard',
        note: 'Portfolio repository',
      },
    ],
  },
  {
    id: 'P6',
    slug: 'paddy-irrigation-decision-support',
    title: 'Cloud-Based Paddy Irrigation Decision Support Using IoT and AI',
    shortTitle: 'Paddy Irrigation Decision Support',
    status: 'ongoing',
    statusLabel: 'Ongoing',
    featured: true,
    category: 'IoT / Research',
    categoryLine: 'AI/ML · Cloud · IoT · Research Manuscript',
    timeframe: 'Manuscript in preparation',
    roleLabel: 'Lead Research Design (Simulation-Only)',
    teamContext: 'Ongoing research manuscript · Pendang, Kedah context',
    accentTone: 'cobalt',
    visualKind: 'irrigation',
    visualCaption: 'Conceptual diagram of freshness-aware forecasting under transmission disruption',
    summary:
      'Simulation-based research manuscript designing six-hour paddy water-level forecasting and freshness-aware irrigation advisories with calibrated prediction intervals under transmission loss.',
    overview:
      'Framed around the Pendang, Kedah agricultural context, this ongoing manuscript investigates how irrigation decision-support advisories behave when IoT sensor transmissions experience delays or dropouts. It proposes comparing persistence, Random Forest, and support vector regression baselines alongside calibrated uncertainty intervals and explicit measurement-age awareness.',
    challenge:
      'Standard forecasting evaluations assume continuous telemetry. In rural field networks, delayed or missing sensor readings can make point predictions appear falsely confident.',
    approach: [
      'Formulate a six-hour water-level forecasting task incorporating explicit missingness and measurement-age indicators.',
      'Compare persistence, Random Forest, and support vector regression models inside a simulation-only protocol.',
      'Evaluate calibrated prediction intervals and advisory policies under controlled transmission-disruption scenarios.',
    ],
    personalContribution: [
      'Problem framing, simulation protocol design, and manuscript preparation.',
    ],
    stack: ['Forecasting Design', 'Random Forest', 'SVR', 'Calibration & Uncertainty', 'IoT / Cloud'],
    outcomes: [
      'Research design established; manuscript currently in preparation.',
    ],
    limitations: [
      'Simulation-only study design—not field-measured agricultural effectiveness or completed empirical results.',
      'No unpublished manuscript PDF is distributed publicly prior to owner review and release.',
    ],
    links: [],
    unavailableLinkNote: 'Unpublished manuscript — linked internally to the Research section.',
    relatedResearchSlug: 'paddy-irrigation-decision-support',
  },
  // Archive / Learning Repositories
  {
    id: 'A1',
    slug: 'ml-knn-experiments',
    title: 'Machine Learning Experiments (KNN Learning Repository)',
    shortTitle: 'ML & KNN Experiments',
    status: 'documented',
    statusLabel: 'Documented',
    isArchive: true,
    category: 'ML / Computer Vision',
    categoryLine: 'Archive · Learning Work',
    timeframe: 'Coursework / self-study',
    roleLabel: 'Individual Learning Repository',
    teamContext: 'Exploratory exercises — not a production ML system',
    accentTone: 'teal',
    visualKind: 'knn',
    visualCaption: 'Conceptual nearest-neighbor classification diagram',
    summary:
      'Introductory machine learning experiments focused on K-Nearest Neighbors (KNN) and foundational classification exercises.',
    overview:
      'A personal learning repository documenting hands-on experimentation with KNN classification concepts and notebook-based evaluation basics.',
    challenge: 'Translating textbook distance-based classification mechanics into reproducible code exercises.',
    approach: [
      'Implemented exploratory notebooks testing KNN behavior and basic parameter choices.',
    ],
    personalContribution: ['All documented learning exercises in the repository.'],
    stack: ['Python', 'Jupyter Notebook', 'Machine Learning Basics'],
    outcomes: ['Archived learning reference for foundational supervised learning concepts.'],
    limitations: ['Learning coursework only; not a production machine learning system or benchmarked library.'],
    links: [
      {
        label: 'GitHub Repository',
        url: 'https://github.com/saif2bd/Machine-Learning',
        note: 'Learning repository',
      },
    ],
  },
  {
    id: 'A2',
    slug: 'aiu-moodle-lms-requirements',
    title: 'AIU Moodle LMS Requirements Engineering',
    shortTitle: 'Moodle LMS Requirements',
    status: 'documented',
    statusLabel: 'Documented',
    isArchive: true,
    category: 'Web / Software',
    categoryLine: 'Archive · Requirements Engineering',
    timeframe: 'Academic coursework',
    roleLabel: 'Academic Documentation',
    teamContext: 'Scope and individual contributions to be confirmed before final release',
    accentTone: 'navy',
    visualKind: 'moodle',
    visualCaption: 'Illustrative requirements documentation cover',
    summary:
      'Academic requirements engineering documentation analyzing learning management system workflows and specifications.',
    overview:
      'Structured software requirements documentation created in an academic context to examine Moodle LMS user needs, functional specifications, and workflow clarity.',
    challenge: 'Capturing stakeholder requirements clearly before system implementation.',
    approach: [
      'Organized academic requirement specifications, workflow descriptions, and documentation artifacts.',
    ],
    personalContribution: ['Individual contribution scope to be confirmed prior to public CV release.'],
    stack: ['Requirements Engineering', 'Documentation', 'GitHub'],
    outcomes: ['Documented specification repository available for reference.'],
    limitations: ['Documentation artifact rather than a deployed software build.'],
    links: [
      {
        label: 'GitHub Repository',
        url: 'https://github.com/saif2bd/AIU-Moodle-LMS-RE',
        note: 'Academic documentation',
      },
    ],
  },
  {
    id: 'A3',
    slug: 'food-ordering-requirements',
    title: 'Food Ordering System Requirements',
    shortTitle: 'Food Ordering Requirements',
    status: 'documented',
    statusLabel: 'Documented',
    isArchive: true,
    category: 'Web / Software',
    categoryLine: 'Archive · Requirements Engineering',
    timeframe: 'Academic coursework',
    roleLabel: 'Academic Documentation',
    teamContext: 'Requirements specification — not a completed application',
    accentTone: 'navy',
    visualKind: 'foodorder',
    visualCaption: 'Illustrative system specification diagram',
    summary:
      'Software requirements specification documenting functional and non-functional expectations for a food ordering workflow.',
    overview:
      'An academic requirements-engineering exercise outlining ordering workflows, user roles, and system constraints prior to coding.',
    challenge: 'Structuring unambiguous requirements across customer, menu, and fulfillment workflows.',
    approach: [
      'Drafted functional specifications and structured requirement records stored in version control.',
    ],
    personalContribution: ['Requirements documentation artifacts in the shared academic context.'],
    stack: ['Requirements Engineering', 'Documentation', 'GitHub'],
    outcomes: ['Archived requirements engineering deliverable.'],
    limitations: ['Documentation only; not a completed or deployed web application.'],
    links: [
      {
        label: 'GitHub Repository',
        url: 'https://github.com/saif2bd/FoodOrder-System-Requirements',
        note: 'Requirements repository',
      },
    ],
  },
  // Planned Future Projects
  {
    id: 'PL1',
    slug: 'enterprise-knowledge-assistant-rag',
    title: 'Enterprise Knowledge Assistant — RAG and Tool Calling',
    shortTitle: 'Enterprise Knowledge Assistant',
    status: 'planned',
    statusLabel: 'Planned',
    category: 'AI / Generative AI',
    categoryLine: 'Planned · Target January 2027 · Generative AI',
    timeframe: 'Planned — target Jan 2027',
    roleLabel: 'Planned Individual Build',
    teamContext: 'Future portfolio expansion — not yet built',
    accentTone: 'amber',
    visualKind: 'rag',
    visualCaption: 'Blueprint preview — planned architecture, no completed build or metrics',
    summary:
      'Planned retrieval-augmented generation assistant combining document indexing, grounded citations, structured evaluation, and controlled tool calling.',
    overview:
      'Scheduled as an upcoming build to strengthen applied Generative AI portfolio evidence. The planned system will ingest technical documents, retrieve grounded passages via FAISS, orchestrate tool calls where appropriate, and expose a FastAPI service.',
    challenge:
      'Reducing unsupported responses in document-grounded QA while keeping retrieval latency and evaluation repeatable.',
    approach: [
      'Intended stack: Python, LangChain, LangGraph (where appropriate), FAISS, LLM API, and FastAPI.',
      'Plan to pair document chunking and citation-backed answers with an explicit retrieval evaluation harness.',
      'Design constrained tool-calling flows with clear error handling and fallback responses.',
    ],
    personalContribution: ['Planned solo implementation (not yet started).'],
    stack: ['Python', 'LangChain', 'LangGraph', 'FAISS', 'LLM API', 'FastAPI'],
    outcomes: ['No completed results yet — scheduled for January 2027.'],
    limitations: ['This is a roadmap plan, not a finished or deployed application.'],
    links: [],
    unavailableLinkNote: 'Planned project (target January 2027) — no repository or demo available yet.',
  },
  {
    id: 'PL2',
    slug: 'industrial-visual-defect-detection',
    title: 'Industrial Visual Defect Detection and Inference API',
    shortTitle: 'Visual Defect Detection API',
    status: 'planned',
    statusLabel: 'Planned',
    category: 'ML / Computer Vision',
    categoryLine: 'Planned · Target February 2027 · Computer Vision',
    timeframe: 'Planned — target Feb 2027',
    roleLabel: 'Planned Individual Build',
    teamContext: 'Future portfolio expansion — not yet built',
    accentTone: 'amber',
    visualKind: 'defect',
    visualCaption: 'Blueprint preview — planned inspection pipeline, no completed build or metrics',
    summary:
      'Planned computer-vision inspection pipeline and containerized FastAPI inference service emphasizing reproducible evaluation and clean deployment.',
    overview:
      'Targeted for February 2027, this planned build aims to combine classical preprocessing, PyTorch-based defect classification or localization, error analysis, and a Dockerized inference API.',
    challenge:
      'Handling class imbalance and lighting variance cleanly while packaging trained weights into a reproducible serving endpoint.',
    approach: [
      'Intended stack: Python, PyTorch, OpenCV, scikit-learn, FastAPI, and Docker.',
      'Plan to evaluate model errors systematically across defect types and threshold settings.',
      'Package reproducible preprocessing and inference inside a documented container setup.',
    ],
    personalContribution: ['Planned solo implementation (not yet started).'],
    stack: ['Python', 'PyTorch', 'OpenCV', 'scikit-learn', 'FastAPI', 'Docker'],
    outcomes: ['No completed results yet — scheduled for February 2027.'],
    limitations: ['This is a roadmap plan, not a finished system or measured benchmark.'],
    links: [],
    unavailableLinkNote: 'Planned project (target February 2027) — no repository or demo available yet.',
  },
  // Clearly Labeled Demo Projects (Prototype Testing Only)
  {
    id: 'DM1',
    slug: 'demo-agentic-research-assistant',
    title: '[Demo Project] Agentic Research Assistant',
    shortTitle: 'Agentic Research Assistant',
    status: 'demo',
    statusLabel: 'Demo Project',
    category: 'AI / Generative AI',
    categoryLine: 'Fictional Prototype Example · Not Real Experience',
    timeframe: 'Prototype placeholder',
    roleLabel: 'Demo Placeholder Record',
    teamContext: 'Fictional example for testing filter & detail-page UI only',
    accentTone: 'amber',
    visualKind: 'demo-agent',
    visualCaption: 'Demo Project illustration — fictional example, not an accomplished project',
    summary:
      'Clearly labeled fictional placeholder demonstrating how a multi-step Generative AI workflow card and case study appear inside this portfolio interface.',
    overview:
      'This entry is a fictional prototype record included solely to evaluate category filtering, search, and detail-page rendering for future AI projects. It does not represent completed work, real code, or verified experience by Mohammad Saiful Islam.',
    challenge: 'Prototype testing placeholder — verifying layout density and long-form case study hierarchy.',
    approach: [
      'Illustrative multi-step workflow mockup for UI testing only.',
      'Excluded from all real accomplishment counts on the homepage and CV.',
    ],
    personalContribution: ['Not applicable — fictional demo placeholder.'],
    stack: ['Prototype Placeholder', 'UI Test Record'],
    outcomes: ['Not applicable — demo record only.'],
    limitations: ['Fictional entry. Do not interpret as real employment, code, or research experience.'],
    links: [],
    unavailableLinkNote: 'No repository exists — this is a fictional Demo Project for prototype testing.',
  },
  {
    id: 'DM2',
    slug: 'demo-retail-analytics-dashboard',
    title: '[Demo Project] Retail Analytics Dashboard',
    shortTitle: 'Retail Analytics Dashboard',
    status: 'demo',
    statusLabel: 'Demo Project',
    category: 'Data Science & Analytics',
    categoryLine: 'Fictional Prototype Example · Not Real Experience',
    timeframe: 'Prototype placeholder',
    roleLabel: 'Demo Placeholder Record',
    teamContext: 'Fictional example for testing filter & detail-page UI only',
    accentTone: 'amber',
    visualKind: 'demo-retail',
    visualCaption: 'Demo Project illustration — fictional example, not an accomplished project',
    summary:
      'Clearly labeled fictional placeholder demonstrating how an additional Business Intelligence dashboard entry appears alongside verified portfolio projects.',
    overview:
      'This entry is a fictional prototype record included solely to test portfolio filtering, status labeling, and detail-view navigation. It is excluded from achievement counts, the printable CV, and documented project claims.',
    challenge: 'Prototype testing placeholder — verifying visual contrast between verified and demo items.',
    approach: [
      'Illustrative cohort and basket-summary mockup rendered strictly for design review.',
    ],
    personalContribution: ['Not applicable — fictional demo placeholder.'],
    stack: ['Prototype Placeholder', 'UI Test Record'],
    outcomes: ['Not applicable — demo record only.'],
    limitations: ['Fictional entry. Do not interpret as real employment, client work, or measured metrics.'],
    links: [],
    unavailableLinkNote: 'No repository exists — this is a fictional Demo Project for prototype testing.',
  },
];

export const REAL_PROJECT_COUNT = PROJECTS.filter(
  (p) => p.status === 'documented' || p.status === 'ongoing',
).length;
