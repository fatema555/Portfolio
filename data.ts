// ╔══════════════════════════════════════════════════════════╗
// ║          PORTFOLIO DATA — EDIT EVERYTHING HERE           ║
// ╚══════════════════════════════════════════════════════════╝

export const PERSON = {
  firstName:  'Fatma',
  lastName:   'Mohammed',
  initials:   'FM',
  handle:     '/fatmamohammed',
  email:      'fatema555ge@gmail.com',
  title:      'Full Stack Software Engineer',
  tagline:    'MERN · AI Tools · Vibe Coding · 3 Yrs Freelancing',
  description:
    'Full Stack MERN engineer with 3 years of freelancing. I build scalable web apps, integrate AI tools into production, and teach developers to ship real products.',
  available:  true,
  github:     'https://github.com/fatmamohammed',
  linkedin:   'https://linkedin.com/in/fatmamohammed',
  twitter:    'https://twitter.com/fatmamohammed',
  resumeUrl:  '/resume.pdf',
}

export const STATS = [
  { value: '3+',   label: 'Years Freelancing' },
  { value: '40+',  label: 'Projects Shipped'  },
  { value: '200+', label: 'Students Taught'   },
]

export const ROLES = [
  'Full Stack Engineer',
  'MERN Specialist',
  'AI Tools Developer',
  'Vibe Coder',
  'Freelance Instructor',
]

export const ABOUT = {
  bio1: `I'm a Full Stack Software Engineer specializing in the MERN stack, with a sharp focus on AI-assisted development. Three years of freelancing have sharpened my ability to go from idea to deployed product — fast, without cutting corners.`,
  bio2: `I embrace vibe coding — using Cursor, Claude, and v0 as force multipliers while staying the architect of every system. I also love teaching, having helped 200+ developers level up through structured courses and mentorship.`,
  stackTags: ['React', 'Next.js', 'Node.js', 'MongoDB', 'TypeScript', 'Tailwind', 'Docker', 'AWS', 'GraphQL'],
}

export const SKILL_GROUPS = [
  {
    category: 'Frontend',
    color:    '#60A5FA',
    skills:   ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Redux', 'Framer Motion'],
  },
  {
    category: 'Backend',
    color:    '#34D399',
    skills:   ['Node.js', 'Express', 'REST APIs', 'GraphQL', 'Socket.io', 'Prisma'],
  },
  {
    category: 'Database',
    color:    '#FBBF24',
    skills:   ['MongoDB', 'PostgreSQL', 'Redis', 'Firebase', 'Supabase'],
  },
  {
    category: 'AI & Vibe Coding',
    color:    '#A78BFA',
    skills:   ['Claude API', 'OpenAI', 'LangChain', 'Cursor IDE', 'v0.dev', 'Vercel AI SDK'],
  },
  {
    category: 'DevOps & Cloud',
    color:    '#FB923C',
    skills:   ['Docker', 'AWS', 'Vercel', 'CI/CD', 'Nginx', 'GitHub Actions'],
  },
  {
    category: 'Tools',
    color:    '#FB7185',
    skills:   ['Git', 'Figma', 'Postman', 'Stripe', 'Jira', 'Notion'],
  },
]

export const AI_TOOLS = ['Cursor IDE', 'Claude 3.5', 'GPT-4o', 'v0.dev', 'LangChain', 'Vercel AI SDK', 'GitHub Copilot']

export type BadgeType = 'AI-Powered' | 'Production' | 'Live Product' | 'Open Source' | 'Portfolio' | 'Client'

export const PROJECTS = [
  {
    id:         '01',
    title:      'NeuralTask AI',
    subtitle:   'AI-Powered PM Tool',
    desc:       'Full-stack SaaS with GPT-4o integration for smart task prioritization, AI sprint planning, and automated standup reports for remote dev teams.',
    stack:      ['Next.js', 'Node.js', 'MongoDB', 'OpenAI API', 'Tailwind', 'Socket.io'],
    highlights: ['AI task generation', 'Real-time collaboration', 'Stripe billing'],
    badge:      'AI-Powered' as BadgeType,
    github:     'https://github.com',
    live:       'https://example.com',
    featured:   true,
  },
  {
    id:         '02',
    title:      'ShopSphere',
    subtitle:   'E-Commerce Platform',
    desc:       'Complete MERN e-commerce with admin dashboard, real-time inventory, Stripe payments, and AI-generated product descriptions.',
    stack:      ['React', 'Express', 'MongoDB', 'Redux', 'Stripe', 'Cloudinary'],
    highlights: ['$50k+ GMV processed', 'Multi-vendor', 'PWA'],
    badge:      'Production' as BadgeType,
    github:     'https://github.com',
    live:       'https://example.com',
    featured:   true,
  },
  {
    id:         '03',
    title:      'DevMentor LMS',
    subtitle:   'Learning Management System',
    desc:       'Feature-rich LMS with video streaming, quizzes, progress tracking, Stripe subscriptions, and Claude-powered Q&A assistant.',
    stack:      ['Next.js', 'Prisma', 'PostgreSQL', 'AWS S3', 'Claude API'],
    highlights: ['200+ students', 'Video CDN', 'AI Q&A'],
    badge:      'Live Product' as BadgeType,
    github:     'https://github.com',
    live:       'https://example.com',
    featured:   true,
  },
  {
    id:         '04',
    title:      'APIForge',
    subtitle:   'API Testing Tool',
    desc:       'Postman-alternative with AI-assisted docs generation and automated test suites from OpenAPI specs.',
    stack:      ['React', 'Node.js', 'LangChain', 'Docker'],
    highlights: ['AI doc generation', 'OpenAPI import'],
    badge:      'Open Source' as BadgeType,
    github:     'https://github.com',
    live:       'https://example.com',
    featured:   false,
  },
  {
    id:         '05',
    title:      'ChatFlow',
    subtitle:   'Real-time Chat App',
    desc:       'WhatsApp-like messaging app with E2E encryption, group chats, media sharing, and AI content moderation.',
    stack:      ['React', 'Socket.io', 'Node.js', 'Redis', 'MongoDB'],
    highlights: ['E2E encryption', 'AI moderation'],
    badge:      'Portfolio' as BadgeType,
    github:     'https://github.com',
    live:       'https://example.com',
    featured:   false,
  },
  {
    id:         '06',
    title:      'HireAI',
    subtitle:   'AI Recruitment Platform',
    desc:       'Resume parsing, AI-powered candidate matching, interview scheduling, and automated screening with scoring models.',
    stack:      ['Next.js', 'Python', 'MongoDB', 'OpenAI'],
    highlights: ['Resume parsing', 'AI scoring'],
    badge:      'Client' as BadgeType,
    github:     'https://github.com',
    live:       'https://example.com',
    featured:   false,
  },
]

