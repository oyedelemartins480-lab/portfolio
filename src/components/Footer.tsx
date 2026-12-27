"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import ContactForm from "./ContactForm";
import { LINKS } from "@/data/site";

export default function Footer() {
  const home = usePathname() === "/";
  return (
    <footer id="contact" className="foot sheet">
      <div className="wrap">
        {home ? (
          <div className="foot-main">
            <div>
              <h2 className="big">Hiring an intern for 2027?</h2>
              <p className="foot-lead">I&apos;m looking for a backend, fintech or security team from June 2027. Your message lands straight in my inbox.</p>
            </div>
            <ContactForm />
          </div>
        ) : (
          <div className="foot-cta">
            <p className="big">Hiring an intern for 2027?</p>
            <div className="row">
              <Link href="/#contact" className="btn btn-light">Write to me</Link>
              <a href={LINKS.cv} className="btn btn-ghost">Download CV</a>
            </div>
          </div>
        )}
        <div className="foot-end">
          <img src="/img/mars-logo.webp" alt="MARS" loading="lazy" decoding="async" width={1400} height={407} />
          <ul>
            <li><a href={`mailto:${LINKS.email}`}>{LINKS.email}</a></li>
            <li><a href={LINKS.github} rel="me">GitHub</a></li>
            <li><a href={LINKS.linkedin} rel="me">LinkedIn</a></li>
            <li><a href={LINKS.x} rel="me">X</a></li>
            <li><a href={LINKS.instagram} rel="me">Instagram</a></li>
          </ul>
          <p>© 2026 Martins Oyedele. Built in Lagos.</p>
        </div>
      </div>
    </footer>
  );
}
