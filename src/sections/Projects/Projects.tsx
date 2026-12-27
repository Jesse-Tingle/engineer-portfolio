import ProjectCard from '../../components/ProjectCard/ProjectCard';
import { projects } from '../../data/projects';

import styles from './Projects.module.css';

function Projects() {
  return (
    <section id="work" className={`section ${styles.projects}`} aria-labelledby="projects-title">
      <div className="container">
        <div className={styles.header}>
          <p className={styles.eyebrow}>Portfolio</p>

          <h2 id="projects-title" className={styles.title}>
            Selected Work<span className={styles.accent}>.</span>
          </h2>
        </div>

        <div className={styles.projectList}>
          {projects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
