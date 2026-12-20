import { useEffect, useRef, useState } from 'react';

import Logo from '../Logo/Logo';
import { navigationLinks } from '../../data/navigation';

import styles from './Navigation.module.css';

function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  const headerRef = useRef<HTMLElement>(null);

  function closeMenu() {
    setIsMenuOpen(false);
  }

  useEffect(() => {
    if (!isMenuOpen) return;

    function handlePointerDown(event: PointerEvent) {
      if (event.target instanceof Node && !headerRef.current?.contains(event.target)) {
        setIsMenuOpen(false);
      }
    }

    document.addEventListener('pointerdown', handlePointerDown);

    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
    };
  }, [isMenuOpen]);

  useEffect(() => {
    const mobileQuery = window.matchMedia('(max-width: 48rem)');

    function handleBreakpointChange(event: MediaQueryListEvent) {
      if (!event.matches) {
        setIsMenuOpen(false);
      }
    }

    mobileQuery.addEventListener('change', handleBreakpointChange);

    return () => {
      mobileQuery.removeEventListener('change', handleBreakpointChange);
    };
  }, []);

  function handleKeyDown(event: React.KeyboardEvent<HTMLElement>) {
    if (event.key === 'Escape' && isMenuOpen) {
      closeMenu();
      menuButtonRef.current?.focus();
    }
  }

  return (
    <header ref={headerRef} className={styles.header} onKeyDown={handleKeyDown}>
      <div className={`container ${styles.inner}`}>
        <a
          href="#top"
          className={styles.logoLink}
          aria-label="Jesse Tingle — Home"
          onClick={closeMenu}
        >
          <Logo />
        </a>

        <button
          ref={menuButtonRef}
          className={styles.menuButton}
          type="button"
          aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={isMenuOpen}
          aria-controls="main-navigation"
          onClick={() => setIsMenuOpen((previous) => !previous)}
        >
          <span />
          <span />
          <span />
        </button>

        <nav
          id="main-navigation"
          className={`${styles.navigation} ${isMenuOpen ? styles.open : ''}`}
          aria-label="Main navigation"
        >
          <ul className={styles.navList}>
            {navigationLinks.map(({ label, href }) => (
              <li key={href}>
                <a className={styles.navLink} href={href} onClick={closeMenu}>
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}

export default Navigation;
