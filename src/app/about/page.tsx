import Timeline from "@/components/Timeline";
import Reveal from "@/components/Reveal";

export default function AboutPage() {
  return (
    <main style={{ padding: "3rem 2rem", maxWidth: "800px" }}>
      <Reveal>
        <blockquote
          style={{
            fontFamily: "var(--font-display), sans-serif",
            fontSize: "clamp(1.5rem, 4vw, 2.2rem)",
            fontWeight: 700,
            lineHeight: 1.3,
            marginBottom: "2rem",
            borderLeft: "3px solid var(--color-violet)",
            paddingLeft: "1.25rem",
          }}
        >
          &ldquo;I build because waiting for permission always felt slower than
          just shipping.&rdquo;
        </blockquote>
      </Reveal>

      <Reveal>
        <p style={{ lineHeight: 1.7, opacity: 0.85, marginBottom: "3rem" }}>
          I&apos;m a first-year Computer Science student at the University of
          Lagos — but &ldquo;student&rdquo; undersells what&apos;s actually
          been happening. Since I started, I&apos;ve been building: fintech
          infrastructure, marketplaces, cleantech ventures, and agritech
          platforms, often solo, always fast. I lead within CISA at the
          faculty level, and I&apos;ve been shaped by fellowships like Lotus
          Africa, ATF Africa, and BRIDGE Network. My path is backend engineer
          first, internships next, and — eventually — a serial venture builder
          creating technology solutions for African problems.
        </p>
      </Reveal>

      <Reveal>
        <h2
          style={{
            fontFamily: "var(--font-display), sans-serif",
            fontSize: "1.5rem",
            marginBottom: "1.5rem",
          }}
        >
          Milestones
        </h2>
        <Timeline />
      </Reveal>
    </main>
  );
}