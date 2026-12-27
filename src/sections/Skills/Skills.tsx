import { skillCategories } from '../../data/skills';

import styles from './Skills.module.css';

function Skills() {
  return (
    <section id="skills" className={`section ${styles.skills}`} aria-labelledby="skills-title">
      <div className="container">
        <div className={styles.header}>
          <p className={styles.eyebrow}>Technology Stack</p>

          <h2 id="skills-title" className={styles.title}>
            Technical Skills<span className={styles.accent}>.</span>
          </h2>
        </div>

        <dl className={styles.skillList}>
          {skillCategories.map(({ category, technologies }) => (
            <div key={category} className={styles.skillRow}>
              <dt className={styles.category}>{category}</dt>

              <dd className={styles.details}>
                <ul className={styles.technologies}>
                  {technologies.map((technology) => (
                    <li key={technology} className={styles.technology}>
                      {technology}
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

export default Skills;
