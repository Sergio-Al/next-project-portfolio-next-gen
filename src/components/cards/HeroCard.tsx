import CardSpotlight from "@/components/CardSpotlight";

export default function HeroCard() {
  return (
    <CardSpotlight className="group col-span-1 md:col-span-2 lg:col-span-2 row-span-2 bg-neutral-900/40 border border-white/10 rounded-3xl p-8 flex flex-col justify-between hover:border-white/20 transition-colors duration-500">
      <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 to-blue-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

      <div>
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/10 bg-white/5 backdrop-blur-sm mb-6">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
          </span>
          <span className="text-[10px] font-medium uppercase tracking-wider text-neutral-300">
            Available for hire
          </span>
        </div>
        <h1 className="text-4xl md:text-5xl font-medium tracking-tight text-white mb-4 leading-[1.1]">
          Full Stack <br />
          <span className="text-neutral-500">Engineering.</span>
        </h1>
        <p className="text-sm text-neutral-400 max-w-sm leading-relaxed">
          Crafting scalable web applications with Next.js and high-fidelity 3D
          interactions. Focused on performance, accessibility, and pixel-perfect
          design.
        </p>
      </div>

      <div className="flex gap-4 mt-8">
        <button className="bg-neutral-100 text-black px-5 py-2.5 rounded-lg text-xs font-medium hover:bg-white transition-transform active:scale-95">
          View Projects
        </button>
        <button className="px-5 py-2.5 rounded-lg text-xs font-medium text-white border border-white/10 hover:bg-white/5 transition-colors">
          Copy Email
        </button>
      </div>
    </CardSpotlight>
  );
}
