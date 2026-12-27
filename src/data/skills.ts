export interface SkillCategory {
  category: string;
  technologies: string[];
}

export const skillCategories: SkillCategory[] = [
  {
    category: 'Languages',
    technologies: ['JavaScript', 'TypeScript', 'Python', 'SQL', 'HTML5', 'CSS3'],
  },
  {
    category: 'Frontend',
    technologies: ['React', 'Redux', 'React Router', 'CSS Modules', 'Sass', 'Styled Components'],
  },
  {
    category: 'Backend',
    technologies: ['Node.js', 'Express', 'REST APIs', 'JWT', 'Zod'],
  },
  {
    category: 'Databases',
    technologies: ['PostgreSQL', 'MySQL', 'Knex.js'],
  },
  {
    category: 'Tools & Deployment',
    technologies: ['Git', 'GitHub', 'npm', 'Vite', 'Netlify', 'Vercel'],
  },
];
