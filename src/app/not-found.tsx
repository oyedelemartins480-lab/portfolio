import Link from "next/link";

export default function NotFound() {
  return (
    <section className="wrap section" style={{ minHeight: "60vh", display: "flex", flexDirection: "column", justifyContent: "center", gap: 20 }}>
      <p className="label">404</p>
      <h1 className="h-xl">Page not found.</h1>
      <p className="lede" style={{ margin: 0 }}>That page doesn&apos;t exist, or it moved when the site was rebuilt.</p>
      <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
        <Link href="/" className="btn btn-p">Go home</Link>
        <Link href="/work" className="btn btn-s">See my work</Link>
      </div>
    </section>
  );
}
