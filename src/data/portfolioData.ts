export interface SkillItem {
  name: string;
  level: string;
  percent: number;
}

export const PERSONAL = {
  name: 'Rahul Mishra',
  firstName: 'RAHUL',
  lastName: 'MISHRA',
  identity:
    'MSc Biotechnology Student | Aspiring Bioinformatician | Computational Biology Enthusiast | AI/ML in Biotechnology',
  tagline: 'Exploring the intersection of biology, computation and artificial intelligence.',
  email: 'rm0212174@gmail.com',
  linkedin: 'https://linkedin.com/in/rahul-mishra-315962375',
  github: 'https://github.com/rm0212174-star',
  portfolioRepo: 'https://github.com/rm0212174-star/rahul-mishra-portfolio',
  biobuddyLive: 'https://biobuddy-2wq3.onrender.com',
  biobuddyRepo: 'https://github.com/rm0212174-star/BioBuddy',
  gastricRepo: 'https://github.com/rm0212174-star/Gastric-Cancer-GSE17154',
  location: 'Bengaluru, Karnataka, India',
  resumePath: '/Rahul_Mishra_Resume.pdf',
  portraitPath: '/rahul-sticker.png',
};

export const INTRO_SUBTITLES = [
  { text: "HELLO, I'M", accent: false, size: 'sm' as const },
  { text: 'RAHUL MISHRA', accent: true, size: 'lg' as const },
  { text: 'AN MSc BIOTECHNOLOGY STUDENT', accent: false, size: 'md' as const },
  { text: 'AT DAYANANDA SAGAR UNIVERSITY, BENGALURU.', accent: false, size: 'sm' as const },
  { text: 'ASPIRING BIOINFORMATICIAN.', accent: true, size: 'md' as const },
  {
    text: 'EXPLORING THE INTERSECTION OF BIOLOGY, COMPUTATION AND ARTIFICIAL INTELLIGENCE.',
    accent: false,
    size: 'sm' as const,
  },
];

export const ABOUT_HIGHLIGHTS = [
  'MSc Biotechnology',
  'Bioinformatics',
  'Computational Biology',
  'AI/ML',
  'Research & Data Analysis',
  'Independent Project Development',
];

export const EDUCATION = [
  {
    degree: 'M.Sc. Biotechnology',
    institution: 'Dayananda Sagar University',
    location: 'Bengaluru, Karnataka, India',
    period: '2025 — May 2027 (Expected)',
    status: 'Second-Year Student',
    details:
      'Graduate coursework and laboratory practicals spanning molecular biology, biochemistry, bioprocess principles, and computational bioinformatics.',
  },
  {
    degree: 'B.Sc. Life Science',
    institution: 'Pandit Deendayal Upadhyay University',
    location: 'Rajasthan, India',
    period: '2021 — 2024',
    status: 'Completed',
    details:
      'Undergraduate academic foundation in Chemistry, Botany, and Zoology with foundational laboratory practicals.',
  },
];

export const COMPUTATIONAL_SKILLS: SkillItem[] = [
  { name: 'Python', level: 'Beginner', percent: 38 },
  { name: 'R Programming', level: 'Beginner', percent: 35 },
  { name: 'SQL', level: 'Beginner', percent: 30 },
  { name: 'Node.js', level: 'Beginner', percent: 34 },
  { name: 'FastAPI & Flask', level: 'Beginner', percent: 32 },
  { name: 'Matplotlib', level: 'Beginner', percent: 36 },
  { name: 'Tableau & Power BI', level: 'Beginner', percent: 32 },
  { name: 'Git and GitHub', level: 'Beginner', percent: 36 },
  { name: 'Statistics and Data Analysis', level: 'Beginner', percent: 35 },
  { name: 'AI/ML', level: 'Beginner', percent: 32 },
  { name: 'Bioinformatics', level: 'Beginner', percent: 38 },
  { name: 'NGS Analysis', level: 'Beginner', percent: 28 },
];

export const BIOINFORMATICS_ACTIVITIES = [
  {
    title: 'Gene Expression Analysis',
    desc: 'Exploring microarray transcriptomic matrices across tumor and normal cohorts.',
  },
  {
    title: 'GEO Dataset Exploration',
    desc: 'Retrieving, inspecting, and structuring public NCBI GEO series (GSE17154 / GPL6699).',
  },
  {
    title: 'Data Cleaning and Preprocessing',
    desc: 'Handling probe-level annotations, normalization checks, and missing-value filtering.',
  },
  {
    title: 'Differential Gene Expression Analysis',
    desc: 'Applying statistical contrast workflows (limma) to identify expression shifts.',
  },
  {
    title: 'Statistical Analysis',
    desc: 'Hypothesis testing, p-value adjustment, and exploratory distribution checks.',
  },
  {
    title: 'Biological Data Visualization',
    desc: 'Generating heatmaps, volcano-style plots, and network diagrams for interpretation.',
  },
  {
    title: 'Biological Interpretation',
    desc: 'Mapping GO terms, pathway enrichment, and STRING protein–protein interaction networks.',
  },
  {
    title: 'Research Documentation',
    desc: 'Maintaining reproducible scripts, structured markdown reports, and GitHub repositories.',
  },
];

