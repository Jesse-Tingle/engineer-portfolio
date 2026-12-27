import homekeeperImage from '../assets/images/projects/homekeeper-dashboard.webp';
import conwaysImage from '../assets/images/projects/conways-game-of-life.webp';
import coachMeImage from '../assets/images/projects/coach-me.webp';

export interface ProjectLink {
  label: string;
  url: string;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  highlights: string[];
  technologies: string[];
  image: string;
  imageAlt: string;
  liveUrl?: string;
  repositories: ProjectLink[];
}

export const projects: Project[] = [
  {
    id: 'homekeeper',
    title: 'HomeKeeper',
    description:
      'A full-stack home maintenance application that helps homeowners organize properties, track household assets, monitor warranties, and maintain service records.',
    highlights: [
      'Designed a relational PostgreSQL database connecting users, properties, assets, and maintenance records.',
      'Built RESTful APIs with JWT authentication and request validation.',
      'Developed a React dashboard for managing household assets and maintenance history.',
    ],
    technologies: ['React', 'JavaScript', 'Node.js', 'Express', 'PostgreSQL', 'JWT'],
    image: homekeeperImage,
    imageAlt:
      'HomeKeeper dashboard showing property statistics, recent assets, and maintenance history.',
    liveUrl: 'https://home-keeper-alpha.vercel.app',
    repositories: [
      {
        label: 'Source Code',
        url: 'https://github.com/Jesse-Tingle/HomeKeeper',
      },
    ],
  },
  {
    id: 'conways-game-of-life',
    title: "Conway's Game of Life",
    description:
      'An interactive simulation that demonstrates how complex patterns emerge from simple mathematical rules as cells evolve across generations.',
    highlights: [
      'Implemented a cellular automaton algorithm that evaluates eight neighboring positions for each cell.',
      'Used Immer to calculate generations without mutating the previous grid state.',
      'Built interactive controls for pattern creation, randomization, simulation speed, and generation tracking.',
    ],
    technologies: ['React', 'JavaScript', 'CSS', 'Immer'],
    image: conwaysImage,
    imageAlt:
      "Conway's Game of Life simulation showing a populated grid, generation counter, and interactive controls.",
    liveUrl: 'https://jt-cgol.netlify.app/',
    repositories: [
      {
        label: 'Source Code',
        url: 'https://github.com/Jesse-Tingle/conways-game-of-life',
      },
    ],
  },
  {
    id: 'coach-me',
    title: 'Coach Me',
    description:
      'A collaborative full-stack coaching platform that helps coaches manage client relationships, organize sessions, and track progress toward individual goals.',
    highlights: [
      'Developed client search functionality using React, Redux, and REST API integration.',
      'Implemented backend endpoints and database queries for managing client goals.',
      'Collaborated with developers and UX designers to refine interfaces and deliver features through Git-based workflows.',
    ],
    technologies: ['React', 'Redux', 'JavaScript', 'Node.js', 'Express', 'Knex.js', 'PostgreSQL'],
    image: coachMeImage,
    imageAlt:
      'Coach Me landing page introducing a health coaching platform for patients managing chronic conditions.',
    repositories: [
      {
        label: 'Frontend',
        url: 'https://github.com/Jesse-Tingle/coach-me-fe',
      },
      {
        label: 'Backend',
        url: 'https://github.com/Jesse-Tingle/coach-me-be',
      },
    ],
  },
];
