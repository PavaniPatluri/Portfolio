import { UserProfile, Project, SkillItem, ExperienceItem, EducationItem, CertificationItem } from '../types';

export const initialProfile: UserProfile = {
  name: 'Pavani Patluri',
  title: 'Full-Stack Software Engineer & AI Systems Developer',
  shortBio: 'Engineering high-performance web applications, multimodal AI assistants, real-time observability tooling, and distributed systems with clean architecture.',
  fullBio: [
    'I am a passionate Software Engineer driven by the challenge of designing scalable systems that seamlessly bridge technical rigor and intuitive user experiences.',
    'My core expertise spans modern frontend frameworks (React, Next.js, TypeScript), backend API services (Node.js, Express, FastAPI, Python), distributed storage (Valkey, Redis, PostgreSQL), and multimodal AI integration. I thrive on translating complex problems into maintainable, production-ready software.',
    'When architecting applications, I prioritize sub-second latency, accessible UI design (WCAG AA), clean separation of concerns, and reliable automated workflows.'
  ],
  email: 'pavanipatluri45@gmail.com',
  location: 'Hyderabad, India (Open to Remote & Global Relocation)',
  photoUrl: '/assets/aistudio/Gemini_Generated_Image_k1d76pk1d76pk1d7_1d85d77c.png',
  availability: 'Available for Software Engineering roles & collaborations',
  githubUrl: 'https://github.com/PavaniPatluri',
  linkedinUrl: 'https://linkedin.com/in/pavani-patluri',
  yearsExperience: '3+',
  projectsCompleted: '14+ Open Source Repositories',
  codeUptime: '99.9%',
  usersImpacted: '10k+'
};

