/** White geometric columns that sweep up over the screen between sections (CSS scroll-driven). */
const CAPS: (React.CSSProperties | null)[] = [
  { borderRadius: "9999px 9999px 0 0" },
  { clipPath: "polygon(50% 0, 100% 100%, 0 100%)" },
  { transform: "translateY(50%) rotate(45deg) scale(.72)" },
  null,
  { borderRadius: "9999px 9999px 0 0" },
  { clipPath: "polygon(0 0, 100% 100%, 0 100%)" },
];
const CLS = ["", "b", "c", "b", "", "c"];

export default function Curtain() {
  return (
    <div className="curtain" aria-hidden="true">
      <div className="curtain-panel">
        {CAPS.map((cap, i) => (
          <div key={i} className={`col ${CLS[i]}`} style={{ left: `calc(${i} * 100% / 6 - 1px)`, width: "calc(100% / 6 + 2px)" }}>
            {cap && <div className="cap" style={cap} />}
            {(i === 1 || i === 4) && (
              <div style={{ position: "absolute", top: "28%", left: "50%", width: 18, height: 18, marginLeft: -9, background: "var(--ink)" }} />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
