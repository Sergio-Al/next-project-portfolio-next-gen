import Link from "next/link";

export default function Navigation() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-white/5 bg-black/50 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-6 h-14 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-5 h-5 bg-neutral-100 rounded-full"></div>
          <span className="text-sm font-medium tracking-tight text-white">
            DEV<span className="text-neutral-500">.IO</span>
          </span>
        </Link>

        <div className="hidden md:flex items-center gap-6 text-xs font-medium text-neutral-400">
          <Link href="/work" className="hover:text-white transition-colors">
            Work
          </Link>
          <Link href="/stack" className="hover:text-white transition-colors">
            Stack
          </Link>
          <Link href="/#about" className="hover:text-white transition-colors">
            About
          </Link>
          <Link href="/#contact" className="hover:text-white transition-colors">
            Contact
          </Link>
        </div>

        <Link
          href="#contact"
          className="text-xs font-medium bg-white text-black px-4 py-1.5 rounded-full hover:bg-neutral-200 transition-colors"
        >
          Let&apos;s Talk
        </Link>
      </div>
    </nav>
  );
}
