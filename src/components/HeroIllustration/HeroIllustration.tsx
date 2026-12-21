import styles from './HeroIllustration.module.css';

function HeroIllustration() {
  return (
    <svg
      className={styles.illustration}
      viewBox="0 0 500 500"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      focusable="false"
    >
      {/* Vertical connecting lines */}
      <g
        className={styles.connectors}
        fill="none"
        stroke="currentColor"
        strokeWidth="1"
        strokeDasharray="5 6"
        opacity="0.4"
      >
        <line x1="50" y1="160" x2="50" y2="340" />
        <line x1="450" y1="160" x2="450" y2="340" />
        <line x1="250" y1="260" x2="250" y2="440" />
        <line x1="250" y1="60" x2="250" y2="240" />
      </g>

      {/* Bottom wireframe layer */}
      <g
        className={styles.bottomLayer}
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
        opacity="0.5"
      >
        <polygon points="250,240 450,340 250,440 50,340" />

        <polyline points="50,340 50,352 250,452 450,352 450,340" />

        <line x1="250" y1="440" x2="250" y2="452" />
      </g>

      {/* Middle wireframe layer */}
      <g
        className={styles.middleLayer}
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
        opacity="0.85"
      >
        <polygon points="250,150 450,250 250,350 50,250" />

        <polyline points="50,250 50,262 250,362 450,262 450,250" />

        <line x1="250" y1="350" x2="250" y2="362" />
      </g>

      {/* Orange top layer */}
      <g className={styles.topLayer} strokeLinejoin="round">
        {/* Left face */}
        <polygon points="50,160 250,260 250,272 50,172" fill="#d94412" />

        {/* Right face */}
        <polygon points="250,260 450,160 450,172 250,272" fill="#b9360d" />

        {/* Top surface */}
        <polygon points="250,60 450,160 250,260 50,160" fill="var(--color-accent)" />
      </g>
    </svg>
  );
}

export default HeroIllustration;
