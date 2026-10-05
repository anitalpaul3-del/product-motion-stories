import { createFileRoute } from "@tanstack/react-router";
import { ArrowDown, ArrowUpRight, Menu, X } from "lucide-react";
import { useState } from "react";

import projectOrbit from "@/assets/project-orbit.jpg";
import projectPulse from "@/assets/project-pulse.jpg";
import projectFlux from "@/assets/project-flux.jpg";
import projectForm from "@/assets/project-form.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Jose Parker — Motion Graphics Designer" },
      {
        name: "description",
        content: "Portfolio of Jose Parker, an independent motion graphics designer creating title sequences, brand films, and expressive moving images.",
      },
      { property: "og:title", content: "Jose Parker — Motion Graphics Designer" },
      {
        property: "og:description",
        content: "Selected motion design, title sequences, and visual identities by Jose Parker.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Portfolio,
});

const projects = [
  {
    number: "01",
    title: "Orbit",
    type: "Brand film / 3D",
    year: "2026",
    image: projectOrbit,
    alt: "Transparent and acid-green glass ribbons intertwined on black",
    className: "md:col-span-7",
  },
  {
    number: "02",
    title: "Pulse",
    type: "Title sequence",
    year: "2025",
    image: projectPulse,
    alt: "Glossy red forms suspended in a cobalt architectural space",
    className: "md:col-span-5 md:mt-28",
  },
  {
    number: "03",
    title: "Liquid Signal",
    type: "Art direction / CGI",
    year: "2025",
    image: projectFlux,
    alt: "Silver liquid fabric wrapped around a yellow luminous core",
    className: "md:col-span-5",
  },
  {
    number: "04",
    title: "New Dimensions",
    type: "Campaign / Motion",
    year: "2024",
    image: projectForm,
    alt: "Colorful glass geometry in a surreal studio landscape",
    className: "md:col-span-7 md:mt-28",
  },
];

function Wordmark() {
  return (
    <a href="#top" className="flex items-center gap-2.5 font-semibold" aria-label="Jose Parker, home">
      <span className="grid size-8 place-items-center rounded-full bg-primary text-xs font-bold text-primary-foreground">JP</span>
      <span>Jose Parker</span>
    </a>
  );
}

