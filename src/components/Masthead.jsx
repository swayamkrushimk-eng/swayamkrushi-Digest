function OwnBoxBadge({ showVolumeEdition = false }) {
  return (
    <div className="masthead-edition-wrap">
      <span className="edition-badge" aria-label="Own this box">
        OWN
        <br />
        THIS
        <br />
        BOX
      </span>
      {showVolumeEdition ? (
        <>
          <span className="masthead-logo-label">VOLUME 1</span>
          <span className="masthead-edition-label">EDITION-1</span>
        </>
      ) : (
        <span className="masthead-edition-label masthead-date-under">
          OCT 2026
          <br />
          DEC 2026
        </span>
      )}
    </div>
  );
}

export default function Masthead({
  showLogo = true,
  currentPage = 1,
}) {
  return (
    <>
      <header className="masthead" role="banner">
        <div className="masthead-left">
          {showLogo ? (
            <div className="masthead-brand">
              <a href="#top" className="logo-link" aria-label="SK DIGEST Home">
                <img
                  src="/Untitled Design.png"
                  alt="SK DIGEST — SwayamKrushi Logo"
                  className="masthead-logo"
                />
              </a>
              <span className="masthead-logo-label">VOLUME 1</span>
              <span className="masthead-edition-label">EDITION-1</span>
            </div>
          ) : (
            <OwnBoxBadge showVolumeEdition />
          )}
        </div>

        <div className="masthead-center">
          <h1 className="masthead-title">SK DIGEST</h1>
          <p className="masthead-daterange">(Swayamkrushi&rsquo;s Quarterly Journal)</p>
        </div>

        <div className="masthead-right">
          <OwnBoxBadge />
        </div>
      </header>

      <hr className="masthead-divider" aria-hidden="true" />

      <div className="masthead-subbar no-print">
        <span className="subbar-page-text" aria-live="polite">
          PAGE {currentPage}
        </span>

        <div className="subbar-socials" aria-label="Social media">
          <a
            href="#instagram"
            className="subbar-social-link social-insta"
            aria-label="Instagram"
            title="Instagram"
            onClick={(e) => e.preventDefault()}
          >
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
              <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
              <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
            </svg>
          </a>

          <a
            href="#facebook"
            className="subbar-social-link social-fb"
            aria-label="Facebook"
            title="Facebook"
            onClick={(e) => e.preventDefault()}
          >
            <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
              <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
            </svg>
          </a>

          <a
            href="#whatsapp"
            className="subbar-social-link social-wa"
            aria-label="WhatsApp"
            title="WhatsApp"
            onClick={(e) => e.preventDefault()}
          >
            <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
              <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.39-1.48-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37s-1.04 1.02-1.04 2.48 1.07 2.88 1.21 3.07c.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.69.62.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35zM12.05 21.79h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.86 9.86 0 0 1-1.51-5.26c0-5.45 4.44-9.88 9.89-9.88 2.64 0 5.12 1.03 6.99 2.9a9.83 9.83 0 0 1 2.89 6.99c0 5.45-4.43 9.88-9.88 9.88zm8.41-18.3A11.82 11.82 0 0 0 12.05 0C5.5 0 .16 5.34.16 11.89c0 2.1.55 4.14 1.59 5.95L.06 24l6.3-1.65a11.88 11.88 0 0 0 5.68 1.45h.01c6.55 0 11.89-5.34 11.89-11.89 0-3.18-1.24-6.16-3.48-8.42z" />
            </svg>
          </a>
        </div>
      </div>
    </>
  );
}
