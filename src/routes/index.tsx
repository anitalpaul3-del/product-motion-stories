import { createFileRoute } from "@tanstack/react-router";
import { ArrowDown, ArrowUpRight, Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import projectOrbit from "@/assets/project-orbit.jpg";
import projectPulse from "@/assets/project-pulse.jpg";
import projectFlux from "@/assets/project-flux.jpg";
import projectForm from "@/assets/project-form.jpg";
import logoAsset from "@/assets/ultimate-visual-logo.png.asset.json";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Ultimate Visual — Motion Graphics Designer" },
      {
        name: "description",
        content: "Ultimate Visual is a motion graphics studio creating cinematic title sequences, brand films, and expressive moving images.",
      },
      { property: "og:title", content: "Ultimate Visual — Motion Graphics Designer" },
      {
        property: "og:description",
        content: "Selected motion design, title sequences, and visual identities by Ultimate Visual.",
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
    <a href="#top" className="flex items-center gap-2.5 font-semibold uppercase" aria-label="Ultimate Visual, home">
      <img src={logoAsset.url} alt="" width={40} height={40} className="size-10 object-cover" />
      <span className="hidden sm:inline">Ultimate Visual</span>
    </a>
  );
}

type TrailPoint = { x: number; y: number; time: number; speed: number };