export const initialProjects: Project[] = [
  {
    id: 'asha-sahayak',
    title: 'ASHA Sahayak — Multilingual AI Voice Field Register',
    category: 'Full-Stack',
    summary: 'Mobile-first, multilingual AI voice field assistant built for Accredited Social Health Activist (ASHA) workers in India to record pregnancy (ANC), newborn (HBNC), and immunisation visits entirely through natural spoken voice—without typing.',
    image: '/src/assets/images/project_asha_sahayak_1796971624828.jpg',
    tags: ['Healthcare AI', 'Voice Recognition', 'React 19', 'TypeScript', 'Firebase', 'WebSockets'],
    metrics: 'Eliminated 100% of manual field form typing for health workers',
    problem: 'ASHA workers in rural areas spend hours manually filling tedious paper and digital registers in complex interfaces after visiting mothers and infants, causing data delays and errors.',
    solution: 'Constructed a conversational voice register powered by Gemini AI and WebSockets that transcribes vernacular voice in real-time, extracts structured clinical vitals, and updates national health logs automatically.',
    architectureHighlights: [
      'Bidirectional WebSocket streaming for instant real-time transcription and voice danger-sign triage',
      'Clinical danger-sign detection test suite catching high-risk maternal vitals',
      'Offline-first synchronization with Firebase backend for areas with spotty cellular coverage'
    ],
    techStack: ['React 19', 'TypeScript', 'Google GenAI', 'WebSockets', 'Express', 'Firebase', 'Tailwind CSS'],
    demoUrl: 'https://asha-sahayak-eta.vercel.app',
    githubUrl: 'https://github.com/PavaniPatluri/ASHA-Sahayak',
    featured: true
  },
  {
    id: 'receive-x',
    title: 'ReceiveX (DockProof AI) — Smart Receiving Verification Platform',
    category: 'Full-Stack',
    summary: 'High-throughput warehouse receiving dock verification platform replacing slow, error-prone manual inbound shipments inspection with verifiable barcode computer vision and multimodal inspection logs.',
    image: '/src/assets/images/project_receive_x.svg',
    tags: ['Computer Vision', 'Barcode Engine', 'Express Full-Stack', 'Supabase', 'Zod'],
    metrics: '45% reduction in receiving dock verification cycle times',
    problem: 'Warehouse receiving docks face a high volume of inbound shipments requiring meticulous inspection. Manual inspection is slow, prone to human error, and lacks verifiable photographic evidence.',
    solution: 'Developed an automated dock platform combining ZXing browser barcode scanning, CSV order ingestion via PapaParse, and multimodal vision verification to instantly cross-check freight against manifests.',
    architectureHighlights: [
      'In-browser camera barcode scanning with ZXing engine and instant manifest matching',
      'Multimodal AI image inspection flagging packaging damages and discrepancy evidence',
      'Supabase database integration with strict Zod runtime schema validations'
    ],
    techStack: ['React 19', 'TypeScript', 'Express', 'Supabase', 'ZXing Library', 'Google GenAI', 'PapaParse'],
    demoUrl: 'https://receive-x.vercel.app',
    githubUrl: 'https://github.com/PavaniPatluri/ReceiveX',
    featured: true
  },
  {
    id: 'valkey-admin',
    title: 'Valkey Admin 2.0 NextGen — Infrastructure & Observability',
    category: 'Cloud & Systems',
    summary: 'Next-generation infrastructure management and observability platform designed for developers and SRE teams to monitor Valkey / Redis cluster health, memory allocation, active nodes, and traffic in real-time.',
    image: '/src/assets/images/project_cloud_telemetry_1796922263618.jpg',
    tags: ['Valkey / Redis', 'SRE Observability', 'React Hyderabad', 'TypeScript', 'Cluster Topology'],
    metrics: 'Sub-50ms live cluster telemetry monitoring',
    problem: 'SRE and database engineers lacked an intuitive, lightweight administrative console to monitor Valkey in-memory distributed cache topology and memory fragmentation without switching CLI contexts.',
    solution: 'Built an observability console providing real-time memory metrics, cluster topology graphs, active node ping times, and keyspace distribution analytics for Build Beyond Limits 2.0.',
    architectureHighlights: [
      'Real-time memory allocation graphs and keyspace expiration tracking',
      'Dynamic multi-node cluster topology visualizer with instant health classification',
      'Zero-latency dark-mode dashboard tailored for production engineering operations'
    ],
    techStack: ['TypeScript', 'React', 'Valkey', 'Redis Protocol', 'Tailwind CSS', 'Vite'],
    demoUrl: 'https://github.com/PavaniPatluri/Valkey-Admin-2.0',
    githubUrl: 'https://github.com/PavaniPatluri/Valkey-Admin-2.0',
    featured: true
  },
  {
    id: 'saferoute-ar',
    title: 'SafeRoute AR — Augmented Reality Pedestrian Safety Navigation',
    category: 'Frontend Architecture',
    summary: 'Progressive Web App combining on-device computer vision and augmented reality mapping to detect pedestrian hazards, obstacle distances, and provide safe route navigation.',
    image: '/src/assets/images/project_saferoute_ar_1796971628142.jpg',
    tags: ['TensorFlow.js', 'Augmented Reality', 'Leaflet Maps', 'PWA Offline', 'Object Detection'],
    metrics: 'On-device 30+ FPS real-time hazard detection',
    problem: 'Pedestrians in unfamiliar or poorly lit urban environments face unseen obstacles, sudden road hazards, and construction detours without contextual safety warnings.',
    solution: 'Architected a mobile PWA using TensorFlow.js (COCO-SSD model) for edge computer vision obstacle recognition overlaid on interactive Leaflet maps with audio hazard alerts.',
    architectureHighlights: [
      'Edge TensorFlow.js inference running directly in browser with zero server roundtrips',
      'Interactive Leaflet geospatial mapping with high-contrast safety routes and turn-by-turn guidance',
      'PWA offline service worker caching for continuous guidance even when disconnected'
    ],
    techStack: ['React 19', 'TypeScript', 'TensorFlow.js', 'COCO-SSD', 'Leaflet', 'Framer Motion', 'Vite PWA'],
    demoUrl: 'https://safe-route-ar.vercel.app',
    githubUrl: 'https://github.com/PavaniPatluri/SafeRoute-AR',
    featured: true
  },
  {
    id: 'omniflow-ai',
    title: 'OmniFlow AI — Multi-Channel SMB Auto-Reply & Automation',
    category: 'Tools & Automation',
    summary: 'Production-grade SaaS platform enabling SMBs to automate customer support, lead qualification, appointment scheduling, and marketing campaigns across WhatsApp, Instagram, Messenger, email, SMS, and Twilio voice calls.',
    image: '/src/assets/images/project_omniflow_ai_1796971624696.jpg',
    tags: ['Multi-Channel SaaS', 'Twilio Voice', 'WhatsApp API', 'Automated CRM', 'Node.js'],
    metrics: 'Automated 85% of inbound SMB support queries',
    problem: 'Small and medium businesses lose valuable leads because they cannot monitor multiple communication channels (WhatsApp, Instagram, SMS, calls) simultaneously 24/7.',
    solution: 'Created an omnichannel automation pipeline with intelligent intent classification, automated calendar booking, and seamless fallback to human agents.',
    architectureHighlights: [
      'Unified webhook ingress routing incoming inquiries across 6 messaging protocols',
      'Twilio conversational voice synthesis for automated phone reservations',
      'Interactive analytics dashboard displaying lead conversion funnel and response latency'
    ],
    techStack: ['JavaScript', 'React', 'Node.js', 'Express', 'Twilio', 'Meta Graph API', 'Tailwind CSS'],
    demoUrl: 'https://omniflow-ai-frontend.vercel.app',
    githubUrl: 'https://github.com/PavaniPatluri/omniflow.ai',
    featured: true
  },
  {
    id: 'stadiumops-ai',
    title: 'StadiumOps AI — Smart Stadium & Tournament Operations Platform',
    category: 'Cloud & Systems',
    summary: 'Enterprise-grade command center for stadium and tournament management featuring real-time crowd telemetry, incident dispatching, zone density heatmaps, and AI operational recommendations.',
    image: '/src/assets/images/project_stadiumops_ai_1796971625126.jpg',
    tags: ['Operations Command', 'Gemini AI', 'Crowd Heatmaps', 'Incident Triage', 'TypeScript'],
    metrics: 'Live simulated operations across 8 stadium zones',
    problem: 'Stadium and tournament organizers struggle to coordinate security, gate flow, concession inventory, and medical dispatch across sprawling venues during live sporting events.',
    solution: 'Engineered an AI-powered operations cockpit that simulates venue telemetry in real time, predicts gate congestion spikes, and automates emergency crew dispatching.',
    architectureHighlights: [
      'Dynamic venue zone heatmaps calculating crowd pressure thresholds in real-time',
      'Gemini AI incident assistant drafting rapid-response protocols for venue managers',
      'Dark-mode operations command layout with sub-second state transitions'
    ],
    techStack: ['TypeScript', 'React', 'Google Gemini AI', 'Tailwind CSS', 'Vite', 'Lucide Icons'],
    demoUrl: 'https://github.com/PavaniPatluri/StadiumOps-AI',
    githubUrl: 'https://github.com/PavaniPatluri/StadiumOps-AI',
    featured: true
  }
];

