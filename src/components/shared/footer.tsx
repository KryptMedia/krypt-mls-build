/**
 * Shared Footer Component
 *
 * S3K Tech branded footer with copyright.
 */

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-background">
      <div className="s3k-container flex h-14 items-center justify-between">
        <p className="text-sm text-muted-foreground">
          {currentYear} S3K Tech. Internal use only.
        </p>
        <a
          href="https://s3ktech.ai"
          target="_blank"
          rel="noopener noreferrer"
          className="s3k-link text-sm"
        >
          s3ktech.ai
        </a>
      </div>
    </footer>
  );
}
