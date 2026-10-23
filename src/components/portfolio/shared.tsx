import { Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { useEffect, type ReactNode } from "react";
import logoAsset from "@/assets/ultimate-visual-logo.png.asset.json";
import type { Category, Project } from "@/data/portfolio";
import { ProjectVideo } from "@/components/portfolio/project-video";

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
      <div className="relative z-10 px-5 pb-16 pt-32 md:px-10 md:pt-40">{children}</div>
      <SiteFooter />
    </main>
  );
}

export function SiteFooter({ onHome = false, id }: { onHome?: boolean; id?: string }) {
  const toTop = () => window.scrollTo({ top: 0, behavior: "smooth" });
  const menu = onHome ? (
    ([["Home", "#top"], ["Work", "#work"], ["Contact", "#contact"]] as const).map(([label, href]) => (
      <li key={href}><a href={href} className="footer-link">{label}</a></li>
    ))
  ) : (
    <>
      <li><Link to="/" className="footer-link">Home</Link></li>
      <li><Link to="/" hash="work" className="footer-link">Work</Link></li>
      <li><Link to="/" hash="contact" className="footer-link">Contact</Link></li>
    </>
  );
  return (
    <footer id={id} className="site-footer relative z-10 border-t border-border px-5 pb-8 pt-16 md:px-10">
      <div className="mx-auto max-w-7xl">
        <div className="max-w-xl">
          {onHome ? (
            <a href="#top" className="footer-brand inline-flex items-center gap-4" aria-label="Ultimate Visual, home">
              <img src={logoAsset.url} alt="" width={56} height={56} className="size-14 object-cover" />
              <span className="footer-wordmark">Ultimate Visual</span>
            </a>
          ) : (
            <Link to="/" className="footer-brand inline-flex items-center gap-4" aria-label="Ultimate Visual, home">
              <img src={logoAsset.url} alt="" width={56} height={56} className="size-14 object-cover" />
              <span className="footer-wordmark">Ultimate Visual</span>
            </Link>
          )}
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-muted-foreground">
            Turning imagination into cinematic motion — brand films, logo reveals and title sequences, one frame at a time.
          </p>
        </div>
        <div className="mt-12 flex flex-col gap-10 border-t border-border pt-10 sm:flex-row sm:items-start sm:justify-between">
          <nav aria-label="Footer menu">
            <p className="section-label">Menu</p>
            <ul className="mt-5 space-y-3 text-sm font-medium uppercase tracking-wide">{menu}</ul>
          </nav>
          <div className="sm:text-right">
            <p className="section-label">Connect</p>
            <ul className="mt-5 space-y-3 text-sm font-medium uppercase tracking-wide">
              <li><a className="footer-link" href="https://www.instagram.com/" target="_blank" rel="noreferrer">Instagram</a></li>
              <li><a className="footer-link" href="https://www.behance.net/" target="_blank" rel="noreferrer">Behance</a></li>
              <li><a className="footer-link" href="https://www.linkedin.com/" target="_blank" rel="noreferrer">LinkedIn</a></li>
            </ul>
            <a className="footer-link mt-6 inline-flex" href="mailto:hello@ultimatevisual.studio">hello@ultimatevisual.studio</a>
          </div>
        </div>
      </div>
      <div className="mx-auto mt-14 flex max-w-7xl flex-col gap-4 border-t border-border pt-6 font-mono text-xs uppercase text-muted-foreground md:flex-row md:items-center md:justify-between">
        <span>© 2026 Ultimate Visual. All rights reserved.</span>
        <button type="button" onClick={toTop} className="footer-link inline-flex items-center gap-2 font-mono text-xs uppercase">Back to top ↑</button>
      </div>
    </footer>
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
      </div>
      <div className="relative flex items-start justify-between gap-4 p-5">
        <div className="cat-info">
          <h3 className="text-2xl font-semibold">{category.title}</h3>
          <p className="cat-desc mt-2 text-sm text-muted-foreground">{category.description}</p>
        </div>
        <span className="grid size-11 shrink-0 place-items-center rounded-full border border-border transition-all duration-300 group-hover:rotate-45 group-hover:bg-primary group-hover:text-primary-foreground"><ArrowUpRight size={18} /></span>
      </div>
    </Link>
  );
}

export function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <article data-reveal className="proj-card reveal-up group" style={{ transitionDelay: `${(index % 3) * 90}ms` }}>
      <div className="proj-card-media">
        <ProjectVideo project={project} />
      </div>
      <div className="pt-4">
        <h3 className="text-xl font-semibold"><Link to="/work/$category/$project" params={{ category: project.categorySlug, project: project.slug }} className="hover:text-primary">{project.title}</Link></h3>
        <p className="mt-1 text-sm text-muted-foreground">{project.description}</p>
        {project.tags.length > 0 && <div className="mt-3 flex flex-wrap gap-2">{project.tags.map((t) => <span key={t} className="tag">{t}</span>)}</div>}
      </div>
    </article>
  );
}