export const initialSkills: SkillItem[] = [
  // Frontend
  { name: 'TypeScript & JavaScript (ESNext)', level: 95, experience: '3+ Years', category: 'frontend' },
  { name: 'React (React 19 & Hooks)', level: 94, experience: '3+ Years', category: 'frontend' },
  { name: 'Next.js (App Router & SSR)', level: 90, experience: '2+ Years', category: 'frontend' },
  { name: 'Tailwind CSS v4 & Responsive Design', level: 95, experience: '3+ Years', category: 'frontend' },
  { name: 'State Management (Zustand, Redux)', level: 88, experience: '3+ Years', category: 'frontend' },
  { name: 'Computer Vision & AR (TensorFlow.js, Leaflet)', level: 86, experience: '2+ Years', category: 'frontend' },

  // Backend
  { name: 'Node.js & Express Framework', level: 92, experience: '3+ Years', category: 'backend' },
  { name: 'Python (FastAPI, Flask, Scripting)', level: 90, experience: '3+ Years', category: 'backend' },
  { name: 'RESTful APIs & WebSocket Streaming', level: 92, experience: '3+ Years', category: 'backend' },
  { name: 'PostgreSQL & Supabase Architecture', level: 88, experience: '3+ Years', category: 'backend' },
  { name: 'Valkey & Redis Caching', level: 86, experience: '2+ Years', category: 'backend' },
  { name: 'NetworkX & Graph Algorithms', level: 82, experience: '2+ Years', category: 'backend' },

  // Cloud & DevOps
  { name: 'Google Cloud Platform (GCP) & Vertex/GenAI', level: 88, experience: '2+ Years', category: 'cloud' },
  { name: 'Firebase & Realtime Database', level: 90, experience: '3+ Years', category: 'cloud' },
  { name: 'Docker & Containerization', level: 85, experience: '2+ Years', category: 'cloud' },
  { name: 'Vercel Deployment & CI/CD Pipelines', level: 94, experience: '3+ Years', category: 'cloud' },
  { name: 'Git & GitHub Collaboration', level: 95, experience: '3+ Years', category: 'cloud' },

  // Engineering Practices
  { name: 'System Design & Architectural Patterns', level: 88, experience: '3+ Years', category: 'practices' },
  { name: 'Multimodal AI & Prompt Engineering', level: 92, experience: '2+ Years', category: 'practices' },
  { name: 'Automated Testing (Vitest, Test Runners)', level: 86, experience: '2+ Years', category: 'practices' },
  { name: 'Web Accessibility (WCAG 2.1 AA)', level: 90, experience: '3+ Years', category: 'practices' }
];

