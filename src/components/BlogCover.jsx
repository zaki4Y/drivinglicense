/* أغلفة المدونة: جرافيك CSS/SVG بألوان الهوية، بلا صور */

function GuideArt({ number }) {
  return (
    <div className="absolute inset-0 bg-navy">
      <div className="absolute inset-0 halftone text-paper opacity-40" />
      <svg viewBox="0 0 400 240" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 size-full" aria-hidden="true">
        <path
          d="M-20 215 C 80 165, 120 235, 190 150 S 270 95, 310 42 S 380 10, 430 0"
          fill="none"
          stroke="var(--color-lime)"
          strokeWidth="8"
          strokeDasharray="18 14"
          strokeLinecap="round"
        />
        <circle cx="310" cy="42" r="17" fill="var(--color-blue)" stroke="var(--color-paper)" strokeWidth="4" />
        <circle cx="310" cy="42" r="5" fill="var(--color-paper)" />
      </svg>
      <span className="absolute bottom-2 end-4 font-mono text-[clamp(64px,9vw,120px)] font-bold leading-none text-lime/90 tnum">
        {number}
      </span>
    </div>
  );
}

function CodeArt({ number }) {
  return (
    <div className="absolute inset-0 bg-ink">
      <div className="absolute inset-0 halftone text-paper opacity-30" />
      <div className="absolute inset-x-5 bottom-4 top-10 flex flex-col justify-center gap-2.5">
        {["A", "B", "C"].map((letter, i) => (
          <div
            key={letter}
            className={`flex items-center gap-3 border-2 px-3 py-2 ${
              i === 1 ? "border-lime bg-lime/10" : "border-paper/15"
            }`}
          >
            <span
              className={`grid size-6 shrink-0 place-items-center font-mono text-[11px] font-bold ${
                i === 1 ? "bg-lime text-ink" : "border border-paper/30 text-paper/60"
              }`}
            >
              {letter}
            </span>
            <span className={`h-2 rounded-full ${i === 1 ? "w-3/5 bg-lime/80" : "w-2/5 bg-paper/20"}`} />
          </div>
        ))}
      </div>
      <span className="absolute -bottom-4 end-3 font-mono text-[clamp(70px,10vw,120px)] font-bold leading-none text-lime/15 tnum">
        {number}
      </span>
    </div>
  );
}

function PrixArt({ number }) {
  return (
    <div className="absolute inset-0 bg-blue">
      <div className="hazard absolute inset-x-0 top-0 h-3.5 text-ink/60" />
      <div className="hazard absolute inset-x-0 bottom-0 h-3.5 text-ink/60" />
      <div className="absolute inset-0 grid place-items-center">
        <div className="sign-cut flex items-center gap-3 border-2 border-lime bg-navy/75 px-5 py-3 shadow-[6px_6px_0_0_var(--color-ink)]">
          <span className="font-mono text-[clamp(30px,4.6vw,52px)] font-bold leading-none text-lime">DH</span>
          <span className="h-8 w-[3px] bg-paper/30" />
          <span className="font-mono text-[clamp(30px,4.6vw,52px)] font-bold leading-none text-paper/75 tnum">{number}</span>
        </div>
      </div>
    </div>
  );
}

function DureeArt({ number }) {
  return (
    <div className="absolute inset-0 bg-navy">
      <div className="absolute inset-0 grain opacity-30 mix-blend-overlay" />
      <svg
        viewBox="0 0 200 200"
        className="absolute end-3 top-1/2 size-[66%] -translate-y-1/2 text-lime"
        fill="none"
        aria-hidden="true"
      >
        <circle cx="100" cy="100" r="82" stroke="currentColor" strokeOpacity=".22" strokeWidth="10" />
        <path d="M100 18 A82 82 0 0 1 172 138" stroke="currentColor" strokeWidth="10" strokeLinecap="round" />
        <path d="M100 52 V100 L132 118" stroke="var(--color-paper)" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <div className="absolute bottom-4 start-5 space-y-2">
        {[14, 10, 7].map((w) => (
          <span key={w} className="block h-1.5 rounded-full bg-lime/70" style={{ width: `${w * 5}px` }} />
        ))}
      </div>
      <span className="absolute bottom-2 start-4 font-mono text-[clamp(40px,6vw,72px)] font-bold leading-none text-paper/15 tnum">
        {number}
      </span>
    </div>
  );
}

function CategoriesArt({ number }) {
  return (
    <div className="absolute inset-0 bg-ink">
      <div className="absolute inset-0 grain opacity-30 mix-blend-overlay" />
      <div className="absolute inset-0 grid place-items-center pb-2 pt-4">
        <div className="flex items-end gap-1">
          <span className="-rotate-6 border-2 border-ink bg-lime px-3.5 py-1 font-mono text-[clamp(30px,4.6vw,52px)] font-black leading-none text-ink">
            A
          </span>
          <span className="translate-y-2 rotate-3 border-2 border-ink bg-paper px-3.5 py-2 font-mono text-[clamp(38px,5.6vw,62px)] font-black leading-none text-ink">
            B
          </span>
          <span className="-rotate-3 border-2 border-paper/30 bg-blue px-3.5 py-1 font-mono text-[clamp(30px,4.6vw,52px)] font-black leading-none text-paper">
            C
          </span>
        </div>
      </div>
      <span className="absolute bottom-2 end-4 font-mono text-[clamp(40px,6vw,72px)] font-bold leading-none text-lime/20 tnum">
        {number}
      </span>
    </div>
  );
}

function RattrapageArt({ number }) {
  return (
    <div className="absolute inset-0 bg-navy">
      <svg
        viewBox="0 0 200 200"
        className="absolute end-1 top-1/2 size-[68%] -translate-y-1/2 text-lime"
        fill="none"
        stroke="currentColor"
        strokeWidth="11"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M168 100a68 68 0 1 1-20-48" />
        <path d="M168 52v40h-40" />
      </svg>
      <span className="absolute bottom-3 start-4 font-mono text-[clamp(56px,8vw,104px)] font-bold leading-none text-paper/15 tnum">
        {number}
      </span>
      <div className="road-dashes absolute inset-x-0 bottom-0 h-1.5 opacity-70" />
    </div>
  );
}

const ART = {
  guide: GuideArt,
  code: CodeArt,
  prix: PrixArt,
  duree: DureeArt,
  categories: CategoriesArt,
  rattrapage: RattrapageArt,
};

export default function BlogCover({ post, number = "01", className = "aspect-[16/10]" }) {
  const Art = ART[post.cover] || GuideArt;
  return (
    <div aria-hidden="true" className={`relative overflow-hidden bg-navy ${className}`}>
      <div className="absolute inset-0 grain opacity-[.16] mix-blend-overlay" />
      <Art number={number} />
      <span className="absolute top-4 start-4 z-10 border border-paper/20 bg-ink/40 px-2 py-1 font-mono text-[9px] tracking-[0.2em] text-paper/60 backdrop-blur-sm">
        MARBOUH · BLOG / {number}
      </span>
    </div>
  );
}
