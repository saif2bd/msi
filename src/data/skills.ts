export type SkillConfidence =
  | 'Documented use'
  | 'Research exposure'
  | 'Self-reported familiarity'
  | 'Planned / learning';

export interface SkillGroup {
  id: string;
  title: string;
  basis: SkillConfidence;
  accent: 'cobalt' | 'teal' | 'navy' | 'amber';
  summary: string;
  items: string[];
  evidenceLabel?: string;
  evidenceRoute?: string;
}

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'languages-tools',
    title: 'Languages & Development Tools',
    basis: 'Documented use',
    accent: 'navy',
    summary: 'Core programming, database querying, and collaborative development workflow tools used across coursework, labs, and repositories.',
    items: [
      'Python',
      'SQL',
      'TypeScript',
      'HTML',
      'CSS',
      'JavaScript',
      'Git',
      'GitHub',
      'Jupyter Notebook',
      'VS Code',
    ],
    evidenceLabel: 'View documented projects',
    evidenceRoute: '/projects',
  },
  {
    id: 'web-data-eng',
    title: 'Web, Interactive Apps & Data Engineering',
    basis: 'Documented use',
    accent: 'navy',
    summary: 'Frameworks, persistence primitives, and relational design applied in dashboards, interactive web applications, and TA lab sessions.',
    items: [
      'Streamlit',
      'Plotly',
      'Three.js',
      'Vite',
      'IndexedDB',
      'MySQL',
      'Database modeling',
      'Requirements engineering',
    ],
    evidenceLabel: 'See EcoMission & Alumni Portal',
    evidenceRoute: '/projects/ecomission-marine-conservation-game',
  },
  {
    id: 'analytics',
    title: 'Analytics & Business Intelligence',
    basis: 'Documented use',
    accent: 'teal',
    summary: 'Exploratory analysis, data-quality assessment, and interactive reporting workflows. Tableau is noted under coursework/learning.',
    items: [
      'Data preprocessing',
      'Exploratory data analysis',
      'Data visualization',
      'Microsoft Power BI',
      'DAX',
      'Power Query',
      'Tableau (learning / coursework)',
    ],
    evidenceLabel: 'See PM2.5 & Power BI dashboards',
    evidenceRoute: '/projects/pm25-air-quality-dashboard',
  },
  {
    id: 'ai-ml-research',
    title: 'AI / ML Research Exposure',
    basis: 'Research exposure',
    accent: 'cobalt',
    summary: 'Methods encountered and evaluated within peer-reviewed team manuscripts, conference research, and simulation-based study design.',
    items: [
      'Deep learning',
      'CNNs',
      'Semantic segmentation',
      'Multimodal classification',
      'Cross-validation',
      'Class imbalance handling',
      'Domain-shift evaluation',
      'Calibration & uncertainty',
      'SHAP',
      'Grad-CAM',
      'Integrated Gradients',
    ],
    evidenceLabel: 'View peer-reviewed research',
    evidenceRoute: '/research',
  },
  {
    id: 'genai-llms',
    title: 'Generative AI & LLMs',
    basis: 'Self-reported familiarity',
    accent: 'cobalt',
    summary: 'Active technical focus and development area for upcoming builds and internship readiness; LangChain and LangGraph reflect self-reported familiarity.',
    items: [
      'LangChain (familiarity)',
      'LangGraph (familiarity)',
      'Retrieval-augmented generation (focus)',
      'Prompt engineering (focus)',
      'Embeddings (focus)',
      'Tool calling (focus)',
      'Agentic workflows (focus)',
    ],
    evidenceLabel: 'See planned RAG project',
    evidenceRoute: '/projects/enterprise-knowledge-assistant-rag',
  },
  {
    id: 'planned-stack',
    title: 'Planned / Learning Stack (Verify Before Release)',
    basis: 'Planned / learning',
    accent: 'amber',
    summary: 'Libraries and deployment tooling identified for ongoing study and planned Q1 2027 projects—grouped explicitly as learning targets rather than verified mastery.',
    items: [
      'NumPy',
      'pandas',
      'scikit-learn',
      'PyTorch',
      'TensorFlow',
      'OpenCV',
      'FastAPI',
      'Vector databases',
      'Docker',
      'AWS',
    ],
    evidenceLabel: 'See planned builds',
    evidenceRoute: '/projects',
  },
];
