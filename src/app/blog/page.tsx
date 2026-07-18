export default function BlogPage() {
  return (
    <main style={{ padding: "3rem 2rem", maxWidth: "800px" }}>
      <h1
        style={{
          fontFamily: "var(--font-display), sans-serif",
          fontSize: "2rem",
          marginBottom: "0.75rem",
        }}
      >
        Writing
      </h1>
      <p style={{ opacity: 0.75, marginBottom: "3rem" }}>
        Notes on building, shipping, and everything in between.
      </p>

      <div
        style={{
          background: "var(--glass-fill)",
          border: "1px solid var(--glass-border)",
          borderRadius: "16px",
          padding: "2.5rem",
          textAlign: "center",
        }}
      >
        <p
          style={{
            fontFamily: "var(--font-mono), monospace",
            fontSize: "0.85rem",
            color: "var(--color-teal)",
            marginBottom: "0.5rem",
          }}
        >
          COMING SOON
        </p>
        <p style={{ opacity: 0.8 }}>First post is on the way.</p>
      </div>
    </main>
  );
}