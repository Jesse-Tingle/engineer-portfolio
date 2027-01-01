import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import App from './App';
import { projects } from './data/projects';
import { skillCategories } from './data/skills';

describe('App integration', () => {
  beforeEach(() => {
    vi.stubGlobal('matchMedia', (query: string) => ({
      matches: false,
      media: query,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
    }));
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('renders all major application landmarks', () => {
    render(<App />);

    expect(screen.getByRole('banner')).toBeInTheDocument();
    expect(screen.getByRole('navigation')).toBeInTheDocument();
    expect(screen.getByRole('main')).toBeInTheDocument();
    expect(screen.getByRole('contentinfo')).toBeInTheDocument();
  });

  it('renders all portfolio sections with accessible names', () => {
    render(<App />);

    const sections = [
      /jesse tingle/i,
      /selected work/i,
      /technical skills/i,
      /about me/i,
      /let's talk/i,
    ];

    sections.forEach((name) => {
      expect(screen.getByRole('region', { name })).toBeInTheDocument();
    });
  });

  it('maintains the correct heading hierarchy', () => {
    render(<App />);

    const mainHeadings = screen.getAllByRole('heading', { level: 1 });

    expect(mainHeadings).toHaveLength(1);
    expect(mainHeadings[0]).toHaveTextContent('Jesse Tingle');

    const sectionHeadings = screen.getAllByRole('heading', { level: 2 });

    expect(sectionHeadings).toHaveLength(4);

    const projectHeadings = screen.getAllByRole('heading', { level: 3 });

    expect(projectHeadings).toHaveLength(projects.length);
  });

  it('provides a keyboard-accessible skip link targeting the main content', async () => {
    const user = userEvent.setup();

    render(<App />);

    const skipLink = screen.getByRole('link', {
      name: 'Skip to main content',
    });

    const main = screen.getByRole('main');

    expect(skipLink).toHaveAttribute('href', '#main-content');
    expect(main).toHaveAttribute('id', 'main-content');
    expect(main).toHaveAttribute('tabindex', '-1');

    await user.tab();

    expect(skipLink).toHaveFocus();
  });

  it('connects navigation links to their corresponding sections', () => {
    render(<App />);

    const navigation = screen.getByRole('navigation', {
      name: 'Main navigation',
    });

    const expectedLinks = [
      { name: 'Work', id: 'work' },
      { name: 'Skills', id: 'skills' },
      { name: 'About', id: 'about' },
      { name: 'Contact', id: 'contact' },
    ];

    expectedLinks.forEach(({ name, id }) => {
      const link = within(navigation).getByRole('link', { name });
      const section = document.getElementById(id);

      expect(link).toHaveAttribute('href', `#${id}`);
      expect(section).toBeInTheDocument();
      expect(section?.tagName).toBe('SECTION');
    });
  });

  it('connects the hero call to action to the projects section', () => {
    render(<App />);

    const viewWorkLink = screen.getByRole('link', {
      name: 'View Work',
    });

    const projectsSection = screen.getByRole('region', {
      name: /selected work/i,
    });

    expect(viewWorkLink).toHaveAttribute('href', '#work');
    expect(projectsSection).toHaveAttribute('id', 'work');
  });

  it('renders all featured projects using the application data', () => {
    render(<App />);

    const projectsSection = screen.getByRole('region', {
      name: /selected work/i,
    });

    const articles = within(projectsSection).getAllByRole('article');

    expect(articles).toHaveLength(projects.length);

    projects.forEach((project, index) => {
      const article = within(projectsSection).getByRole('article', {
        name: project.title,
      });

      const projectNumber = String(index + 1).padStart(2, '0');

      expect(within(article).getByText(projectNumber)).toBeInTheDocument();

      expect(
        within(article).getByRole('heading', {
          name: project.title,
          level: 3,
        }),
      ).toBeInTheDocument();

      expect(within(article).getByText(project.description)).toBeInTheDocument();

      expect(
        within(article).getByRole('img', {
          name: project.imageAlt,
        }),
      ).toHaveAttribute('src', project.image);
    });
  });

  it('renders all skill categories and technologies', () => {
    render(<App />);

    const skillsSection = screen.getByRole('region', {
      name: /technical skills/i,
    });

    const skills = within(skillsSection);

    expect(skills.getAllByRole('term')).toHaveLength(skillCategories.length);

    skillCategories.forEach(({ category, technologies }) => {
      expect(skills.getByText(category)).toBeInTheDocument();

      technologies.forEach((technology) => {
        expect(skills.getByText(technology)).toBeInTheDocument();
      });
    });
  });

  it('renders the headshot and connects the About section to featured work', () => {
    render(<App />);

    const aboutSection = screen.getByRole('region', {
      name: /about me/i,
    });

    const headshot = within(aboutSection).getByRole('img', {
      name: 'Jesse Tingle',
    });

    const homeKeeperLink = within(aboutSection).getByRole('link', {
      name: 'HomeKeeper',
    });

    expect(headshot).toHaveAttribute('loading', 'lazy');
    expect(homeKeeperLink).toHaveAttribute('href', '#work');
  });

  it('provides consistent professional profile links across sections', () => {
    render(<App />);

    const githubLinks = screen.getAllByRole('link', {
      name: /^github/i,
    });

    const linkedinLinks = screen.getAllByRole('link', {
      name: /^linkedin/i,
    });

    expect(githubLinks).toHaveLength(2);
    expect(linkedinLinks).toHaveLength(2);

    githubLinks.forEach((link) => {
      expect(link).toHaveAttribute('href', 'https://github.com/Jesse-Tingle');
    });

    linkedinLinks.forEach((link) => {
      expect(link).toHaveAttribute('href', 'https://www.linkedin.com/in/jesse-tingle/');
    });
  });

  it('renders the current copyright year in the footer', () => {
    render(<App />);

    const footer = screen.getByRole('contentinfo');
    const currentYear = new Date().getFullYear();

    expect(footer).toHaveTextContent(`© ${currentYear} Jesse Tingle. All rights reserved.`);
  });

  it('provides working back-to-top link destinations', () => {
    render(<App />);

    const footer = screen.getByRole('contentinfo');

    const backToTopLink = within(footer).getByRole('link', {
      name: 'Back to Top',
    });

    const homeLinks = screen.getAllByRole('link', {
      name: 'Jesse Tingle — Home',
    });

    expect(backToTopLink).toHaveAttribute('href', '#top');
    expect(homeLinks).toHaveLength(2);

    homeLinks.forEach((link) => {
      expect(link).toHaveAttribute('href', '#top');
    });

    expect(document.getElementById('top')).toBeInTheDocument();
  });
});