export const LAB_SKILLS_GROUPED = {
  handsOn: [
    'Thin-Layer Chromatography (TLC)',
    'Qualitative & Quantitative Biochemical Assays',
    'Reagent & Physiological Buffer Preparation',
    'pH Adjustment & Molarity Calculations',
    'Aseptic Techniques & Laminar Airflow Practices',
    'Laboratory Notebook & SOP Documentation',
  ],
  courseworkExposure: [
    'Genomic DNA / RNA Isolation',
    'PCR Reaction Setup',
    'Agarose Gel Electrophoresis',
    'Biosafety & Chemical Hygiene Compliance',
  ],
  theoreticalKnowledge: [
    'Clinical Research & Trial Phases (I–IV)',
    'ICH-GCP Fundamentals',
    'Pharmacovigilance & Drug Safety Basics',
    'Adverse Events (AE) & Serious Adverse Events (SAE)',
    'Cell Signaling & Cell Cycle Regulation',
  ],
};

export const CAPABILITY_INDEX = [
  {
    num: '01',
    title: 'TRANSCRIPTOMIC & BIOINFORMATICS PIPELINES',
    summary: 'Public GEO dataset extraction, preprocessing, differential expression & network exploration.',
    target: 'projects',
  },
  {
    num: '02',
    title: 'AI-ASSISTED BIOTECHNOLOGY APPLICATIONS',
    summary: 'Full-stack web platforms integrating Gemini API for laboratory & student learning.',
    target: 'projects',
  },
  {
    num: '03',
    title: 'WET-LAB & MOLECULAR BIOLOGY FOUNDATIONS',
    summary: 'Academic practical training in TLC, biochemical assays, buffer prep, and aseptic SOPs.',
    target: 'skills',
  },
  {
    num: '04',
    title: 'SCIENTIFIC LITERATURE & DATA INTERPRETATION',
    summary: 'Structured PubMed/Google Scholar review, biological interpretation, and reproducible docs.',
    target: 'research',
  },
];

export const GASTRIC_WORKFLOW = [
  'GEO DATASET',
  'DATA EXTRACTION',
  'DATA PREPROCESSING',
  'STATISTICAL ANALYSIS',
  'DIFFERENTIAL EXPRESSION',
  'GENE IDENTIFICATION',
  'VISUALIZATION',
  'BIOLOGICAL INTERPRETATION',
];

export const BIOBUDDY_FEATURES = [
  { id: '01', name: 'Ask BioBuddy', desc: 'Conversational AI learning assistant tailored for biotechnology concepts.' },
  { id: '02', name: 'Explain a Topic', desc: 'Simplified, structured scientific explanations for complex pathways.' },
  { id: '03', name: 'Lab Assistant', desc: 'Interactive laboratory equipment & protocol learning support.' },
  { id: '04', name: 'Generate MCQs', desc: 'On-demand practice questions for self-assessment across core subjects.' },
  { id: '05', name: 'Viva Practice', desc: 'Simulated oral examination preparation for practical lab vivas.' },
  { id: '06', name: 'Summarize PDF', desc: 'Rapid academic document & protocol summarization.' },
  { id: '07', name: 'Research Finder', desc: 'Streamlined discovery of relevant life-science research resources.' },
  { id: '08', name: 'Puzzle Arcade', desc: 'Interactive educational games reinforcing biotechnology terminology.' },
  { id: '09', name: 'Career Hub', desc: 'Curated career exploration pathways in biotech & bioinformatics.' },
  { id: '10', name: 'Leaderboard', desc: 'Student engagement and progress tracking.' },
];