export const initialExperience: ExperienceItem[] = [
  {
    id: 'exp-1',
    role: 'Software Engineer & Open Source Developer',
    company: 'Independent Projects & Open Source',
    period: '2023 — Present',
    location: 'Hyderabad, India',
    description: 'Lead developer for 14+ public software projects spanning AI-driven web applications, healthcare AI, warehouse verification, and infrastructure observability.',
    achievements: [
      'Built OmniFlow AI, a multi-channel SMB automation platform managing WhatsApp, Instagram, Facebook, LinkedIn, email, SMS, and voice calls.',
      'Built ASHA Sahayak, an AI voice field register helping healthcare workers record visits hands-free in regional languages.',
      'Developed Valkey Admin 2.0 for Build Beyond Limits 2.0 powered by Valkey & hosted by React Hyderabad, delivering live cluster observability.',
      'Engineered SkillPilot, an AI career guidance & Python roadmap mentor powered by Google Gemini API and Vertex AI.'
    ],
    skills: ['Python', 'TypeScript', 'React', 'Flask', 'FastAPI', 'Google Gemini API', 'WebSockets']
  },
  {
    id: 'exp-2',
    role: 'Technical Supporter — Internship',
    company: 'Cygni Energy Private Limited',
    period: 'Internship',
    location: 'Hyderabad, India',
    description: 'Resolved technical issues and improved system reliability across support workflows.',
    achievements: [
      'Assisted in resolving technical issues and improving system reliability in support workflows.',
      'Collaborated with cross-functional teams to streamline issue resolution processes.'
    ],
    skills: ['System Reliability', 'Troubleshooting', 'Support Workflows', 'Team Collaboration']
  },
  {
    id: 'exp-3',
    role: 'AICTE Intern (Star Performer)',
    company: 'Oasis Infobyte',
    period: 'Internship',
    location: 'Remote',
    description: 'Completed AICTE Oasis Infobyte Internship; awarded Certificate of Appreciation — Star Performer.',
    achievements: [
      'Awarded Certificate of Appreciation – Star Performer for outstanding performance.',
      'Enhanced technical and problem-solving skills through practical, industry-aligned tasks.'
    ],
    skills: ['Python', 'Web Development', 'Problem Solving']
  },
  {
    id: 'exp-4',
    role: 'Python Developer Intern',
    company: 'Infotact Solutions',
    period: 'Internship',
    location: 'Remote',
    description: 'Completed Python Development Internship with Certificate of Training & Certificate of Internship.',
    achievements: [
      'Gained hands-on experience in core Python programming, scripting, and application logic.',
      'Followed structured coding practices and gained exposure to software development workflows.'
    ],
    skills: ['Python', 'Scripting', 'Application Logic', 'GitHub']
  },
  {
    id: 'exp-5',
    role: 'SEEKH Event Organizer',
    company: 'College Workshop',
    period: 'Activity',
    location: 'Hyderabad, India',
    description: 'Led end-to-end execution of college workshops, managing planning, promotion, and scheduling.',
    achievements: [
      'Managed end-to-end planning, promotion, and scheduling for a seamless student experience.',
      'Coordinated with multiple teams to ensure smooth event flow and high student engagement.'
    ],
    skills: ['Leadership', 'Event Management', 'Team Coordination']
  }
];

export const initialEducation: EducationItem[] = [
  {
    id: 'edu-1',
    degree: 'B.E in Information Technology',
    institution: 'Gokaraju Lailavathi Womens Engineering College, Bachupally',
    period: '2023 — 2026',
    location: 'Hyderabad, India',
    grade: 'CGPA: 7.74',
    highlights: [
      'Focused on AI-driven web applications, secure system design, and software engineering workflows.',
      'Winner – Cube Buildathon 2026; Finalist – CodeQuesters 2026 (Top 108/2,100+) & SummerShip 2026 (900+ applicants).',
      'SEEKH Event Organizer leading college technical workshops.'
    ]
  },
  {
    id: 'edu-2',
    degree: 'Diploma in Electronics and Communication Engineering',
    institution: 'Ellenki College of Engineering and Technology, Patancheru',
    period: '2020 — 2023',
    location: 'Patancheru, India',
    grade: 'CGPA: 6.92',
    highlights: [
      'Built strong foundations in electronics, embedded logic, and core engineering principles.'
    ]
  },
  {
    id: 'edu-3',
    degree: 'Secondary Education',
    institution: 'Telangana Model School, Velimela',
    period: '2020',
    location: 'Velimela, India',
    grade: 'CGPA: 10.0',
    highlights: [
      'Graduated with a perfect 10.0 CGPA.'
    ]
  }
];

