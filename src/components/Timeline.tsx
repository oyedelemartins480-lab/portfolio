type Milestone = {
  label: string;
  detail: string;
};

const milestones: Milestone[] = [
  { label: "Lotus Africa Fellowship", detail: "Selected fellow." },
  { label: "ATF Africa Fellowship", detail: "Selected fellow." },
  { label: "BRIDGE Network Fellowship", detail: "Selected fellow." },
];

export default function Timeline() {
  return (
    <div style={{ maxWidth: "600px" }}>
      {milestones.map((m, i) => (
        <div
          key={m.label}
          style={{
            display: "flex",
            gap: "1rem",
            paddingBottom: "2rem",
            position: "relative",
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
            <div
              style={{
                width: "10px",
                height: "10px",
                borderRadius: "50%",
                background: "var(--color-violet)",
                flexShrink: 0,
              }}
            />
            {i !== milestones.length - 1 && (
              <div
                style={{
                  width: "1px",
                  flexGrow: 1,
                  background: "var(--glass-border)",
                  marginTop: "0.25rem",
                }}
              />
            )}
          </div>
          <div>
            <h4 style={{ fontFamily: "var(--font-display), sans-serif", marginBottom: "0.25rem" }}>
              {m.label}
            </h4>
            <p style={{ opacity: 0.75, fontSize: "0.95rem" }}>{m.detail}</p>
          </div>
        </div>
      ))}
    </div>
  );
}