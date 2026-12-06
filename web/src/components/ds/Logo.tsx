import { tracerLogo } from "./trace-logo";

// Le mot « emovia », le o étiré en pilule. Le o porte data-o pour pouvoir le teinter ou l'animer.
export function Logo({ etirement, className = "em-logo" }: { etirement?: number; className?: string }) {
  const { viewBox, traces } = tracerLogo(etirement);
  return (
    <svg className={className} viewBox={viewBox} role="img" aria-label="Emovia">
      {traces.map((t) =>
        t.transform ? (
          <path key={t.n} fill="currentColor" transform={t.transform} d={t.d} />
        ) : (
          <path key={t.n} data-o fillRule="evenodd" fill="currentColor" d={t.d} />
        ),
      )}
    </svg>
  );
}