function FluidCursor() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context || !window.matchMedia("(pointer: fine)").matches || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    const pixelRatio = Math.min(window.devicePixelRatio || 1, 1.5);
    let targetX = width / 2;
    let targetY = height / 2;
    let cursorX = targetX;
    let cursorY = targetY;
    let previousX = targetX;
    let previousY = targetY;
    let cursorSpeed = 0;
    let cursorAngle = 0;
    let cursorActive = false;
    let frame = 0;
    const points: TrailPoint[] = [];
    const ripples: Array<{ x: number; y: number; time: number }> = [];
    const styles = window.getComputedStyle(document.documentElement);
    const liquidColor = styles.getPropertyValue("--primary").trim();
    const highlightColor = styles.getPropertyValue("--foreground").trim();

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.round(width * pixelRatio);
      canvas.height = Math.round(height * pixelRatio);
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
    };

    const move = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      targetX = event.clientX;
      targetY = event.clientY;
      cursorActive = true;
      const dx = targetX - previousX;
      const dy = targetY - previousY;
      if (Math.hypot(dx, dy) > 1) cursorAngle = Math.atan2(dy, dx);
      cursorSpeed = Math.min(Math.hypot(dx, dy), 40);
      if (Math.hypot(dx, dy) > 2) {
        const time = performance.now();
        points.push({ x: targetX, y: targetY, time, speed: cursorSpeed });
        if (Math.hypot(dx, dy) > 18) {
          ripples.push({ x: targetX, y: targetY, time });
          if (ripples.length > 10) ripples.shift();
        }
      }
      previousX = targetX;
      previousY = targetY;
      if (points.length > 36) points.splice(0, points.length - 36);
    };

    const ripple = (event: PointerEvent) => {
      if (event.pointerType !== "touch") ripples.push({ x: event.clientX, y: event.clientY, time: performance.now() });
    };

    const leave = () => { cursorActive = false; };

    const drawTrail = (trail: TrailPoint[]) => {
      const first = trail[0];
      const last = trail.at(-1);
      if (trail.length < 2 || !first || !last) return;
      context.beginPath();
      context.moveTo(first.x, first.y);
      for (let index = 1; index < trail.length - 1; index += 1) {
        const current = trail[index];
        const next = trail[index + 1];
        if (!current || !next) continue;
        context.quadraticCurveTo(current.x, current.y, (current.x + next.x) / 2, (current.y + next.y) / 2);
      }
      context.lineTo(last.x, last.y);
      context.lineCap = "round";
      context.lineJoin = "round";
      context.shadowColor = liquidColor;
      context.shadowBlur = 24;
      context.globalCompositeOperation = "lighter";
      context.strokeStyle = liquidColor;
      context.globalAlpha = 0.2;
      context.lineWidth = 34;
      context.stroke();
      context.globalAlpha = 0.48;
      context.lineWidth = 15;
      context.stroke();
      context.shadowBlur = 10;
      context.strokeStyle = highlightColor;
      context.globalAlpha = 0.58;
      context.lineWidth = 2;
      context.stroke();
      context.shadowBlur = 0;
    };

    const render = (now: number) => {
      context.clearRect(0, 0, width, height);
      cursorX += (targetX - cursorX) * 0.34;
      cursorY += (targetY - cursorY) * 0.34;
      cursorSpeed *= 0.88;

      const livePoints = points.filter((point) => now - point.time < 780);
      points.splice(0, points.length - livePoints.length);
      drawTrail(livePoints);

      context.globalCompositeOperation = "lighter";
      for (const point of livePoints) {
        const age = Math.max(0, (now - point.time) / 780);
        const radius = 4 + Math.min(point.speed * 0.22, 8) * (1 - age);
        const glow = context.createRadialGradient(point.x, point.y, 0, point.x, point.y, radius * 3.2);
        glow.addColorStop(0, liquidColor);
        glow.addColorStop(1, "transparent");
        context.globalAlpha = 0.26 * (1 - age);
        context.fillStyle = glow;
        context.beginPath();
        context.arc(point.x, point.y, radius * 3.2, 0, Math.PI * 2);
        context.fill();
      }

      for (let index = ripples.length - 1; index >= 0; index -= 1) {
        const currentRipple = ripples[index];
        if (!currentRipple) continue;
        const age = Math.max(0, (now - currentRipple.time) / 720);
        if (age >= 1) {
          ripples.splice(index, 1);
          continue;
        }
        const rippleX = 9 + age * 60;
        const rippleY = 5 + age * 35;
        context.beginPath();
        context.ellipse(currentRipple.x, currentRipple.y, rippleX, rippleY, cursorAngle, 0, Math.PI * 2);
        context.strokeStyle = liquidColor;
        context.globalAlpha = (1 - age) * 0.72;
        context.shadowColor = liquidColor;
        context.shadowBlur = 16;
        context.lineWidth = 3;
        context.stroke();
        context.beginPath();
        context.ellipse(currentRipple.x, currentRipple.y, rippleX * 0.66, rippleY * 0.66, cursorAngle, 0, Math.PI * 2);
        context.strokeStyle = highlightColor;
        context.globalAlpha = (1 - age) * 0.62;
        context.shadowBlur = 4;
        context.lineWidth = 1.5;
        context.stroke();
        context.shadowBlur = 0;
      }

      if (cursorActive) {
        context.save();
        context.translate(cursorX, cursorY);
        context.rotate(cursorAngle);
        const stretch = 1 + Math.min(cursorSpeed * 0.018, 0.48);
        context.scale(stretch, 1 / Math.sqrt(stretch));
        const blob = context.createRadialGradient(-3, -4, 0, 0, 0, 22);
        blob.addColorStop(0, highlightColor);
        blob.addColorStop(0.32, liquidColor);
        blob.addColorStop(1, "transparent");
        context.globalAlpha = 0.82;
        context.fillStyle = blob;
        context.beginPath();
        context.arc(0, 0, 22, 0, Math.PI * 2);
        context.fill();
        context.restore();
      }

      context.globalAlpha = 1;
      context.globalCompositeOperation = "source-over";
      frame = window.requestAnimationFrame(render);
    };

    resize();
    frame = window.requestAnimationFrame(render);
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerdown", ripple, { passive: true });
    window.addEventListener("pointerleave", leave);
    window.addEventListener("resize", resize, { passive: true });

    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerdown", ripple);
      window.removeEventListener("pointerleave", leave);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return <canvas ref={canvasRef} className="fluid-cursor" aria-hidden="true" />;
}