function Portfolio() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <main id="top" className="overflow-clip bg-background text-foreground">
      <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4 md:px-8 md:pt-6">
        <nav className="mx-auto flex max-w-7xl items-center justify-between rounded-full border border-border bg-nav/90 px-3 py-2 shadow-nav backdrop-blur-xl md:px-4">
          <Wordmark />
          <div className="hidden items-center gap-8 text-xs font-semibold uppercase md:flex">
            <a className="nav-link" href="#work">Work</a>
            <a className="nav-link" href="#about">About</a>
            <a className="nav-link" href="#contact">Contact</a>
          </div>
          <a href="mailto:hello@joseparker.studio" className="hidden rounded-full bg-primary px-5 py-3 text-xs font-bold uppercase text-primary-foreground transition-transform hover:scale-[1.03] md:block">
            Start a project
          </a>
          <button className="grid size-10 place-items-center rounded-full border border-border md:hidden" onClick={() => setMenuOpen((open) => !open)} aria-label={menuOpen ? "Close menu" : "Open menu"} aria-expanded={menuOpen}>
            {menuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </nav>
        {menuOpen && (
          <div className="mx-auto mt-2 flex max-w-7xl flex-col gap-1 rounded-2xl border border-border bg-nav p-3 text-lg font-semibold shadow-nav md:hidden">
            {[["Work", "#work"], ["About", "#about"], ["Contact", "#contact"]].map(([label, href]) => (
              <a key={href} href={href} className="rounded-xl px-4 py-3 hover:bg-accent" onClick={() => setMenuOpen(false)}>{label}</a>
            ))}
          </div>
        )}
      </header>

      <section className="hero-grid relative flex min-h-[94svh] flex-col justify-between px-5 pb-7 pt-32 md:px-10 md:pb-10 md:pt-40">
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          <div className="hero-orbit hero-orbit-one" />
          <div className="hero-orbit hero-orbit-two" />
          <div className="hero-disc"><span>PLAY</span><span>REEL</span></div>
        </div>
        <div className="relative z-10 mx-auto w-full max-w-7xl">
          <div className="mb-8 flex items-center gap-3 text-xs font-medium uppercase text-muted-foreground">
            <span className="status-dot" /> Available for select projects · 2026
          </div>
          <h1 className="hero-title max-w-6xl font-semibold uppercase leading-[0.84]">
            Motion with
            <span className="block text-primary">meaning.</span>
          </h1>
        </div>
        <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-col items-start justify-between gap-8 md:flex-row md:items-end">
          <p className="max-w-md text-lg leading-relaxed text-muted-foreground md:text-xl">
            Independent motion designer crafting expressive brand films, title sequences and kinetic worlds.
          </p>
          <a href="#work" className="group flex items-center gap-3 text-xs font-semibold uppercase">
            Selected work
            <span className="grid size-11 place-items-center rounded-full border border-border transition-colors group-hover:bg-primary group-hover:text-primary-foreground"><ArrowDown size={17} /></span>
          </a>
        </div>
      </section>

      <div className="marquee border-y border-border bg-primary py-3 text-primary-foreground" aria-hidden="true">
        <div className="marquee-track font-mono text-sm font-medium uppercase">
          {[0, 1].map((set) => (
            <div key={set} className="flex shrink-0 items-center gap-6 pr-6">
              <span>Art direction</span><i>✦</i><span>Motion design</span><i>✦</i><span>CGI</span><i>✦</i><span>Title sequences</span><i>✦</i><span>Visual identity</span><i>✦</i>
            </div>
          ))}
        </div>
      </div>

      <section id="work" className="px-5 py-24 md:px-10 md:py-36">
        <div className="mx-auto max-w-7xl">
          <div className="mb-14 flex items-end justify-between border-b border-border pb-6 md:mb-20">
            <div>
              <p className="section-label">01 / Selected work</p>
              <h2 className="mt-4 text-4xl font-semibold md:text-6xl">Frames that move.</h2>
            </div>
            <span className="hidden font-mono text-xs text-muted-foreground md:block">2024—2026</span>
          </div>
          <div className="grid gap-x-6 gap-y-16 md:grid-cols-12 md:gap-y-24">
            {projects.map((project) => (
              <article key={project.title} className={`project group ${project.className}`}>
                <a href={`mailto:hello@joseparker.studio?subject=${encodeURIComponent(`Project inquiry inspired by ${project.title}`)}`} aria-label={`Ask about ${project.title}`}>
                  <div className="project-image relative overflow-hidden bg-secondary">
                    <img src={project.image} alt={project.alt} width={1408} height={1008} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.035]" />
                    <span className="absolute right-4 top-4 grid size-12 translate-y-2 place-items-center rounded-full bg-primary text-primary-foreground opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100"><ArrowUpRight size={19} /></span>
                  </div>
                  <div className="mt-4 flex items-start justify-between gap-5 border-t border-border pt-4">
                    <div className="flex gap-4">
                      <span className="font-mono text-xs text-primary">{project.number}</span>
                      <div><h3 className="text-2xl font-semibold md:text-3xl">{project.title}</h3><p className="mt-1 text-sm text-muted-foreground">{project.type}</p></div>
                    </div>
                    <span className="font-mono text-xs text-muted-foreground">{project.year}</span>
                  </div>
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="about" className="border-y border-border bg-panel px-5 py-24 md:px-10 md:py-36">
        <div className="mx-auto grid max-w-7xl gap-16 md:grid-cols-12">
          <div className="md:col-span-4">
            <p className="section-label">02 / About</p>
            <div className="mt-10 aspect-square max-w-sm overflow-hidden rounded-full border border-border p-5">
              <div className="about-kinetic grid h-full w-full place-items-center rounded-full bg-primary text-center text-primary-foreground">
                <span className="text-6xl font-bold leading-none">J<br />P</span>
              </div>
            </div>
          </div>
          <div className="md:col-span-8">
            <p className="max-w-4xl text-4xl font-medium leading-[1.08] md:text-6xl">
              I turn ideas into <span className="text-primary">images you can feel.</span> Working where design, rhythm and technology collide.
            </p>
            <div className="mt-16 grid gap-10 border-t border-border pt-8 sm:grid-cols-2">
              <div><p className="font-mono text-xs uppercase text-muted-foreground">Capabilities</p><p className="mt-4 leading-8">Creative direction<br />2D &amp; 3D motion<br />Title design<br />Brand films</p></div>
              <div><p className="font-mono text-xs uppercase text-muted-foreground">Selected clients</p><p className="mt-4 leading-8">Nike · Spotify<br />Google · Adidas<br />A24 · Netflix<br />Independent studios</p></div>
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="relative overflow-hidden px-5 py-28 md:px-10 md:py-44">
        <div className="contact-ring" aria-hidden="true" />
        <div className="relative z-10 mx-auto max-w-7xl">
          <p className="section-label">03 / Get in touch</p>
          <h2 className="mt-8 max-w-5xl text-6xl font-semibold leading-[0.9] md:text-8xl lg:text-9xl">Have a story<br />to set in <span className="text-primary">motion?</span></h2>
          <a href="mailto:hello@joseparker.studio" className="mt-14 inline-flex items-center gap-4 border-b border-primary pb-2 text-xl font-medium md:text-3xl">
            hello@joseparker.studio <ArrowUpRight />
          </a>
          <footer className="mt-28 flex flex-col justify-between gap-6 border-t border-border pt-6 font-mono text-xs uppercase text-muted-foreground md:flex-row">
            <span>© 2026 Jose Parker</span>
            <div className="flex gap-6"><a className="hover:text-foreground" href="https://www.instagram.com/" target="_blank" rel="noreferrer">Instagram</a><a className="hover:text-foreground" href="https://www.behance.net/" target="_blank" rel="noreferrer">Behance</a><a className="hover:text-foreground" href="https://www.linkedin.com/" target="_blank" rel="noreferrer">LinkedIn</a></div>
            <a className="hover:text-foreground" href="#top">Back to top ↑</a>
          </footer>
        </div>
      </section>
    </main>
  );
}