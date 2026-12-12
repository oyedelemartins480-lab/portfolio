/**
 * Scene change between sections, driven by scroll (CSS only, no JS).
 * Small circles, triangles and squares drift in from below, lock together into a
 * full mosaic that covers the screen as the next section lands, then shatter into
 * shards that fly up and fade. 84 tiles: 12x7 on desktop, 8x9 on tablet, 6x12 on phones.
 */

const TILES = 84;

// Small seeded random, so server and client render the same tiles.
function rng(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

export default function Curtain({ seed = 7 }: { seed?: number }) {
  const r = rng(seed);
  const tiles = Array.from({ length: TILES }, (_, i) => {
    const shape = ["c", "t", "s"][Math.floor(r() * 3)];
    const ink = r() < 0.04;
    const j = (r() - 0.5) * 6; // stagger, in % of the scroll range
    return {
      key: i,
      cls: `tile ${shape}${ink ? " ink" : ""}`,
      style: {
        "--sx": `${Math.round((r() - 0.5) * 60)}vw`,
        "--sy": `${Math.round(40 + r() * 70)}vh`,
        "--sr": `${Math.round((r() - 0.5) * 300)}deg`,
        "--ex": `${Math.round((r() - 0.5) * 70)}vw`,
        "--ey": `${Math.round(-50 - r() * 80)}vh`,
        "--er": `${Math.round((r() - 0.5) * 420)}deg`,
        animationRange: `cover ${(30 + j).toFixed(1)}% cover ${(70 + j).toFixed(1)}%`,
      } as React.CSSProperties,
    };
  });

  return (
    <div className="curtain" aria-hidden="true">
      <div className="curtain-panel">
        {tiles.map((t) => (
          <span key={t.key} className={t.cls} style={t.style} />
        ))}
      </div>
    </div>
  );
}
