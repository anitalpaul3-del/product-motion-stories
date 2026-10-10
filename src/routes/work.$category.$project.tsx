import { createFileRoute, notFound } from "@tanstack/react-router";
import { getCategory, getProject, getProjects } from "@/data/portfolio";
import { BackLink, PageShell, ProjectCard, useReveal } from "@/components/portfolio/shared";

export const Route = createFileRoute("/work/$category/$project")({
  loader: ({ params }) => {
    const category = getCategory(params.category);
    const project = getProject(params.category, params.project);
    if (!category || !project) throw notFound();
    const related = getProjects(category.slug).filter((p) => p.slug !== project.slug).slice(0, 3);
    return { category, project, related };
  },
  head: ({ loaderData }) => {
    const t = loaderData ? `${loaderData.project.title} — Ultimate Visual` : "Not found — Ultimate Visual";
    const d = loaderData?.project.description ?? "Project not found.";
    return { meta: [{ title: t }, { name: "description", content: d }, { property: "og:title", content: t }, { property: "og:description", content: d }, { property: "og:type", content: "article" }, { name: "twitter:card", content: "summary_large_image" }] };
  },
  notFoundComponent: () => <PageShell><h1 className="text-4xl font-semibold">Project not found</h1><div className="mt-6"><BackLink to="/" label="All work" /></div></PageShell>,
  component: ProjectPage,
});

function ProjectPage() {
  const { category, project, related } = Route.useLoaderData();
  useReveal(project.slug);
  return (
    <PageShell>
      <article key={project.slug} className="mx-auto max-w-7xl">
        <BackLink to="/work/$category" params={{ category: category.slug }} label={category.title} />
        <div className="mt-10 flex flex-wrap items-center gap-3">
          <span className="section-label">{category.title} · {project.year}</span>
          {project.concept && <span className="tag">Concept project</span>}
        </div>
        <h1 className="mt-4 text-5xl font-semibold leading-[0.95] md:text-8xl">{project.title}</h1>

        <div className="circle-reveal mt-12 overflow-hidden rounded-2xl border border-border bg-secondary">
          {project.video ? (
            <video className="aspect-video w-full" src={project.video} poster={project.thumbnail} controls playsInline preload="metadata" />
          ) : (
            <div className="relative">
              <video className="aspect-video w-full object-cover" poster={project.thumbnail} controls preload="none" aria-label={`${project.title} video (coming soon)`} />
              <span className="pointer-events-none absolute bottom-16 left-4 rounded-full bg-background/80 px-3 py-1 font-mono text-[10px] uppercase">Video coming soon</span>
            </div>
          )}
        </div>

        <div className="mt-16 grid gap-12 md:grid-cols-12">
          <div data-reveal className="reveal-up md:col-span-7">
            <p className="section-label">Overview</p>
            <p className="mt-4 text-2xl leading-snug md:text-3xl">{project.overview}</p>
            <p className="section-label mt-12">Creative approach</p>
            <p className="mt-4 leading-8 text-muted-foreground">{project.approach}</p>
          </div>
          <aside data-reveal className="reveal-up space-y-10 md:col-span-4 md:col-start-9">
            <div><p className="section-label">Techniques</p><ul className="mt-4 space-y-2">{project.techniques.map((t) => <li key={t} className="border-b border-border pb-2">{t}</li>)}</ul></div>
            <div><p className="section-label">Software</p><div className="mt-4 flex flex-wrap gap-2">{project.software.map((s) => <span key={s} className="tag">{s}</span>)}</div></div>
            <div><p className="section-label">Tags</p><div className="mt-4 flex flex-wrap gap-2">{project.tags.map((s) => <span key={s} className="tag">{s}</span>)}</div></div>
          </aside>
        </div>

        <section className="mt-28 border-t border-border pt-10">
          <h2 className="text-3xl font-semibold md:text-5xl">Related projects</h2>
          <div className="mt-10 grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((p, i) => <ProjectCard key={p.slug} project={p} index={i} />)}
          </div>
        </section>
      </article>
    </PageShell>
  );
}
