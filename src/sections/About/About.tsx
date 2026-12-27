import headshot from '../../assets/images/jesse-tingle.webp';

import styles from './About.module.css';

function About() {
  return (
    <section id="about" className={`section ${styles.about}`} aria-labelledby="about-title">
      <div className={`container ${styles.inner}`}>
        {/* Professional headshot */}
        <div className={styles.imageWrapper}>
          <img className={styles.image} src={headshot} alt="Jesse Tingle" loading="lazy" />
        </div>

        {/* About content */}
        <div className={styles.content}>
          <p className={styles.eyebrow}>Behind the Code</p>

          <h2 id="about-title" className={styles.title}>
            About Me<span className={styles.accent}>.</span>
          </h2>

          <div className={styles.bio}>
            <p>
              I'm a full-stack software engineer based in Indiana with a background in graphic
              design and a love for problem-solving.
            </p>

            <p>
              My interest in software engineering began while working in IT support after college.
              Working closely with developers and having an encouraging mentor inspired me to pursue
              engineering. I love the challenge of solving complex problems and the satisfaction of
              building something from scratch.
            </p>

            <p>
              After buying my first home, I quickly realized how much there was to keep track of.
              That experience inspired me to build <a href="#work">HomeKeeper</a>, an application
              that simplifies home maintenance management.
            </p>

            <p>
              I thrive on collaborative teams that value curiosity, independence, and ownership.
            </p>

            <p>
              Outside of coding, I run The Aquarium Effect, where I breed freshwater fish and grow
              aquatic plants. I also enjoy rock climbing, spending time with my girlfriend and my
              dog, and reading finance books and math textbooks for fun. Yes, really.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
