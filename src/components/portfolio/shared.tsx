import { Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { useEffect, type ReactNode } from "react";
import logoAsset from "@/assets/ultimate-visual-logo.png.asset.json";
import type { Category, Project } from "@/data/portfolio";
import { getProjects } from "@/data/portfolio";

export function useReveal(dep?: unknown) {
  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    const io = new IntersectionObserver((entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add("is-visible")), { threshold: 0.1 });
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [dep]);
}

export function Shapes() {
  return (
    <div className="geo-field" aria-hidden="true">
      <span className="geo geo-ring" /><span className="geo geo-circle" /><span className="geo geo-square" /><span className="geo geo-tri" /><span className="geo geo-line" />
    </div>
  );
}

export function SubHeader() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4 md:px-8 md:pt-6">
      <nav className="mx-auto flex max-w-7xl items-center justify-between rounded-full border border-border bg-nav/90 px-3 py-2 shadow-nav backdrop-blur-xl md:px-4">
        <Link to="/" className="flex items-center gap-2.5 font-semibold uppercase" aria-label="Ultimate Visual, home">
          <img src={logoAsset.url} alt="" width={40} height={40} className="size-10 object-cover" />
          <span className="hidden sm:inline">Ultimate Visual</span>
        </Link>
        <div className="flex items-center gap-6 text-xs font-semibold uppercase">
          <Link className="nav-link" to="/">Home</Link>
          <Link className="nav-link" to="/" hash="work">Work</Link>
          <Link className="nav-link hidden sm:inline" to="/" hash="contact">Contact</Link>
        </div>
      </nav>
    </header>
  );
}

export function PageShell({ children }: { children: ReactNode }) {
  return (
    <main className="page-enter relative isolate min-h-screen overflow-clip bg-background text-foreground">
      <Shapes />
      <SubHeader />
      <div className="relative z-10 px-5 pb-24 pt-32 md:px-10 md:pt-40">{children}</div>
    </main>
  );
}

export function BackLink({ to, params, label }: { to: string; params?: Record<string, string>; label: string }) {
  return (
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    <Link to={to as any} params={params as any} {...(to === "/" ? { hash: "work" } : {})} className="btn-sweep group inline-flex items-center gap-2 rounded-full border border-border px-4 py-2 font-mono text-xs uppercase">
      <ArrowLeft size={14} className="transition-transform group-hover:-translate-x-1" /> {label}
    </Link>
  );
}

const MASKS = ["circle", "hex", "tri", "rounded", "diamond", "arch", "slant"] as const;

export function CategoryCard({ category, index }: { category: Category; index: number }) {
  const count = getProjects(category.slug).length;
  const mask = MASKS[index % MASKS.length];
  return (
    <Link to="/work/$category" params={{ category: category.slug }} data-reveal className={`cat-card reveal-up group cat-v-${mask}`} style={{ transitionDelay: `${(index % 3) * 90}ms` }}>
      <div className="cat-stage">
        <span className="cat-back" aria-hidden="true" />
        <div className="cat-mask">
          <img src={category.cover} alt={`${category.title} cover`} loading="lazy" width={1408} height={1008} />
        </div>
        <span className="cat-outline" aria-hidden="true" />
        <span className="cat-orb cat-orb-a" aria-hidden="true" />
        <span className="cat-orb cat-orb-b" aria-hidden="true" />
        <span className="cat-bar" aria-hidden="true" />
        <span className="cat-num font-mono" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
      </div>
      <div className="relative flex items-start justify-between gap-4 p-5">
        <div className="cat-info">
          <p className="font-mono text-xs text-primary">{count} projects</p>
          <h3 className="mt-2 text-2xl font-semibold">{category.title}</h3>
          <p className="cat-desc mt-2 text-sm text-muted-foreground">{category.description}</p>
        </div>
        <span className="grid size-11 shrink-0 place-items-center rounded-full border border-border transition-all duration-300 group-hover:rotate-45 group-hover:bg-primary group-hover:text-primary-foreground"><ArrowUpRight size={18} /></span>
      </div>
    </Link>
  );
}

export function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <Link to="/work/$category/$project" params={{ category: project.categorySlug, project: project.slug }} data-reveal className="proj-card reveal-up group" style={{ transitionDelay: `${(index % 3) * 90}ms` }}>
      <div className="proj-card-media">
        <img src={project.thumbnail} alt={`${project.title} thumbnail`} loading="lazy" width={1408} height={1008} />
        <span className="proj-play" aria-hidden="true">▶</span>
        {project.concept && <span className="absolute left-3 top-3 rounded-full bg-background/80 px-3 py-1 font-mono text-[10px] uppercase">Concept</span>}
      </div>
      <div className="pt-4">
        <h3 className="text-xl font-semibold">{project.title}</h3>
        <p className="mt-1 text-sm text-muted-foreground">{project.description}</p>
        <div className="mt-3 flex flex-wrap gap-2">{project.tags.map((t) => <span key={t} className="tag">{t}</span>)}</div>
      </div>
    </Link>
  );
}
