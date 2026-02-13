import { Feature, Metric, Project, Testimonial, BlogPost } from './types';

export const METRICS: Metric[] = [
  { value: '200', label: 'Efficiency Boost', suffix: '%' },
  { value: '120', label: 'Startups Scaled', suffix: '+' },
  { value: '50', label: 'M ARR Generated', suffix: 'M' },
  { value: '0.8', label: 'Response Time', suffix: 's' },
];

export const FEATURES: Feature[] = [
  {
    id: 'f1',
    title: 'Autonomous Agents',
    description: 'Self-learning bots for sales, support, and ops that adapt to your workflow.',
    icon: 'bot'
  },
  {
    id: 'f2',
    title: 'Strategic Consulting',
    description: 'Deep-dive AI architecture planning for Series A+ startups.',
    icon: 'brain'
  },
  {
    id: 'f3',
    title: 'Custom Integration',
    description: 'Seamless API blending with your existing stack (Salesforce, HubSpot, Linear).',
    icon: 'layers'
  }
];

export const PROJECTS: Project[] = [
  // --- SaaS Projects ---
  {
    id: 's1',
    title: 'Nexus CRM AI',
    category: 'SaaS',
    stats: '40% Churn Reduction',
    description: 'A next-generation CRM for enterprise sales teams that predicts customer churn using behavioral analysis and automates retention workflows.',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800',
    techStack: ['Next.js 14', 'PostgreSQL', 'Redis', 'OpenAI API', 'Tailwind CSS']
  },
  {
    id: 's2',
    title: 'Vanguard Health',
    category: 'SaaS',
    stats: 'HIPAA Compliant',
    description: 'Telemedicine platform featuring real-time video, AI-transcribed notes, and automated insurance coding for clinics.',
    image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&q=80&w=800',
    techStack: ['React Native', 'Node.js', 'WebRTC', 'TensorFlow.js', 'AWS Lambda']
  },
  {
    id: 's3',
    title: 'CryptoSentinel',
    category: 'SaaS',
    stats: 'Sub-ms Latency',
    description: 'Institutional-grade crypto trading dashboard with sentiment analysis and automated execution across 50+ exchanges.',
    image: 'https://images.unsplash.com/photo-1642104704074-907c0698cbd9?auto=format&fit=crop&q=80&w=800',
    techStack: ['Rust', 'WebAssembly', 'Next.js', 'TimescaleDB', 'Solana Web3.js']
  },
  {
    id: 's4',
    title: 'EduFlow LMS',
    category: 'SaaS',
    stats: '1M+ Students',
    description: 'Adaptive learning management system that generates personalized quizzes and study guides based on student performance.',
    image: 'https://images.unsplash.com/photo-1501504905252-473c47e087f8?auto=format&fit=crop&q=80&w=800',
    techStack: ['Vue 3', 'Nuxt.js', 'Supabase', 'Python FastAPI', 'Pinecone']
  },
  {
    id: 's5',
    title: 'Logistix Pro',
    category: 'SaaS',
    stats: '15% Fuel Savings',
    description: 'Fleet management SaaS offering dynamic route optimization, predictive maintenance alerts, and driver safety scoring.',
    image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&q=80&w=800',
    techStack: ['Mapbox GL', 'Go', 'gRPC', 'Docker', 'Kubernetes']
  },
  {
    id: 's6',
    title: 'EstateVision',
    category: 'SaaS',
    stats: '3D Tours',
    description: 'Real estate platform allowing instant 3D rendering of floor plans and AI-driven property valuation.',
    image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&q=80&w=800',
    techStack: ['Three.js', 'React', 'Blender Python API', 'Firebase', 'Stripe']
  },

  // --- Automation Projects ---
  {
    id: 'a1',
    title: 'FinTech Underwriter',
    category: 'Automation',
    stats: '10x Faster Processing',
    description: 'Automated loan approval pipeline.',
    image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&q=80&w=800',
    problem: 'Manual review of PDF bank statements took 45 mins per application.',
    agent: 'DocuParse Agent: Uses OCR + LLM to extract financial data, verify risk score, and approve loans in 30 seconds.',
    techStack: ['Python', 'Tesseract OCR', 'LangChain', 'Postgres', 'FastAPI']
  },
  {
    id: 'a2',
    title: 'Supply Chain Watchdog',
    category: 'Automation',
    stats: '$2M Saved/Yr',
    description: 'Predictive inventory management.',
    image: 'https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&q=80&w=800',
    problem: 'Overstocking and stockouts due to delayed shipping updates.',
    agent: 'LogistiBot: Scrapes global shipping data, predicts delays using weather/port data, and auto-adjusts orders.',
    techStack: ['Selenium', 'Pandas', 'Scikit-learn', 'RabbitMQ', 'Azure Functions']
  },
  {
    id: 'a3',
    title: 'Customer Ops Swarm',
    category: 'Automation',
    stats: '70% Ticket Deflection',
    description: 'Tier 1 Support Automation.',
    image: 'https://images.unsplash.com/photo-1534536281715-e28d76689b4d?auto=format&fit=crop&q=80&w=800',
    problem: 'High volume of repetitive support tickets (password reset, status check).',
    agent: 'SupportSwarm: Multi-agent system where Agent A classifies, Agent B retrieves data, and Agent C responds.',
    techStack: ['OpenAI Assistants API', 'Zendesk API', 'Node.js', 'Redis', 'Vercel AI SDK']
  },
  {
    id: 'a4',
    title: 'Legal Eagle Audit',
    category: 'Automation',
    stats: '100% Compliance',
    description: 'Contract Review Automation.',
    image: 'https://images.unsplash.com/photo-1589829085413-56de8ae18c73?auto=format&fit=crop&q=80&w=800',
    problem: 'Lawyers spending 20hrs/week manually reviewing NDAs and MSAs.',
    agent: 'LexAgent: Semantic search over contract database to flag high-risk clauses and suggest edits.',
    techStack: ['LlamaIndex', 'Weaviate', 'Python', 'React', 'Docker']
  },
  {
    id: 'a5',
    title: 'HR Talent Scout',
    category: 'Automation',
    stats: '500+ Hires',
    description: 'Recruitment outreach and screening.',
    image: 'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&q=80&w=800',
    problem: 'Recruiters drowning in resumes and manual LinkedIn outreach.',
    agent: 'TalentHunter: Scans LinkedIn, matches skills to job reqs, sends personalized outreach, and schedules calls.',
    techStack: ['Puppeteer', 'GPT-4', 'Gmail API', 'Calendly API', 'MongoDB']
  },
  {
    id: 'a6',
    title: 'Marketing Content Factory',
    category: 'Automation',
    stats: '300% Engagement',
    description: 'Social Media Content Generation.',
    image: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?auto=format&fit=crop&q=80&w=800',
    problem: 'Inconsistent posting schedule and generic content.',
    agent: 'BrandVoice Agent: Analyzes trending topics, generates on-brand visuals (Midjourney) and copy, and auto-posts.',
    techStack: ['Stable Diffusion API', 'Twitter API', 'LinkedIn API', 'Python', 'Cron']
  }
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 'b1',
    title: 'The Death of the Traditional SaaS Interface',
    excerpt: 'Why chat-based interfaces and generative UI are replacing dashboards in 2026.',
    content: `<p>The era of static dashboards is ending. In 2026, users don't want to filter columns; they want to ask questions.</p><br/><h3>Generative UI</h3><p>We are seeing a shift where the interface generates itself based on the user's intent. NovaraTech is pioneering this with our latest "Fluid Component" library...</p>`,
    author: 'Alex V.',
    date: 'Oct 12, 2025',
    readTime: '5 min',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800',
    tags: ['UI/UX', 'AI', 'Future']
  },
  {
    id: 'b2',
    title: 'Agent Swarms: Orchestrating Multi-Agent Systems',
    excerpt: 'How we built a 15-agent swarm to manage a logistics empire autonomously.',
    content: `<p>Single agents are cool. Swarms are revolutionary. By assigning specific roles—Planner, Executor, Critic—we can solve complex tasks that hallucinate single LLMs.</p><br/><h3>The Architecture</h3><p>Using a hierarchical state machine...</p>`,
    author: 'David K.',
    date: 'Oct 05, 2025',
    readTime: '8 min',
    image: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&q=80&w=800',
    tags: ['Agents', 'Engineering', 'Backend']
  },
  {
    id: 'b3',
    title: 'Scaling Vector Databases for Enterprise RAG',
    excerpt: 'Lessons learned managing 1 Billion vectors for a Fortune 500 client.',
    content: `<p>RAG is easy at 1M vectors. At 1B, latency becomes a killer. We discuss indexing strategies, HNSW vs. IVF, and optimized quantization.</p>`,
    author: 'Sarah L.',
    date: 'Sep 28, 2025',
    readTime: '12 min',
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=800',
    tags: ['Database', 'RAG', 'Performance']
  },
  {
    id: 'b4',
    title: 'Why Rust is the Future of AI Infra',
    excerpt: 'Moving our core data pipelines from Python to Rust reduced costs by 60%.',
    content: `<p>Python is the language of research. Rust is the language of production. Here is our migration story...</p>`,
    author: 'Alex V.',
    date: 'Sep 15, 2025',
    readTime: '6 min',
    image: 'https://images.unsplash.com/photo-1587620962725-abab7fe55159?auto=format&fit=crop&q=80&w=800',
    tags: ['Rust', 'DevOps', 'Cost']
  },
  {
    id: 'b5',
    title: 'The Ethics of Autonomous Sales Agents',
    excerpt: 'Navigating the "Uncanny Valley" in automated B2B outreach.',
    content: `<p>When does personalization become creepy? We explore the ethical boundaries of AI in sales.</p>`,
    author: 'Sarah L.',
    date: 'Sep 10, 2025',
    readTime: '4 min',
    image: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&q=80&w=800',
    tags: ['Ethics', 'Sales', 'Strategy']
  },
  {
    id: 'b6',
    title: 'Next.js 15: The Good, The Bad, The Server Actions',
    excerpt: 'A deep dive into our frontend stack and how RSC changed our workflow.',
    content: `<p>Server Actions have simplified our codebase, but caching remains a mystery. Here is our guide.</p>`,
    author: 'Alex V.',
    date: 'Aug 22, 2025',
    readTime: '7 min',
    image: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&q=80&w=800',
    tags: ['Frontend', 'Next.js', 'React']
  },
  {
    id: 'b7',
    title: 'Fine-Tuning Llama 4 for Legal Tech',
    excerpt: 'Beating GPT-4 on specialized legal contracts with a 7B parameter model.',
    content: `<p>Domain adaptation is key. We show how LoRA adapters helped us achieve 98% accuracy on NDA review.</p>`,
    author: 'David K.',
    date: 'Aug 15, 2025',
    readTime: '10 min',
    image: 'https://images.unsplash.com/photo-1589829085413-56de8ae18c73?auto=format&fit=crop&q=80&w=800',
    tags: ['LLMs', 'Fine-Tuning', 'Legal']
  },
  {
    id: 'b8',
    title: 'From Monolith to Micro-Agents',
    excerpt: 'Decomposing a legacy ERP system into autonomous functional agents.',
    content: `<p>The STRANGLER pattern applied to AI. Replacing one module at a time with an intelligent agent.</p>`,
    author: 'Alex V.',
    date: 'Aug 01, 2025',
    readTime: '9 min',
    image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=800',
    tags: ['Architecture', 'Legacy', 'Migration']
  },
  {
    id: 'b9',
    title: 'Security in the Age of Prompt Injection',
    excerpt: 'How NovaraTech protects enterprise agents from jailbreaking attacks.',
    content: `<p>Input sanitization isn't enough. We use a secondary "Constitutional AI" layer to filter outputs.</p>`,
    author: 'David K.',
    date: 'July 20, 2025',
    readTime: '6 min',
    image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&q=80&w=800',
    tags: ['Security', 'Cybersecurity', 'AI']
  },
  {
    id: 'b10',
    title: 'The Future of Work: Human-AI Hybrid Teams',
    excerpt: 'Case study: How a marketing agency doubled output without hiring.',
    content: `<p>It's not about replacement; it's about augmentation. The "Centaur" model of work.</p>`,
    author: 'Sarah L.',
    date: 'July 10, 2025',
    readTime: '5 min',
    image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=800',
    tags: ['Culture', 'Future of Work', 'Case Study']
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    quote: "NovaraTech didn't just automate our support; they reinvented our customer experience.",
    author: "Sarah Jenkings",
    role: "CTO",
    company: "Nebula Stream"
  },
  {
    id: 't2',
    quote: "The ROI was visible in week 2. The engineering culture here is elite.",
    author: "Marcus Chen",
    role: "Founder",
    company: "HyperScale"
  }
];