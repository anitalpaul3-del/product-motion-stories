import { createFileRoute, notFound } from "@tanstack/react-router";
import { getCategory, getProjects } from "@/data/portfolio";
import { BackLink, PageShell, ProjectCard, useReveal } from "@/components/portfolio/shared";

export const Route = createFileRoute("/work/$category/")({
  loader: ({ params }) => {
    const category = getCategory(params.category);
    if (!category) throw notFound();
    return { category, projects: getProjects(category.slug) };
  },
  head: ({ loaderData }) => {
    const t = loaderData ? `${loaderData.category.title} — Ultimate Visual` : "Not found — Ultimate Visual";
    const d = loaderData?.category.description ?? "Category not found.";
    return { meta: [{ title: t }, { name: "description", content: d }, { property: "og:title", content: t }, { property: "og:description", content: d }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] };
  },
  notFoundComponent: () => <PageShell><h1 className="text-4xl font-semibold">Category not found</h1><div className="mt-6"><BackLink to="/" label="All work" /></div></PageShell>,
  component: CategoryPage,
});

function CategoryPage() {
  const { category, projects } = Route.useLoaderData();
  useReveal(category.slug);
  return (
    <PageShell>
      <div className="mx-auto max-w-7xl">
        <BackLink to="/" label="All categories" />
        <p className="section-label mt-10">Category / {projects.length} projects</p>
        <h1 data-reveal className="reveal-mask mt-4 text-5xl font-semibold leading-[0.95] md:text-8xl">{category.title}</h1>
        <p className="mt-6 max-w-xl text-lg text-muted-foreground">{category.description}</p>
        <div className="mt-16 grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((p, i) => <ProjectCard key={p.slug} project={p} index={i} />)}
        </div>
      </div>
    </PageShell>
  );
}
