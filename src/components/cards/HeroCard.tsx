import CardSpotlight from "@/components/CardSpotlight";

export default function HeroCard() {
  return (
    <CardSpotlight className="group col-span-1 md:col-span-2 lg:col-span-2 row-span-2 theme-card border rounded-3xl p-8 flex flex-col justify-between transition-colors duration-300">
      <div className="absolute inset-0 bg-gradient-to-br from-[var(--accent-gradient-from)] to-[var(--accent-gradient-to)] opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

      <div>
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[var(--card-border)] bg-[var(--card-bg)] backdrop-blur-sm mb-6">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
          </span>
          <span className="text-[10px] font-medium uppercase tracking-wider text-[var(--text-secondary)]">
            Available for hire
          </span>
        </div>
        <h1 className="text-4xl md:text-5xl font-medium tracking-tight text-[var(--text-primary)] mb-4 leading-[1.1] transition-colors duration-300">
          Full Stack <br />
          <span className="text-[var(--text-muted)]">Engineering.</span>
        </h1>
        <p className="text-sm text-[var(--text-muted)] max-w-sm leading-relaxed transition-colors duration-300">
          Crafting scalable web applications with Next.js and high-fidelity 3D
          interactions. Focused on performance, accessibility, and pixel-perfect
          design.
        </p>
      </div>

      <div className="flex gap-4 mt-8">
        <button className="bg-[var(--text-primary)] text-[var(--background)] px-5 py-2.5 rounded-lg text-xs font-medium hover:opacity-80 transition-all duration-300 active:scale-95">
          View Projects
        </button>
        <button className="px-5 py-2.5 rounded-lg text-xs font-medium text-[var(--text-primary)] border border-[var(--card-border)] hover:bg-[var(--card-bg)] transition-colors duration-300">
          Copy Email
        </button>
      </div>
    </CardSpotlight>
  );
}
