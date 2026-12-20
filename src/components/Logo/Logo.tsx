import styles from './Logo.module.css';

function Logo() {
  return (
    <svg
      className={styles.logo}
      viewBox="0 0 88 48"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Jesse Tingle"
    >
      {/* J */}
      <path
        d="M 27 5 V 29 C 27 38 22 43 14 43 C 6 43 2 38 2 30 H 10 C 10 34 11 36 14 36 C 18 36 19 33 19 29 V 5 Z"
        fill="currentColor"
      />

      {/* T */}
      <path d="M 32 5 H 62 V 13 H 51 V 43 H 43 V 13 H 32 Z" fill="currentColor" />

      {/* Forward slash */}
      <path d="M 76 3 H 85 L 70 45 H 61 Z" fill="var(--color-accent)" />
    </svg>
  );
}

export default Logo;