function Portfolio() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const elements = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => entry.isIntersecting && entry.target.classList.add("is-visible")),
      { threshold: 0.12 },
    );
    elements.forEach((element) => observer.observe(element));

    const onScroll = () => {
      document.documentElement.style.setProperty("--scroll-y", `${window.scrollY}px`);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <main id="top" className="relative isolate overflow-clip bg-background text-foreground">
      <div className="ambient-brand" aria-hidden="true">
        <svg width="0" height="0" className="absolute">
          <filter id="glass-wave">
            <feTurbulence type="fractalNoise" baseFrequency="0.008 0.018" numOctaves="2" seed="3">
              <animate attributeName="baseFrequency" dur="14s" values="0.008 0.018;0.012 0.026;0.008 0.018" repeatCount="indefinite" />
            </feTurbulence>
            <feDisplacementMap in="SourceGraphic" scale="28" />
          </filter>
        </svg>
        <div className="ambient-logo-motion">
          <img src={logoAsset.url} alt="" width={1254} height={1254} className="ambient-logo" />
          <div className="ambient-glass" />
        </div>
      </div>
      <div className="portfolio-content">
      <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4 md:px-8 md:pt-6">
        <nav className="mx-auto flex max-w-7xl items-center justify-between rounded-full border border-border bg-nav/90 px-3 py-2 shadow-nav backdrop-blur-xl md:px-4">
          <Wordmark />
          <div className="hidden items-center gap-8 text-xs font-semibold uppercase md:flex">
            <a className="nav-link" href="#top">Home</a>
            <a className="nav-link" href="#work">Work</a>
            <a className="nav-link" href="#about">About</a>
            <a className="nav-link" href="#contact">Contact</a>
          </div>
          <a href="#contact" className="cta-glow hidden rounded-full bg-primary px-5 py-3 text-xs font-bold uppercase text-primary-foreground md:block">
            Start a project
          </a>
          <Button variant="ghost" size="icon" className="grid size-10 place-items-center rounded-full border border-border md:hidden" onClick={() => setMenuOpen((open) => !open)} aria-label={menuOpen ? "Close menu" : "Open menu"} aria-expanded={menuOpen}>
            {menuOpen ? <X size={18} /> : <Menu size={18} />}
          </Button>
        </nav>
        {menuOpen && (
          <div className="mx-auto mt-2 flex max-w-7xl flex-col gap-1 rounded-2xl border border-border bg-nav p-3 text-lg font-semibold shadow-nav md:hidden">
            {[["Home", "#top"], ["Work", "#work"], ["About", "#about"], ["Contact", "#contact"]].map(([label, href]) => (
              <a key={href} href={href} className="rounded-xl px-4 py-3 hover:bg-accent" onClick={() => setMenuOpen(false)}>{label}</a>
            ))}
          </div>
        )}
      </header>

      <section className="hero-stage relative min-h-[100svh] overflow-hidden px-5 pb-8 pt-28 md:px-10 md:pb-10 md:pt-32">
        <div className="hero-scan" aria-hidden="true" />
        <div className="hero-noise" aria-hidden="true" />
        <div className="hero-bg-logo" aria-hidden="true">
          <img src={logoAsset.url} alt="" width={1254} height={1254} />
        </div>
        <div className="hero-foreground relative z-10 mx-auto flex min-h-[calc(100svh-9rem)] max-w-7xl flex-col justify-between">
          <div className="flex items-center justify-between font-mono text-[10px] uppercase text-muted-foreground md:text-xs">
            <span className="hero-meta">Motion graphics designer</span><span className="hero-meta">Showreel / 2026</span>
          </div>
          <div className="hero-lockup relative mx-auto w-full max-w-5xl">
            <div className="hero-logo-halo" aria-hidden="true" />
            <div className="hero-logo-slices" aria-label="Ultimate Visual">
              <div className="logo-slice logo-slice-one"><img src={logoAsset.url} alt="" width={1254} height={1254} /></div>
              <div className="logo-slice logo-slice-two"><img src={logoAsset.url} alt="" width={1254} height={1254} /></div>
              <div className="logo-slice logo-slice-three"><img src={logoAsset.url} alt="" width={1254} height={1254} /></div>
              <img className="hero-logo-base" src={logoAsset.url} alt="Ultimate Visual — Motion Graphics Designer" width={1254} height={1254} />
            </div>
            <div className="hero-crosshair hero-crosshair-left" aria-hidden="true" /><div className="hero-crosshair hero-crosshair-right" aria-hidden="true" />
          </div>
          <div className="flex items-end justify-between gap-6">
            <p className="hero-copy max-w-sm text-base leading-relaxed text-muted-foreground md:text-lg">Turning imagination into cinematic motion, one frame at a time.</p>
            <a href="#work" className="group flex shrink-0 items-center gap-3 text-xs font-semibold uppercase">Explore work<span className="grid size-11 place-items-center rounded-full border border-border transition-colors group-hover:bg-primary group-hover:text-primary-foreground"><ArrowDown size={17} /></span></a>
          </div>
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
          <div data-reveal="mask" className="reveal-mask mb-14 flex items-end justify-between border-b border-border pb-6 md:mb-20">
            <div>
              <p className="section-label">01 / Selected work</p>
              <h2 className="mt-4 text-4xl font-semibold md:text-6xl">Frames that move.</h2>
            </div>
            <span className="hidden font-mono text-xs text-muted-foreground md:block">2024—2026</span>
          </div>
          <div className="grid gap-x-6 gap-y-16 md:grid-cols-12 md:gap-y-24">
            {projects.map((project) => (
              <article data-reveal="stagger" key={project.title} className={`project reveal-up group ${project.className}`}>
                <a href="#contact" aria-label={`Ask about ${project.title}`}>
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
        <div data-reveal="fade" className="reveal-up mx-auto grid max-w-7xl gap-16 md:grid-cols-12">
          <div className="md:col-span-4">
            <p className="section-label">02 / About</p>
            <div className="brand-emblem mt-10 aspect-square max-w-sm overflow-hidden border border-border">
              <img src={logoAsset.url} alt="Ultimate Visual logo" width={1254} height={1254} loading="lazy" className="h-full w-full object-cover" />
            </div>
          </div>
          <div className="md:col-span-8">
            <p className="max-w-4xl text-4xl font-medium leading-[1.08] md:text-6xl">
              I turn ideas into <span className="text-primary">images you can feel.</span> Working where design, rhythm and technology collide.
            </p>
            <div className="mt-16 grid gap-10 border-t border-border pt-8 sm:grid-cols-2">
              <div><p className="font-mono text-xs uppercase text-muted-foreground">Capabilities</p><p className="mt-4 leading-8">Creative direction<br />2D &amp; 3D motion<br />Title design<br />Brand films</p></div>
              <div><p className="font-mono text-xs uppercase text-muted-foreground">Approach</p><p className="mt-4 leading-8">Concept first<br />Frame by frame<br />Sound in sync<br />Detail obsessed</p></div>
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="relative overflow-hidden px-5 py-28 md:px-10 md:py-44">
        <div className="contact-beam" aria-hidden="true" />
        <div data-reveal="fade" className="reveal-up relative z-10 mx-auto max-w-7xl">
          <p className="section-label">03 / Get in touch</p>
          <h2 className="mt-8 max-w-5xl text-6xl font-semibold leading-[0.9] md:text-8xl lg:text-9xl">Have a story<br />to set in <span className="text-primary">motion?</span></h2>
          <a href="mailto:hello@ultimatevisual.studio" className="contact-link mt-14 inline-flex items-center gap-4 border-b border-primary pb-2 text-xl font-medium md:text-3xl">
            hello@ultimatevisual.studio <ArrowUpRight />
          </a>
          <footer className="mt-28 flex flex-col justify-between gap-6 border-t border-border pt-6 font-mono text-xs uppercase text-muted-foreground md:flex-row">
            <span>© 2026 Ultimate Visual</span>
            <div className="flex gap-6"><a className="hover:text-foreground" href="https://www.instagram.com/" target="_blank" rel="noreferrer">Instagram</a><a className="hover:text-foreground" href="https://www.behance.net/" target="_blank" rel="noreferrer">Behance</a><a className="hover:text-foreground" href="https://www.linkedin.com/" target="_blank" rel="noreferrer">LinkedIn</a></div>
            <a className="hover:text-foreground" href="#top">Back to top ↑</a>
          </footer>
        </div>
      </section>
      </div>
      <FluidCursor />
    </main>
  );
}