export const EXPERIENCES = [
  {
    role:        'Senior Full Stack Engineer',
    company:     'Freelance — Independent Contractor',
    location:    'Remote, Worldwide',
    period:      'Jan 2022 — Present',
    type:        'Freelance',
    color:       '#3B82F6',
    description: 'Building custom web applications for startups and growing businesses across the US, EU, and Middle East. Specializing in MERN architecture, API design, and AI feature integration.',
    achievements: [
      'Delivered 15+ full-stack projects with 5-star client satisfaction',
      'Integrated AI capabilities (ChatGPT, Claude) into 6 production apps',
      'Reduced development cycles by 40% using AI-assisted vibe coding',
      'Built a SaaS product from scratch to $3k MRR in 6 months',
    ],
    stack: ['Next.js', 'Node.js', 'MongoDB', 'TypeScript', 'AWS', 'OpenAI API'],
  },
  {
    role:        'Full Stack Developer',
    company:     'TechBridge Agency',
    location:    'Cairo, Egypt (Hybrid)',
    period:      'Jun 2021 — Dec 2021',
    type:        'Contract',
    color:       '#34D399',
    description: 'Fast-paced agency delivering e-commerce and SaaS apps for regional clients. Led front-end architecture for 3 major product launches.',
    achievements: [
      'Built an inventory system handling 10k+ daily transactions',
      'Led a team of 3 junior developers on an $80k project',
      'Improved app performance by 55% through code splitting & caching',
    ],
    stack: ['React', 'Express', 'MongoDB', 'Redux', 'Docker'],
  },
  {
    role:        'Junior Web Developer',
    company:     'StartupHub Egypt',
    location:    'Cairo, Egypt',
    period:      'Jan 2021 — Jun 2021',
    type:        'Full-time',
    color:       '#FBBF24',
    description: 'First professional role in a startup incubator — building MVPs and prototypes for early-stage companies.',
    achievements: [
      'Shipped 8 MVPs in 6 months for incubated startups',
      'Introduced component library reducing dev time by 25%',
    ],
    stack: ['React', 'Node.js', 'MongoDB', 'Firebase'],
  },
]

export const COURSES = [
  {
    title:    'Complete MERN Stack Development',
    platform: 'Udemy',
    students: '1,200+',
    rating:   '4.9',
    duration: '32 hours',
    desc:     'End-to-end MERN development — from Node.js fundamentals to deploying a full SaaS on AWS. The most practical MERN course online.',
    tags:     ['React', 'Node.js', 'MongoDB', 'Express', 'AWS'],
    color:    '#8B5CF6',
    url:      'https://udemy.com',
  },
  {
    title:    'AI-Powered Web Apps with Claude & ChatGPT',
    platform: 'Udemy',
    students: '800+',
    rating:   '4.8',
    duration: '18 hours',
    desc:     'Build real AI-integrated web applications using OpenAI, Claude API, LangChain, and modern frontend frameworks.',
    tags:     ['OpenAI API', 'Claude', 'LangChain', 'Next.js', 'Vercel AI'],
    color:    '#3B82F6',
    url:      'https://udemy.com',
  },
  {
    title:    'Vibe Coding: Build Faster with AI Tools',
    platform: 'YouTube / Live',
    students: '5k+ views',
    rating:   '',
    duration: 'Free series',
    desc:     'A free crash course on Cursor, GitHub Copilot, and Claude to 10× your development velocity without losing code quality.',
    tags:     ['Cursor', 'Copilot', 'Prompt Engineering', 'Productivity'],
    color:    '#22D3EE',
    url:      'https://youtube.com',
  },
]

export const TEACH_STATS = [
  { value: '200+', label: 'Students Taught' },
  { value: '2',    label: 'Udemy Courses'   },
  { value: '4.9',  label: 'Avg Rating'      },
  { value: '5k+',  label: 'Video Views'     },
]

export const CONTACT_OFFERS = [
  { title: 'Freelance Projects',  sub: 'Full-stack apps, APIs, MVPs'       },
  { title: 'Consulting & Audits', sub: 'Code reviews, architecture advice'  },
  { title: 'Mentorship',          sub: '1-on-1 sessions for developers'     },
]
