// All site content lives here. Edit this file to update the portfolio.
export const profile = {
  name: 'Harathi Vuppalapati',
  headline: 'Frontend-focused Full Stack Developer',
  intro:
    'I build responsive, secure web applications with React and TypeScript, and I know what happens behind the request: APIs, auth and databases.',
  summary:
    'Frontend-focused Full Stack Developer with 1 year of experience at UST Global. I work with React.js, TypeScript and JavaScript (ES6+), consume REST APIs, build authentication flows and role-based dashboards, configure CORS, and write MySQL, PostgreSQL and MongoDB queries. I am comfortable with Git/GitHub team workflows, Agile delivery and web security.',
  email: 'Vuppalapatiharathi26@gmail.com',
  phone: '+91 93929 89297',
  location: 'Trivandrum, Kerala, India',
  github: 'https://github.com/vuppalapatiharathi26',
  linkedin: 'https://www.linkedin.com/in/harathi-v-390339243',
};

export type Layer = { id: string; name: string; note: string; skills: string[] };

export const layers: Layer[] = [
  {
    id: 'ui',
    name: 'Interface',
    note: 'What people see and use.',
    skills: ['React.js', 'TypeScript', 'JavaScript (ES6+)', 'HTML5', 'CSS3', 'Tailwind CSS', 'Responsive design'],
  },
  {
    id: 'api',
    name: 'API and security',
    note: 'Requests, permissions and trust.',
    skills: ['Python', 'FastAPI', 'Pydantic', 'REST APIs', 'API gateway routing', 'CORS', 'JWT', 'RBAC', 'Bcrypt', 'Token rotation'],
  },
  {
    id: 'data',
    name: 'Data and jobs',
    note: 'Where records live and background work runs.',
    skills: ['PostgreSQL', 'MySQL', 'MongoDB (Motor)', 'SQL optimization', 'Redis', 'Celery'],
  },
];

export const extraSkills = [
  { group: 'Delivery', items: ['Git', 'GitHub', 'Jira', 'Docker', 'Agile/SDLC', 'OOP', 'DSA'] },
  { group: 'AI and cloud', items: ['LLMs', 'RAG', 'Vector databases', 'AWS (basics)'] },
];

export const experience = {
  role: 'Frontend Developer',
  company: 'UST Global, Trivandrum',
  period: 'Dec 2025 to present',
  points: [
    'Built and integrated React and TypeScript components with REST endpoints for authentication and application workflows.',
    'Developed responsive, role-based dashboards with React and Tailwind CSS for multiple user types.',
    'Configured and tested API gateway routing and CORS policies for secure frontend-backend communication.',
    'Validated authentication and API request flows end to end and resolved integration issues.',
    'Wrote and tested MySQL and MongoDB queries for application data operations.',
    'Collaborated through Git/GitHub and Jira in an Agile team.',
  ],
};

export const projects = [
  {
    title: 'TutorSlot',
    kind: 'One-to-one tutoring marketplace',
    date: 'Nov 2026',
    stack: ['FastAPI', 'PostgreSQL', 'Redis', 'Celery', 'Docker'],
    points: [
      'Students book and pay for one-to-one classes; the owner approves tutors and takes a 10% commission per class.',
      'Transaction-safe booking and PostgreSQL constraints prevent two people taking the same slot.',
      'Secure login with rotating tokens, access for 3 roles, and automated tests in a CI pipeline.',
    ],
  },
  {
    title: 'Loan Management System',
    kind: 'UST Global',
    date: 'Feb 2026',
    stack: ['FastAPI', 'React', 'TypeScript', 'MongoDB', 'JWT', 'RBAC', 'Tailwind CSS'],
    points: [
      'Full-stack platform covering applications, KYC, EMI tracking and automated NOC generation.',
      'Role-based React dashboards, multi-stage approvals, document handling and audit logging.',
      'EMI calculation and repayment scheduling with automated overdue detection.',
    ],
  },
];

export const education = {
  degree: 'B.Tech in Computer Science and Engineering',
  school: 'GITAM University, Bengaluru',
  period: 'Aug 2021 to Jul 2025',
  score: 'CGPA 8.2',
};

export const certificates = [
  { name: 'Claude Certified Architect - Foundations', by: 'Anthropic', date: '28 Nov 2026' },
  { name: 'AWS Solutions Architecture', by: 'Forage', date: '13 Jul 2025' },
  { name: 'TCS iON Career Edge - Young Professional', by: 'TCS iON', date: '17 Aug 2024' },
];
