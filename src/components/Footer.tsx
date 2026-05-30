import Link from "next/link";

export default function Footer() {
  return (
    <footer className="mt-20 border-t border-[var(--card-border)] pt-8 flex flex-col md:flex-row justify-between items-center gap-4 transition-colors duration-300">
      <div className="text-xs text-[var(--text-muted)]">
        &copy; {new Date().getFullYear()} Design System. All rights reserved.
      </div>
      <div className="flex gap-6">
        <Link
          href="https://github.com"
          target="_blank"
          rel="noopener noreferrer"
          className="text-xs text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors"
        >
          Github
        </Link>
        <Link
          href="https://linkedin.com"
          target="_blank"
          rel="noopener noreferrer"
          className="text-xs text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors"
        >
          LinkedIn
        </Link>
        <Link
          href="https://twitter.com"
          target="_blank"
          rel="noopener noreferrer"
          className="text-xs text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors"
        >
          Twitter
        </Link>
      </div>
    </footer>
  );
}
