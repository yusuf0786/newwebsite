const SOCIAL_LINKS = [
  { label: "Twitter", href: "https://twitter.com", external: true },
  { label: "Instagram", href: "https://instagram.com", external: true },
  { label: "Email", href: "mailto:hello@example.com", external: false },
] as const;

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <p className="footer-copy">Yusuf © 2026.</p>

        <ul className="footer-links" aria-label="Social links">
          {SOCIAL_LINKS.map((link, index) => (
            <li key={link.label}>
              {index > 0 && (
                <span className="footer-separator" aria-hidden="true">
                  —
                </span>
              )}
              <a
                href={link.href}
                className="footer-link"
                {...(link.external
                  ? { target: "_blank", rel: "noopener noreferrer" }
                  : {})}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
