import type { Project } from './projects';

export const englishProjects: Project[] = [
  {
    slug: 'cybershield-ai',
    title: 'CyberShield AI',
    category: 'Applied AI · Cybersecurity',
    shortDescription:
      'An intelligent platform for detecting and preventing network intrusions.',
    description:
      'CyberShield AI analyzes network traffic, identifies suspicious behavior, and helps security teams respond to incidents with greater clarity.',
    coverImage: '/images/projects/cybershield.png',
    technologies: [
      'Python',
      'Django',
      'React',
      'Machine Learning',
      'LLaMA 3',
      'PostgreSQL',
      'Docker',
    ],
    problem:
      'Traditional security systems can miss new threats while overwhelming teams with false positives.',
    solution:
      'Built an intelligent IDS/IPS system that applies machine learning to identify unusual network activity in real time.',
    results:
      'Improved threat visibility and reduced noisy alerts through AI-assisted detection.',
    metrics: [
      { value: '95%', label: 'Threat detection' },
      { value: '80%', label: 'Fewer false positives' },
      { value: 'Real time', label: 'Network analysis' },
    ],
    githubUrl: 'https://github.com/Aurluce/cybershield-ai',
  },
  {
    slug: 'hiremind-ai',
    title: 'HireMind AI',
    category: 'Applied AI · SaaS · Recruitment',
    shortDescription:
      'A recruitment platform that helps teams review candidates with AI.',
    description:
      'HireMind AI extracts skills from résumés and helps recruiters compare candidate profiles with the requirements of a role.',
    coverImage: '/images/projects/hiremind.png',
    technologies: [
      'Next.js',
      'React',
      'Django',
      'Python',
      'Groq AI',
      'LLaMA 3',
      'PostgreSQL',
    ],
    problem:
      'Manual application reviews take time and make it difficult to identify relevant profiles consistently.',
    solution:
      'Designed an AI-assisted workflow for résumé analysis and candidate-to-role matching.',
    results:
      'A clearer, faster review process that helps recruiters focus on the most relevant applications.',
    metrics: [
      { value: '70%', label: 'Time saved' },
      { value: 'AI', label: 'Candidate matching' },
      { value: '1,000+', label: 'Résumés supported' },
    ],
    githubUrl: 'https://github.com/Aurluce/hiremind-ai',
  },
  {
    slug: 'kreatipay',
    title: 'KreatiPay',
    category: 'Fintech · Digital commerce',
    shortDescription:
      'A digital commerce and fintech platform designed to simplify payments.',
    description:
      'A web application that helps small businesses manage online payments and transactions through a more accessible digital workflow.',
    coverImage: '/images/projects/kreatypay.png',
    technologies: ['Laravel', 'PHP', 'MySQL', 'JavaScript', 'Tailwind CSS'],
    problem:
      'Small businesses need straightforward ways to manage digital payments and keep track of their transactions.',
    solution:
      'Created a web platform for processing payments and monitoring financial activity.',
    results:
      'A more organized digital payment process and improved visibility into day-to-day operations.',
  },
];
