import { useEffect, useState } from 'react';

import styles from './Contact.module.css';

const email = 'jtingle0@gmail.com';

function Contact() {
  const [copyStatus, setCopyStatus] = useState<'idle' | 'success' | 'error'>('idle');

  useEffect(() => {
    if (copyStatus === 'idle') return;

    const timeout = window.setTimeout(() => {
      setCopyStatus('idle');
    }, 3000);

    return () => window.clearTimeout(timeout);
  }, [copyStatus]);

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(email);
      setCopyStatus('success');
    } catch {
      setCopyStatus('error');
    }
  }

  return (
    <section id="contact" className={`section ${styles.contact}`} aria-labelledby="contact-title">
      <div className={`container ${styles.inner}`}>
        <p className={styles.eyebrow}>Get in Touch</p>

        <h2 id="contact-title" className={styles.title}>
          Let's Talk<span className={styles.accent}>.</span>
        </h2>

        <p className={styles.description}>
          I'm currently open to full-time software engineering opportunities. If you're looking for
          a developer to join your team, I'd love to hear from you.
        </p>

        {/* Email and clipboard button */}
        <div className={styles.emailGroup}>
          <a href={`mailto:${email}`} className={styles.email}>
            {email}
          </a>

          <button
            type="button"
            className={styles.copyButton}
            onClick={handleCopyEmail}
            aria-label="Copy email address"
          >
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              {copyStatus === 'success' ? (
                <path d="M5 12l4 4L19 6" />
              ) : (
                <>
                  <rect x="8" y="8" width="14" height="14" rx="2" />
                  <path d="M16 8V4a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h4" />
                </>
              )}
            </svg>
          </button>
        </div>

        {/* Clipboard feedback */}
        <p className={styles.copyStatus} role="status">
          {copyStatus === 'success' && 'Email copied!'}
          {copyStatus === 'error' && 'Unable to copy. Please select the email address manually.'}
        </p>

        {/* Professional profiles */}
        <div className={styles.socialLinks}>
          <a
            href="https://github.com/Jesse-Tingle"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.socialLink}
            aria-label="GitHub (opens in a new tab)"
          >
            GitHub <span aria-hidden="true">↗</span>
          </a>

          <a
            href="https://www.linkedin.com/in/jesse-tingle/"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.socialLink}
            aria-label="LinkedIn (opens in a new tab)"
          >
            LinkedIn <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
    </section>
  );
}

export default Contact;
