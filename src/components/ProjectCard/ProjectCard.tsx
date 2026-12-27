import type { Project } from '../../data/projects';

import styles from './ProjectCard.module.css';

interface ProjectCardProps {
  project: Project;
  index: number;
}

function ProjectCard({ project, index }: ProjectCardProps) {
  const {
    id,
    title,
    description,
    highlights,
    technologies,
    image,
    imageAlt,
    liveUrl,
    repositories,
  } = project;

  const projectNumber = String(index + 1).padStart(2, '0');
  const isReversed = index % 2 !== 0;

  return (
    <article
      className={`${styles.card} ${isReversed ? styles.reversed : ''}`}
      aria-labelledby={`${id}-title`}
    >
      <div className={styles.content}>
        {/* Project number */}
        <span className={styles.number} aria-hidden="true">
          {projectNumber}
        </span>

        {/* Project title */}
        <h3 id={`${id}-title`} className={styles.title}>
          {title}
        </h3>

        {/* Project description */}
        <p className={styles.description}>{description}</p>

        {/* Engineering highlights */}
        <ul className={styles.highlights}>
          {highlights.map((highlight) => (
            <li key={highlight}>{highlight}</li>
          ))}
        </ul>

        {/* Technology stack */}
        <ul className={styles.technologies} aria-label="Technologies used">
          {technologies.map((technology) => (
            <li key={technology} className={styles.technology}>
              {technology}
            </li>
          ))}
        </ul>

        {/* Project links */}
        <div className={styles.links}>
          {liveUrl && (
            <a
              href={liveUrl}
              className={styles.primaryLink}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Live Demo for ${title} (opens in a new tab)`}
            >
              Live Demo <span aria-hidden="true">↗</span>
            </a>
          )}

          {repositories.map(({ label, url }) => (
            <a
              key={url}
              href={url}
              className={styles.secondaryLink}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${label} for ${title} (opens in a new tab)`}
            >
              {label} <span aria-hidden="true">↗</span>
            </a>
          ))}
        </div>
      </div>

      {/* Project screenshot */}
      <div className={styles.imageWrapper}>
        <img className={styles.image} src={image} alt={imageAlt} loading="lazy" />
      </div>
    </article>
  );
}

export default ProjectCard;
