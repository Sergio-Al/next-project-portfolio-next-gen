import Link from "next/link";

export default function Navigation() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-[var(--card-border)] theme-nav transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6 h-14 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-5 h-5 bg-[var(--text-primary)] rounded-full transition-colors duration-300"></div>
          <span className="text-sm font-medium tracking-tight text-[var(--text-primary)] transition-colors duration-300">
            DEV<span className="text-[var(--text-muted)]">.IO</span>
          </span>
        </Link>

        <div className="hidden md:flex items-center gap-6 text-xs font-medium text-[var(--text-muted)]">
          <Link href="/work" className="hover:text-[var(--text-primary)] transition-colors">
            Work
          </Link>
          <Link href="/stack" className="hover:text-[var(--text-primary)] transition-colors">
            Stack
          </Link>
          <Link href="/#about" className="hover:text-[var(--text-primary)] transition-colors">
            About
          </Link>
          <Link href="/#contact" className="hover:text-[var(--text-primary)] transition-colors">
            Contact
          </Link>
        </div>

        <Link
          href="#contact"
          className="text-xs font-medium bg-[var(--text-primary)] text-[var(--background)] px-4 py-1.5 rounded-full hover:opacity-80 transition-all duration-300"
        >
          Let&apos;s Talk
        </Link>
      </div>
    </nav>
  );
}
