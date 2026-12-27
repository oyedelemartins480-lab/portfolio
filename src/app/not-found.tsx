import Link from "next/link";

export default function NotFound() {
  return (
    <section className="wrap page">
      <h1 className="big">Page not found</h1>
      <p className="page-lead">That page doesn&apos;t exist, or it moved when the site was rebuilt.</p>
      <div className="row" style={{ marginTop: 32 }}>
        <Link href="/" className="btn btn-dark">Go home</Link>
        <Link href="/work" className="btn btn-outline">See my work</Link>
      </div>
    </section>
  );
}
