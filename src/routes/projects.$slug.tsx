import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, ArrowDownRight, ArrowUpRight, CalendarRange, ChevronDown, Database } from "lucide-react";

import { EvidenceFigure } from "@/components/site/EvidenceFigure";
import { MetricGrid } from "@/components/site/MetricGrid";
import { getProject, projectsByClicks } from "@/data/projects";

export const Route = createFileRoute("/projects/$slug")({
  loader: ({ params }) => {
    const project = getProject(params.slug);
    if (!project) throw notFound();
    return { slug: project.slug };
  },
  head: ({ loaderData }) => {
    const project = loaderData ? getProject(loaderData.slug) : undefined;
    if (!project) {
      return { meta: [{ title: "Project not found | Nada Murad" }, { name: "robots", content: "noindex" }] };
    }
    const path = `/projects/${project.slug}`;
    return {
      meta: [
        { title: project.seoTitle },
        { name: "description", content: project.seoDescription },
        { property: "og:title", content: project.seoTitle },
        { property: "og:description", content: project.seoDescription },
        { property: "og:type", content: "article" },
        { property: "og:url", content: path },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:title", content: project.seoTitle },
        { name: "twitter:description", content: project.seoDescription },
      ],
      links: [{ rel: "canonical", href: path }],
    };
  },
  component: CaseStudy,
  notFoundComponent: ProjectNotFound,
  errorComponent: ProjectNotFound,
});

function ProjectNotFound() {
  return (
    <div className="mx-auto max-w-3xl px-5 py-24 text-center">
      <h1 className="text-4xl font-semibold text-primary">Case study not found</h1>
      <p className="mt-3 text-muted-foreground">This project doesn’t exist or has moved.</p>
      <Link to="/" hash="projects" className="mt-6 inline-flex rounded-full bg-primary px-5 py-2.5 font-semibold text-primary-foreground">
        See all projects
      </Link>
    </div>
  );
}

