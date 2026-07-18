export default function Footer() {
  return (
    <footer
      style={{
        padding: "2rem",
        borderTop: "1px solid var(--glass-border)",
        textAlign: "center",
        fontFamily: "var(--font-mono), monospace",
        fontSize: "0.85rem",
        color: "var(--color-bone)",
        opacity: 0.6,
      }}
    >
      © {new Date().getFullYear()} Martins. Built with Next.js.
    </footer>
  );
}