import Link from "next/link";

export default function Footer() {
  return (
    <footer className="mt-20 border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
      <div className="text-xs text-neutral-500">
        &copy; {new Date().getFullYear()} Design System. All rights reserved.
      </div>
      <div className="flex gap-6">
        <Link
          href="https://github.com"
          target="_blank"
          rel="noopener noreferrer"
          className="text-xs text-neutral-500 hover:text-white transition-colors"
        >
          Github
        </Link>
        <Link
          href="https://linkedin.com"
          target="_blank"
          rel="noopener noreferrer"
          className="text-xs text-neutral-500 hover:text-white transition-colors"
        >
          LinkedIn
        </Link>
        <Link
          href="https://twitter.com"
          target="_blank"
          rel="noopener noreferrer"
          className="text-xs text-neutral-500 hover:text-white transition-colors"
        >
          Twitter
        </Link>
      </div>
    </footer>
  );
}