function CaseStudy() {
  const { slug } = Route.useLoaderData();
  const project = getProject(slug);
  if (!project) return <ProjectNotFound />;

  const index = projectsByClicks.findIndex((p) => p.slug === project.slug);
  const prev = index > 0 ? projectsByClicks[index - 1] : undefined;
  const next = projectsByClicks[index + 1];

  return (
    <article>
      <header className="border-b border-border">
        <div className="mx-auto max-w-6xl px-5 pb-12 pt-10 sm:px-8 md:pb-16">
          <Link to="/" hash="projects" className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-accent">
            <ArrowLeft className="size-4" aria-hidden /> All projects
          </Link>
          <p className="mt-8 text-sm font-semibold uppercase tracking-[0.2em] text-accent">
            Case study {String(index + 1).padStart(2, "0")} · {project.category}
          </p>
          <h1 className="mt-4 max-w-4xl text-4xl font-semibold leading-tight text-primary sm:text-5xl lg:text-6xl">
            {project.headline}
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-foreground/80">{project.context}</p>
          <dl className="mt-8 grid gap-4 text-sm sm:grid-cols-3">
            <div>
              <dt className="font-semibold uppercase tracking-wide text-muted-foreground">Website</dt>
              <dd className="mt-1">
                <a href={project.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 font-medium text-accent hover:underline">
                  {project.domain} <ArrowUpRight className="size-3.5" aria-hidden />
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              </dd>
            </div>
            <div>
              <dt className="flex items-center gap-1.5 font-semibold uppercase tracking-wide text-muted-foreground">
                <Database className="size-3.5" aria-hidden /> Source
              </dt>
              <dd className="mt-1 text-foreground/85">{project.source}</dd>
            </div>
            <div>
              <dt className="flex items-center gap-1.5 font-semibold uppercase tracking-wide text-muted-foreground">
                <CalendarRange className="size-3.5" aria-hidden /> Reporting window
              </dt>
              <dd className="mt-1 text-foreground/85">{project.reportingWindow}</dd>
            </div>
          </dl>
        </div>
      </header>

      <div className="mx-auto max-w-6xl space-y-16 px-5 py-14 sm:px-8">
        <section aria-labelledby="role" className="grid gap-6 md:grid-cols-[220px_1fr]">
          <h2 id="role" className="text-2xl font-semibold text-primary">
            My Role &amp; SEO Work
          </h2>
          <ul className="grid gap-3 sm:grid-cols-2">
            {project.roleBullets.map((b) => (
              <li key={b} className="flex gap-3 rounded-xl border border-border bg-card p-4 leading-relaxed text-foreground/85">
                <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-accent" aria-hidden />
                {b}
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="overall">
          <h2 id="overall" className="text-3xl font-semibold text-primary">
            Search Performance
          </h2>
          <p className="mt-2 text-sm text-muted-foreground">{project.reportingWindow} · Google Search Console</p>
          <div className="mt-6">
            <MetricGrid metrics={project.metrics} />
          </div>
          {project.mainEvidence && (
            <div className="mt-8">
              <h3 id="evidence" className="text-xl font-semibold text-primary">
                Google Search Console Evidence
              </h3>
              <p className="mt-1 text-sm text-muted-foreground">Original main report screenshot. Select it to open a larger view.</p>
              <div className="mt-4">
                <EvidenceFigure evidence={project.mainEvidence} priority />
              </div>
            </div>
          )}
          <section aria-labelledby="report" className="mt-10 grid gap-6 md:grid-cols-[220px_1fr]">
            <h3 id="report" className="text-2xl font-semibold text-primary">
              What the Report Shows
            </h3>
            <ul className="space-y-4 text-foreground/85">
              {project.reportNotes.map((n) => (
                <li key={n} className="flex gap-3 leading-relaxed">
                  <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-accent" aria-hidden />
                  {n}
                </li>
              ))}
            </ul>
          </section>
        </section>

        {project.queries && (
          <section aria-labelledby="queries">
            <h2 id="queries" className="text-3xl font-semibold text-primary">
              {project.queries.title}
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-muted-foreground">{project.queries.note}</p>
            <div className="mt-6 overflow-x-auto rounded-xl border border-border bg-card">
              <table className="w-full min-w-[480px] text-left text-sm">
                <caption className="sr-only">
                  {project.queries.title} for {project.name}, {project.reportingWindow}
                </caption>
                <thead className="bg-secondary text-xs uppercase tracking-wide text-muted-foreground">
                  <tr>
                    <th scope="col" className="px-4 py-3 font-semibold">Search query</th>
                    <th scope="col" className="px-4 py-3 text-right font-semibold">Clicks</th>
                    <th scope="col" className="px-4 py-3 text-right font-semibold">Impressions</th>
                  </tr>
                </thead>
                <tbody>
                  {project.queries.rows.map((r) => (
                    <tr key={r.query} className={`border-t border-border ${r.tag === "non-branded" ? "bg-accent-soft/60" : ""}`}>
                      <th scope="row" className="px-4 py-3 font-medium text-foreground">
                        <span className="flex flex-wrap items-center gap-2">
                          {r.query}
                          {r.tag === "branded" && (
                            <span className="rounded-full bg-primary px-2 py-0.5 text-[11px] font-semibold text-primary-foreground">Branded</span>
                          )}
                          {r.tag === "non-branded" && (
                            <span className="rounded-full bg-accent px-2 py-0.5 text-[11px] font-semibold text-accent-foreground">Non-branded</span>
                          )}
                        </span>
                      </th>
                      <td className="px-4 py-3 text-right tabular-nums">{r.clicks}</td>
                      <td className="px-4 py-3 text-right tabular-nums">{r.impressions}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-3 text-sm text-muted-foreground">
              “sinai compass” is the brand name. Highlighted rows such as “hiking in sinai” and “mount sinai tours” are examples of
              relevant non-branded visibility.
            </p>
            {project.queries.evidence && (
              <div className="mt-8">
                <EvidenceFigure evidence={project.queries.evidence} />
              </div>
            )}
          </section>
        )}

        {project.comparison && (
          <section aria-labelledby="comparison" className="rounded-2xl border border-accent/30 bg-accent-soft p-6 sm:p-8">
            <h2 id="comparison" className="text-2xl font-semibold text-primary">
              {project.comparison.title}
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-foreground/75">{project.comparison.note}</p>
            <dl className="mt-6 grid gap-4 sm:grid-cols-2">
              {project.comparison.items.map((item) => (
                <div key={item.label} className="rounded-xl bg-card p-5">
                  <dt className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">{item.label}</dt>
                  <dd className="mt-1 flex flex-wrap items-baseline gap-3">
                    <span className="font-display text-4xl font-semibold text-primary">{item.value}</span>
                    <span
                      className={`inline-flex items-center gap-1 text-sm font-semibold ${
                        item.direction === "up" ? "text-success" : "text-destructive"
                      }`}
                    >
                      {item.direction === "up" ? <ArrowUpRight className="size-4" aria-hidden /> : <ArrowDownRight className="size-4" aria-hidden />}
                      {item.change}
                    </span>
                  </dd>
                </div>
              ))}
            </dl>
            {project.comparison.evidence && (
              <div className="mt-6">
                <EvidenceFigure evidence={project.comparison.evidence} />
              </div>
            )}
          </section>
        )}

        {project.supporting && (
          <details className="group rounded-2xl border border-border bg-card">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-6 text-2xl font-semibold text-primary [&::-webkit-details-marker]:hidden">
              <span className="font-display">{project.supporting.title}</span>
              <ChevronDown className="size-6 shrink-0 transition-transform group-open:rotate-180" aria-hidden />
            </summary>
            <div className="grid gap-6 border-t border-border p-6 lg:grid-cols-2">
              {project.supporting.items.map((e) => (
                <EvidenceFigure key={e.src} evidence={e} />
              ))}
            </div>
          </details>
        )}

        <nav aria-label="More case studies" className="grid gap-4 border-t border-border pt-10 sm:grid-cols-2">
          {prev ? (
            <Link to="/projects/$slug" params={{ slug: prev.slug }} className="rounded-xl border border-border bg-card p-5 hover:border-accent">
              <span className="flex items-center gap-1 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                <ArrowLeft className="size-3.5" aria-hidden /> Previous
              </span>
              <span className="mt-1 block font-display text-xl font-semibold text-primary">{prev.name}</span>
              <span className="text-sm text-muted-foreground">{prev.metrics.clicks} clicks</span>
            </Link>
          ) : (
            <span />
          )}
          {next && (
            <Link to="/projects/$slug" params={{ slug: next.slug }} className="rounded-xl border border-border bg-card p-5 text-right hover:border-accent">
              <span className="flex items-center justify-end gap-1 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                Next <ArrowRight className="size-3.5" aria-hidden />
              </span>
              <span className="mt-1 block font-display text-xl font-semibold text-primary">{next.name}</span>
              <span className="text-sm text-muted-foreground">{next.metrics.clicks} clicks</span>
            </Link>
          )}
        </nav>
      </div>
    </article>
  );
}
