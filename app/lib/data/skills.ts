export interface SkillCategory {
  name: string;
  skills: string[];
}

export const skillCategories: SkillCategory[] = [
  {
    name: 'Frontend',
    skills: ['React', 'Next.js', 'Tailwind CSS', 'TypeScript', 'Framer Motion'],
  },
  {
    name: 'Backend',
    skills: ['Django', 'Laravel', 'Python', 'PHP'],
  },
  {
    name: 'AI & Machine Learning',
    skills: ['TensorFlow', 'PyTorch', 'LLMs', 'Prompt Engineering', 'Computer Vision'],
  },
  {
    name: 'Infrastructure',
    skills: ['Docker', 'Linux', 'Git', 'PostgreSQL', 'Redis', 'AWS'],
  },
];