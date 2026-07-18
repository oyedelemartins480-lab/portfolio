import ContactForm from "@/components/ContactForm";
import Reveal from "@/components/Reveal";

export default function ContactPage() {
  return (
    <main style={{ padding: "3rem 2rem", maxWidth: "800px" }}>
      <Reveal>
        <h1
          style={{
            fontFamily: "var(--font-display), sans-serif",
            fontSize: "clamp(2rem, 5vw, 3rem)",
            marginBottom: "0.75rem",
          }}
        >
          Let&apos;s build something
        </h1>
        <p style={{ opacity: 0.75, marginBottom: "2.5rem" }}>
          Reach out directly, or send a message below.
        </p>
        <ContactForm />
      </Reveal>
    </main>
  );
}