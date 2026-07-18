import Link from "next/link";

export default function NotFound() {
  return (
    <main
      style={{
        minHeight: "70vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        textAlign: "center",
        padding: "2rem",
      }}
    >
      <p style={{ fontFamily: "var(--font-mono), monospace", color: "var(--color-teal)", marginBottom: "1rem" }}>
        404
      </p>
      <h1 style={{ fontFamily: "var(--font-display), sans-serif", fontSize: "2rem", marginBottom: "1rem" }}>
        This page wandered off.
      </h1>
      <Link href="/" style={{ color: "var(--color-violet)", textDecoration: "none" }}>
        ← Back home
      </Link>
    </main>
  );
}