export const initialCertifications: CertificationItem[] = [
  {
    id: 'cert-1',
    title: 'Winner — Cube Buildathon 2026',
    issuer: 'Cube Buildathon',
    year: '2026',
    credentialId: 'CUBE-WIN-2026'
  },
  {
    id: 'cert-2',
    title: 'Finalist — CodeQuesters 2026 National GenAI Hackathon (Top 108 / 2,100+)',
    issuer: 'CodeQuesters',
    year: '2026',
    credentialId: 'CQ-TOP108-2026'
  },
  {
    id: 'cert-3',
    title: 'Finalist — SummerShip 2026 AI Innovation Challenge (900+ applicants)',
    issuer: 'SummerShip',
    year: '2026',
    credentialId: 'SS-FIN-2026'
  },
  {
    id: 'cert-4',
    title: 'Software Engineering Job Simulations (J.P. Morgan, Walmart USA, Deloitte Australia)',
    issuer: 'Forage!',
    year: '2025',
    credentialId: 'FORAGE-SWE'
  },
  {
    id: 'cert-5',
    title: 'Anthropic Claude 101 & AI Fluency: Framework & Foundations',
    issuer: 'Anthropic',
    year: '2025',
    credentialId: 'ANTHROPIC-AI'
  },
  {
    id: 'cert-6',
    title: 'GenAI Data Analytics (Tata Forage!) & Amazon Data Analyst Roadmap',
    issuer: 'Tata & Coding Ninjas',
    year: '2025',
    credentialId: 'DATA-ANALYTICS'
  },
  {
    id: 'cert-7',
    title: 'Google Agentathon Hackathon & Fundamentals of Agile and Scrum',
    issuer: 'Google / Agile',
    year: '2025',
    credentialId: 'GOOGLE-AGENTATHON'
  },
  {
    id: 'cert-8',
    title: 'Quality Circle Forum of India & National Conventions of Quality Concepts',
    issuer: 'QCFI',
    year: '2024',
    credentialId: 'QCFI-NCQC'
  }
];

// Storage keys
const PROFILE_KEY = 'pavani_profile_v3_photo';
const PROJECTS_KEY = 'pavani_projects_v4';
const MESSAGES_KEY = 'pavani_messages_v3_photo';

export function loadSavedProfile(): UserProfile {
  try {
    const raw = localStorage.getItem(PROFILE_KEY);
    if (raw) {
      return { ...initialProfile, ...JSON.parse(raw) };
    }
  } catch {
    // Ignore storage errors
  }
  return initialProfile;
}

export function saveProfile(profile: UserProfile): void {
  try {
    localStorage.setItem(PROFILE_KEY, JSON.stringify(profile));
  } catch {
    // Ignore storage errors
  }
}

export function resetProfile(): UserProfile {
  try {
    localStorage.removeItem(PROFILE_KEY);
    localStorage.removeItem(PROJECTS_KEY);
  } catch {
    // Ignore
  }
  return initialProfile;
}

export function loadSavedProjects(): Project[] {
  try {
    const raw = localStorage.getItem(PROJECTS_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed;
      }
    }
  } catch {
    // Ignore
  }
  return initialProjects;
}

export function saveProjects(projects: Project[]): void {
  try {
    localStorage.setItem(PROJECTS_KEY, JSON.stringify(projects));
  } catch {
    // Ignore
  }
}

export function loadSavedMessages(): Array<{ id: string; name: string; email: string; subject: string; message: string; createdAt: string }> {
  try {
    const raw = localStorage.getItem(MESSAGES_KEY);
    if (raw) {
      return JSON.parse(raw);
    }
  } catch {
    // Ignore
  }
  return [];
}

export function saveMessage(msg: { id: string; name: string; email: string; subject: string; message: string; createdAt: string }): void {
  try {
    const list = loadSavedMessages();
    list.unshift(msg);
    localStorage.setItem(MESSAGES_KEY, JSON.stringify(list));
  } catch {
    // Ignore
  }
}
