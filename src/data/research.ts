export type ResearchStatus = 'published' | 'presented' | 'ongoing';

export type ResearchVisualKind = 'er-ihc' | 'respiratory' | 'social-finance' | 'irrigation';

export interface ResearchRecord {
  id: string;
  slug: string;
  title: string;
  shortTitle: string;
  status: ResearchStatus;
  statusLabel: string;
  venue: string;
  venueMeta: string;
  date: string;
  year: string;
  doi?: string;
  doiUrl?: string;
  authorRole: string;
  authorsLine: string;
  citation: string;
  visualKind: ResearchVisualKind;
  visualCaption: string;
  summary: string;
  methodology: string[];
  contributions: string[];
  findingsAndLimitations: string[];
  topics: string[];
  relatedProjectSlug?: string;
  awardNote?: string;
}

export const RESEARCH_INTERESTS = [
  'Deep learning',
  'Medical AI',
  'Explainable AI',
  'Multimodal learning',
  'Large language models',
  'Trustworthy AI',
  'Uncertainty and calibration',
  'Domain-shift robustness',
] as const;

export const RESEARCH_ITEMS: ResearchRecord[] = [
  {
    id: 'R1',
    slug: 'er-ihc-breast-cancer-segmentation',
    title:
      'Toward AI-Assisted Precision Diagnostics in Breast Cancer: Source-Group-Preserving Evaluation of Class-Imbalance Strategies for Ordered ER-IHC Segmentation',
    shortTitle: 'Ordered ER-IHC Segmentation (Diagnostics, MDPI)',
    status: 'published',
    statusLabel: 'Published Journal Article',
    venue: 'Diagnostics (MDPI)',
    venueMeta: 'Diagnostics 2026, 16(17), 2752 · Documented as Q1 (2025 JCR)',
    date: 'August 2026',
    year: '2026',
    doi: '10.3390/diagnostics16172752',
    doiUrl: 'https://doi.org/10.3390/diagnostics16172752',
    authorRole: 'Second author',
    authorsLine:
      'Includes Md Saiful Arefin, Mohammad Saiful Islam (Second author), Md Serajun Nabi, Rashadul Islam Sumon, Maria Lapina, Vitalii Lapin, and Mohammed Muthanna.',
    citation:
      'Diagnostics 2026, 16(17), 2752. DOI: https://doi.org/10.3390/diagnostics16172752 (Second author: Mohammad Saiful Islam).',
    visualKind: 'er-ihc',
    visualCaption: 'Conceptual diagram of the source-group-preserving evaluation protocol',
    summary:
      'Team study comparing six class-imbalance training strategies for ordered ER-IHC breast cancer segmentation using ResUNet-DS under nested source-group-preserving evaluation and ensembles.',
    methodology: [
      'Evaluated six training strategies targeting class imbalance across ordered ER-IHC segmentation masks.',
      'Used ResUNet-DS on 220 image–mask patches organized across 44 source groups to prevent leakage across splits.',
      'Applied nested source-group-preserving evaluation alongside ensemble comparisons.',
    ],
    contributions: [
      'Experiments and analyses conducted collaboratively with the research team.',
      'Preparation of figures and tables summarizing quantitative and comparative observations.',
      'Manuscript drafting and submission/revision coordination.',
    ],
    findingsAndLimitations: [
      'The unweighted baseline achieved a mean foreground Dice score of 0.7479.',
      'Primary paired differences among imbalance strategies were not statistically significant.',
      'Numerical results should not be interpreted as clinical diagnostic performance.',
      'Journal ranking (Q1, 2025 JCR) is presented strictly as documented in the candidate’s CV for that year.',
    ],
    topics: ['Medical AI', 'Semantic Segmentation', 'Class Imbalance', 'Leakage-Safe Evaluation'],
  },
  {
    id: 'R2',
    slug: 'explainable-multimodal-respiratory-audio',
    title:
      'Explainable Multi-Modal Deep Learning for Recording-Level Classification of Respiratory Audio Signals Under Internal and Domain-Shift Evaluation',
    shortTitle: 'Explainable Respiratory Audio Classification (Life, MDPI)',
    status: 'published',
    statusLabel: 'Published Journal Article',
    venue: 'Life (MDPI)',
    venueMeta: 'Life 2026, 16(7), 1108',
    date: 'July 2026',
    year: '2026',
    doi: '10.3390/life16071108',
    doiUrl: 'https://doi.org/10.3390/life16071108',
    authorRole: 'Fourth author',
    authorsLine: 'Co-authored team publication — Mohammad Saiful Islam (Fourth author).',
    citation:
      'Life 2026, 16(7), 1108. DOI: https://doi.org/10.3390/life16071108 (Fourth author: Mohammad Saiful Islam).',
    visualKind: 'respiratory',
    visualCaption: 'Conceptual diagram of multimodal fusion and explainability workflow',
    summary:
      'Team investigation of five-class recording-level respiratory audio classification pairing a CNN–BiLSTM–attention branch with handcrafted acoustic features, domain-shift testing, and post-hoc explainability.',
    methodology: [
      'Combined a CNN–BiLSTM–attention neural branch with handcrafted acoustic features for five-class recording-level classification.',
      'Evaluated performance under both internal splits and domain-shift settings.',
      'Applied explainability methods including Grad-CAM, Integrated Gradients, and SHAP to examine model focus.',
    ],
    contributions: [
      'Research investigation and writing the original manuscript draft within the collaborative team.',
    ],
    findingsAndLimitations: [
      'Focused on multimodal robustness and interpretability under domain shift.',
      'No unverified accuracy figures or individual model-ownership claims are asserted in this portfolio.',
    ],
    topics: ['Multimodal Learning', 'Explainable AI', 'Domain-Shift Robustness', 'Audio Classification'],
  },
  {
    id: 'R3',
    slug: 'responsible-ai-inclusive-social-finance',
    title:
      'Responsible AI for Inclusive Social Finance: A Context-Aware, Leakage-Safe Framework for Predicting Funding Difficulty and Supporting Human Decisions in Microfinance Crowdfunding',
    shortTitle: 'Responsible AI for Social Finance (ISBCE 2026)',
    status: 'presented',
    statusLabel: 'Conference Research · Award',
    venue: 'ISBCE 2026 — Albukhary International University, Malaysia',
    venueMeta: 'Presented 13 October 2026 · Second Prize announced 15 October 2026',
    date: 'October 2026',
    year: '2026',
    authorRole: 'Co-author and presenter',
    authorsLine: 'Co-authored with supervisor Dr. Nor Haniza Mohd Khir.',
    citation:
      'ISBCE 2026 (International Social Business Conference & Exhibition), Albukhary International University, Malaysia. Presented 13 October 2026. Second Prize — Best Paper & Presenter Award (Academic Category).',
    visualKind: 'social-finance',
    visualCaption: 'Conceptual decision-support framework diagram',
    summary:
      'Co-authored conference research proposing a context-aware, leakage-safe framework for anticipating funding difficulty in microfinance crowdfunding while keeping human decision-makers in the loop.',
    methodology: [
      'Structured problem framing around context awareness and leakage-safe evaluation in microfinance crowdfunding data.',
      'Positioned model outputs as decision-support signals for human review rather than automated approval or rejection.',
    ],
    contributions: [
      'Co-authored manuscript and presented the research at ISBCE 2026 on 13 October 2026.',
    ],
    findingsAndLimitations: [
      'Awarded Second Prize — Best Paper & Presenter Award (Academic Category), announced 15 October 2026.',
      'Conference presentation only; no journal publication status, extra evaluation metrics, or DOI is claimed.',
    ],
    topics: ['Trustworthy AI', 'Leakage-Safe Evaluation', 'Human-in-the-Loop', 'Social Finance'],
    awardNote: 'Second Prize — Best Paper & Presenter Award (Academic Category), ISBCE 2026',
  },
  {
    id: 'R4',
    slug: 'paddy-irrigation-decision-support',
    title: 'Cloud-Based Paddy Irrigation Decision Support Using IoT and AI',
    shortTitle: 'Cloud-Based Paddy Irrigation Decision Support',
    status: 'ongoing',
    statusLabel: 'Manuscript in Preparation',
    venue: 'Ongoing research manuscript (simulation-only)',
    venueMeta: 'Application context: Pendang, Kedah, Malaysia',
    date: 'In preparation',
    year: '2026–2027',
    authorRole: 'Lead research design',
    authorsLine: 'Mohammad Saiful Islam (ongoing study).',
    citation:
      'Manuscript in preparation — simulation-only study design. Do not cite as published or peer-reviewed research.',
    visualKind: 'irrigation',
    visualCaption: 'Conceptual diagram of freshness-aware forecasting and advisory intervals',
    summary:
      'Simulation-only study investigating six-hour paddy water-level forecasting and freshness-aware irrigation advisories with calibrated prediction intervals under IoT transmission disruption.',
    methodology: [
      'Six-hour water-level forecasting task incorporating measurement age and missingness indicators.',
      'Proposed model comparison: persistence baseline, Random Forest, and support vector regression (SVR).',
      'Policy comparison evaluating advisory behavior under simulated transmission loss and stale observations.',
    ],
    contributions: [
      'Study design, forecasting framing, and ongoing manuscript preparation.',
    ],
    findingsAndLimitations: [
      'Simulation-only design — not field-measured effectiveness or completed results.',
      'No public PDF download is provided prior to completion and owner approval.',
    ],
    topics: ['Uncertainty and Calibration', 'Time-Series Forecasting', 'IoT Systems', 'Agritech'],
    relatedProjectSlug: 'paddy-irrigation-decision-support',
  },
];
