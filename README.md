<div align="center">

<img src="docs/banner.svg" alt="Martins Oyedele portfolio" width="100%" />

**My personal site: the projects I've built, what I'm working on, and how to reach me.**

<p>
  <img src="https://img.shields.io/badge/Next.js-000000?style=for-the-badge&logo=nextdotjs&logoColor=white" alt="Next.js" />
  <img src="https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/GSAP-88CE02?style=for-the-badge&logo=greensock&logoColor=black" alt="GSAP" />
  <img src="https://img.shields.io/badge/Framer_Motion-0055FF?style=for-the-badge&logo=framer&logoColor=white" alt="Framer Motion" />
  <img src="https://img.shields.io/badge/Resend-000000?style=for-the-badge&logo=resend&logoColor=white" alt="Resend" />
</p>

</div>

<p align="center">
  <img src="docs/screenshots/home.png" alt="Portfolio hero: 'Building tech solutions for African problems.'" width="100%" />
</p>

## Highlights

- **Scroll-driven video hero:** an 80-frame image sequence drawn to a `<canvas>` and scrubbed with GSAP ScrollTrigger, so the portrait animates as you scroll without loading a video file
- **Interaction details:** scramble-text headline, magnetic buttons, a custom cursor and a canvas "neuron field" background
- **Data-driven project pages:** every project lives in `src/data/projects.ts` and gets its own route at `/projects/[slug]`
- **Working contact form:** a Next.js API route (`/api/contact`) sends messages straight to my inbox through Resend
- **Page transitions** with Framer Motion via `app/template.tsx`

<p align="center">
  <img src="docs/screenshots/projects.png" alt="Projects page listing AnchorPay, Truvend, ClearFlame and Arvest" width="100%" />
</p>

## Structure

```
src/
  app/
    page.tsx               home (hero, featured projects)
    about/  blog/  contact/
    projects/[slug]/       one page per project
    api/contact/route.ts   contact form → Resend
    template.tsx           page transitions
  components/              Hero, NeuronField, ScrambleText, MagneticButton,
                           CustomCursor, Timeline, ProjectCard, ContactForm…
  data/projects.ts         project content
public/hero-frames/        80-frame hero image sequence
```

## Run locally

```bash
git clone https://github.com/oyedelemartins480-lab/portfolio.git
cd portfolio
npm install
echo "RESEND_API_KEY=your-key" > .env.local   # only needed for the contact form
npm run dev
```

Open http://localhost:3000.

## Roadmap

- [ ] Write the full case study for each project
- [ ] First blog posts
- [ ] Deploy to a custom domain

---

<div align="center">

<a href="https://github.com/oyedelemartins480-lab">GitHub</a> ·
<a href="https://www.linkedin.com/in/martins-oyedele-047762268">LinkedIn</a> ·
<a href="mailto:oyedelemartins65@gmail.com">Email</a>

<img src="docs/footer.svg" width="100%" alt="" />

</div>
