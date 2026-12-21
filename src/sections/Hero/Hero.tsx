import HeroIllustration from '../../components/HeroIllustration/HeroIllustration';
import styles from './Hero.module.css';

function Hero() {
  return (
    <section className={styles.hero} aria-labelledby="hero-title">
      <div className={`container ${styles.inner}`}>
        <div className={styles.content}>
          <p className={styles.eyebrow}>Full-Stack Software Engineer</p>

          <h1 id="hero-title" className={styles.title}>
            Jesse Tingle<span className={styles.accent}>.</span>
          </h1>

          <p className={styles.description}>
            I build web apps with React, Node.js, and PostgreSQL. I care about how they work and how
            they feel to use.
          </p>

          <div className={styles.actions}>
            <a href="#work" className={styles.primaryButton}>
              View Work <span aria-hidden="true">↓</span>
            </a>

            <a
              href="https://github.com/Jesse-Tingle"
              className={styles.socialLink}
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub <span aria-hidden="true">↗</span>
            </a>

            <a
              href="https://www.linkedin.com/in/jesse-tingle/"
              className={styles.socialLink}
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>

        <div className={styles.illustration} aria-hidden="true">
          <HeroIllustration />
        </div>
      </div>
    </section>
  );
}

export default Hero;
