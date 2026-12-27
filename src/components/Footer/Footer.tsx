import Logo from '../Logo/Logo';

import styles from './Footer.module.css';

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        {/* Logo */}
        <a href="#top" className={styles.logoLink} aria-label="Jesse Tingle — Home">
          <Logo />
        </a>

        {/* Copyright */}
        <p className={styles.copyright}>© {currentYear} Jesse Tingle. All rights reserved.</p>

        {/* Back to top */}
        <a href="#top" className={styles.backToTop}>
          Back to Top <span aria-hidden="true">↑</span>
        </a>
      </div>
    </footer>
  );
}

export default Footer;
