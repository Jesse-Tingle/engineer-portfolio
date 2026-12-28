import { render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import type { Project } from '../../data/projects';
import ProjectCard from './ProjectCard';

const mockProject: Project = {
  id: 'test-project',
  title: 'Test Project',
  description: 'A full-stack application for testing purposes.',
  highlights: [
    'Designed a relational database.',
    'Built a RESTful API.',
    'Developed a responsive user interface.',
  ],
  technologies: ['React', 'TypeScript', 'Node.js', 'PostgreSQL'],
  image: '/images/test-project.webp',
  imageAlt: 'Test Project dashboard showing application statistics.',
  liveUrl: 'https://example.com',
  repositories: [
    {
      label: 'Source Code',
      url: 'https://github.com/example/test-project',
    },
  ],
};

const mockCollaborativeProject: Project = {
  id: 'collaborative-project',
  title: 'Collaborative Project',
  description: 'A collaborative full-stack application.',
  highlights: ['Implemented client search functionality.', 'Developed backend endpoints.'],
  technologies: ['React', 'Redux', 'Express'],
  image: '/images/collaborative-project.webp',
  imageAlt: 'Collaborative Project landing page.',
  repositories: [
    {
      label: 'Frontend',
      url: 'https://github.com/example/project-fe',
    },
    {
      label: 'Backend',
      url: 'https://github.com/example/project-be',
    },
  ],
};

function setup(project: Project = mockProject, index = 0) {
  render(<ProjectCard project={project} index={index} />);

  return {
    article: screen.getByRole('article', { name: project.title }),
  };
}

describe('ProjectCard', () => {
  it('renders the project title and description', () => {
    setup();

    const heading = screen.getByRole('heading', {
      name: mockProject.title,
      level: 3,
    });

    expect(heading).toBeInTheDocument();
    expect(screen.getByText(mockProject.description)).toBeInTheDocument();
  });

  it('associates the project article with its heading', () => {
    const { article } = setup();

    expect(article).toHaveAccessibleName(mockProject.title);
    expect(article).toHaveAttribute('aria-labelledby', `${mockProject.id}-title`);
  });

  it('displays the correct zero-padded project number', () => {
    setup(mockProject, 1);

    const projectNumber = screen.getByText('02');

    expect(projectNumber).toBeInTheDocument();
    expect(projectNumber).toHaveAttribute('aria-hidden', 'true');
  });

  it('renders the project screenshot with descriptive alternative text', () => {
    setup();

    const image = screen.getByRole('img', {
      name: mockProject.imageAlt,
    });

    expect(image).toHaveAttribute('src', mockProject.image);
    expect(image).toHaveAttribute('alt', mockProject.imageAlt);
    expect(image).toHaveAttribute('loading', 'lazy');
  });

  it('renders all engineering highlights', () => {
    const { article } = setup();

    mockProject.highlights.forEach((highlight) => {
      expect(within(article).getByText(highlight)).toBeInTheDocument();
    });
  });

  it('renders all technologies in an accessible list', () => {
    setup();

    const technologyList = screen.getByRole('list', {
      name: 'Technologies used',
    });

    const technologies = within(technologyList).getAllByRole('listitem');

    expect(technologies).toHaveLength(mockProject.technologies.length);

    mockProject.technologies.forEach((technology) => {
      expect(within(technologyList).getByText(technology)).toBeInTheDocument();
    });
  });

  it('renders the live demo link when a live URL is provided', () => {
    setup();

    const liveDemoLink = screen.getByRole('link', {
      name: `Live Demo for ${mockProject.title} (opens in a new tab)`,
    });

    expect(liveDemoLink).toHaveAttribute('href', mockProject.liveUrl);
    expect(liveDemoLink).toHaveAttribute('target', '_blank');
    expect(liveDemoLink).toHaveAttribute('rel', 'noopener noreferrer');
  });

  it('renders the source code repository link', () => {
    setup();

    const sourceCodeLink = screen.getByRole('link', {
      name: `Source Code for ${mockProject.title} (opens in a new tab)`,
    });

    expect(sourceCodeLink).toHaveAttribute('href', 'https://github.com/example/test-project');
    expect(sourceCodeLink).toHaveAttribute('target', '_blank');
    expect(sourceCodeLink).toHaveAttribute('rel', 'noopener noreferrer');
  });

  it('does not render a live demo link when no live URL is provided', () => {
    setup(mockCollaborativeProject);

    const liveDemoLink = screen.queryByRole('link', {
      name: /live demo/i,
    });

    expect(liveDemoLink).not.toBeInTheDocument();
  });

  it('renders multiple repository links for collaborative projects', () => {
    setup(mockCollaborativeProject);

    const links = screen.getAllByRole('link');

    expect(links).toHaveLength(2);

    mockCollaborativeProject.repositories.forEach(({ label, url }) => {
      const repositoryLink = screen.getByRole('link', {
        name: `${label} for ${mockCollaborativeProject.title} (opens in a new tab)`,
      });

      expect(repositoryLink).toHaveAttribute('href', url);
      expect(repositoryLink).toHaveAttribute('target', '_blank');
      expect(repositoryLink).toHaveAttribute('rel', 'noopener noreferrer');
    });
  });
});