export const RESEARCH_NODES = [
  {
    id: 'molbio',
    label: 'Molecular Biology',
    question: 'How do regulatory RNAs and chromatin dynamics orchestrate cellular fate?',
    x: 18,
    y: 26,
  },
  {
    id: 'sysbio',
    label: 'Systems Biology',
    question: 'Can multi-scale mathematical models predict cellular pathway perturbations?',
    x: 42,
    y: 16,
  },
  {
    id: 'multiomics',
    label: 'Multiomics',
    question: 'How does integrating transcriptomics with proteomics sharpen disease subtyping?',
    x: 68,
    y: 22,
  },
  {
    id: 'network',
    label: 'Network Biology',
    question: 'Which hub proteins drive topological fragility in disease interaction networks?',
    x: 84,
    y: 44,
  },
  {
    id: 'genomics',
    label: 'Genomics',
    question: 'How can population-scale genomic variation inform precision medicine in India?',
    x: 24,
    y: 54,
  },
  {
    id: 'geneexp',
    label: 'Gene Expression',
    question: 'What distinguishes true biological signal from technical batch noise in GEO cohorts?',
    x: 50,
    y: 46,
  },
  {
    id: 'cancer',
    label: 'Cancer Biology',
    question: 'How do tumor microenvironment signatures reshape gastric cancer progression?',
    x: 72,
    y: 68,
  },
  {
    id: 'aiml',
    label: 'AI/ML in Biotechnology',
    question: 'Where can foundation models reliably accelerate biological hypothesis generation?',
    x: 34,
    y: 78,
  },
  {
    id: 'drug',
    label: 'Computational Drug Discovery',
    question: 'How can network pharmacology prioritize candidate targets before wet-lab screens?',
    x: 56,
    y: 82,
  },
  {
    id: 'datasci',
    label: 'Biological Data Science',
    question: 'How do we build reproducible, open-science pipelines accessible to every student?',
    x: 14,
    y: 76,
  },
];

export const CERTIFICATIONS = [
  {
    title: 'AI and Machine Learning Certification',
    issuer: 'NPTEL',
    meta: 'Computational & AI Foundations',
    details: 'Coursework focused on core artificial intelligence and machine learning principles.',
  },
  {
    title: 'Cell Biology: Cellular Organization, Division and Processes',
    issuer: 'NPTEL (IISc Bangalore / SWAYAM)',
    meta: 'Life Sciences Core',
    details: 'Cellular architecture, membrane transport, cell signalling, and cell cycle regulation.',
  },
  {
    title: 'Bioinformatics Data Analysis: Master Python, Linux & R',
    issuer: 'Udemy',
    meta: 'Credential ID: UC-8932807d-4d57-412c-9984-3f7287fa100f',
    link: 'https://ude.my/UC-8932807d-4d57-412c-9984-3f7287fa100f',
    details: 'Practical computational workflow scripting in Python, R, and Linux for biological datasets.',
  },
  {
    title: 'Deloitte Data Analytics Job Simulation',
    issuer: 'Deloitte (Forage)',
    meta: 'December 2026 | ID: 6b0e71a775411bc2f70f4183',
    details: 'Completed practical tasks in Data Analysis and Forensic Technology.',
  },
];

export const ACHIEVEMENTS = [
  'Silver Medalist — State-Level Volleyball Championship & Inter-College Volleyball Tournaments',
  "1st Prize Winner — BIOTECHON'25 Inter-College Quiz Competition (Dayananda Sagar University)",
  'Active Student Volunteer — College Disciplinary Committee',
];

export const FOUNDATION_PILLARS = [
  {
    num: '01',
    title: 'Independent Bioinformatics Project Development',
    desc: 'Initiated and documented an end-to-end transcriptomic analysis of NCBI GEO GSE17154 without formal industry supervision.',
  },
  {
    num: '02',
    title: 'BioBuddy Platform Engineering',
    desc: 'Designed, built, and deployed an AI-assisted study and laboratory companion for biotechnology peers using Node.js, Supabase, and Gemini API.',
  },
  {
    num: '03',
    title: 'Academic Biotechnology Education',
    desc: 'Pursuing M.Sc. Biotechnology at Dayananda Sagar University following a B.Sc. in Life Sciences (Chemistry, Botany, Zoology).',
  },
  {
    num: '04',
    title: 'Technical Skill Development',
    desc: 'Bridging wet-lab literacy with Python, R, Linux, SQL, and statistical workflows through self-directed practice.',
  },
  {
    num: '05',
    title: 'Research & Computational Learning',
    desc: 'Continuously studying differential expression, network biology, clinical research fundamentals, and responsible AI applications.',
  },
];

export const MARQUEE_ITEMS = [
  'PYTHON',
  'R PROGRAMMING',
  'BIOCONDUCTOR',
  'NCBI GEO',
  'LIMMA',
  'STRING PPI',
  'MATPLOTLIB',
  'TABLEAU',
  'POWER BI',
  'FASTAPI',
  'FLASK',
  'SQL',
  'GEMINI API',
  'NODE.JS',
  'SUPABASE',
  'MOLECULAR BIOLOGY',
  'TLC & ASSAYS',
  'PCR & GEL ELECTROPHORESIS',
  'ASEPTIC SOPS',
];
