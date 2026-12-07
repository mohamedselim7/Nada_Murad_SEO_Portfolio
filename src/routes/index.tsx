import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight, Download, Linkedin, Mail } from "lucide-react";

import { EvidenceFigure } from "@/components/site/EvidenceFigure";
import { ProjectCard } from "@/components/site/ProjectCard";
import { clientResults, profile, projectsByClicks } from "@/data/projects";

const TITLE = "Nada Murad | SEO Specialist Portfolio";
const DESCRIPTION =
  "SEO Specialist portfolio of Nada Murad: on-page, technical and local SEO for travel and e-commerce websites, with Google Search Console performance data.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESCRIPTION },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: Index,
});

const experience = [
  {
    role: "SEO Specialist",
    company: "Axis",
    period: "6 months · Present",
    points: [
      "SEO planning, keyword research and mapping, competitor analysis, and on-page improvements across service, product, category, and blog pages.",
      "Technical checks, search performance monitoring, and Google Business Profile optimization.",
    ],
    note: "WordPress, custom-developed and English-language websites for the Egyptian, Saudi, and Spanish markets.",
  },
  {
    role: "SEO Specialist",
    company: "Wameed Digital Marketing",
    period: "1 year",
    points: [
      "Keyword research and on-page SEO for e-commerce and service websites, with work on content structure and internal linking.",
      "Indexing follow-up and performance monitoring in Google Search Console and GA4.",
    ],
  },
];

const skills = [
  { title: "Research & strategy", body: "Competitor analysis, keyword research and mapping, and search intent" },
  { title: "On-page SEO", body: "Content optimization, SEO titles and meta descriptions, headings, and internal linking" },
  { title: "Technical SEO", body: "Technical audits, crawlability, indexing, broken links, and redirects" },
  { title: "Off-page SEO", body: "Backlink research and off-page SEO" },
  { title: "Local SEO", body: "Local SEO and Google Business Profile optimization" },
  { title: "Reporting", body: "Search performance monitoring and reporting" },
];

const tools = [
  "Google Search Console",
  "GA4",
  "Google Tag Manager",
  "Semrush",
  "Ahrefs",
  "Google Keyword Planner",
  "Rank Math",
  "WordPress",
  "Custom CMS platforms",
  "Salla",
  "Zid",
];

function Index() {
  const [lead, ...rest] = projectsByClicks;
  return (
    <>
      <section className="relative overflow-hidden border-b border-border">
        <div className="mx-auto grid max-w-6xl gap-12 px-5 py-16 sm:px-8 md:py-24 lg:grid-cols-[1.25fr_1fr] lg:items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">
              {profile.role} · {profile.focus}
            </p>
            <h1 className="mt-5 text-5xl font-semibold leading-[1.05] text-primary sm:text-6xl lg:text-7xl">
              SEO work backed by search data.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-foreground/80">
              I’m Nada Murad, an SEO Specialist with hands-on experience across the website SEO process. My work covers
              competitor research, keyword planning, content and on-page optimization, technical fixes, and performance
              monitoring. Explore selected travel and e-commerce projects with evidence from Google Search Console.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 font-semibold text-primary-foreground transition-colors hover:bg-navy-deep"
              >
                Explore SEO Projects <ArrowRight className="size-4" aria-hidden />
              </a>
              <a
                href={profile.cv}
                download
                className="inline-flex items-center gap-2 rounded-full border border-primary/25 bg-card px-6 py-3 font-semibold text-primary transition-colors hover:border-accent hover:text-accent"
              >
                <Download className="size-4" aria-hidden /> Download CV
              </a>
            </div>
          </div>
          <aside aria-label="Portfolio at a glance" className="rounded-2xl bg-primary p-7 text-primary-foreground shadow-xl sm:p-9">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary-foreground/60">Documented in Search Console</p>
            <dl className="mt-6 space-y-5">
              {projectsByClicks.map((p) => (
                <div key={p.slug} className="grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-4 border-b border-white/10 pb-4 last:border-0 last:pb-0">
                  <dt className="min-w-0">
                    <span className="block truncate font-medium">{p.name}</span>
                    <span className="block truncate text-xs text-primary-foreground/60">{p.reportingWindow}</span>
                  </dt>
                  <dd className="text-right">
                    <span className="font-display text-3xl font-semibold">{p.metrics.clicks}</span>
                    <span className="block text-xs text-primary-foreground/60">clicks</span>
                  </dd>
                </div>
              ))}
            </dl>
          </aside>
        </div>
      </section>

      <section id="projects" className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
        <SectionHeading eyebrow="Projects" title="Selected SEO projects" />
        <p className="mt-4 max-w-2xl text-foreground/75">
          Ordered by total clicks in each project’s main Search Console snapshot. Reporting windows differ between projects,
          so each card shows its own.
        </p>
        <div className="mt-10 grid gap-6">
          {lead && <ProjectCard project={lead} rank={1} featured />}
          <div className="grid gap-6 md:grid-cols-3">
            {rest.map((p, i) => (
              <ProjectCard key={p.slug} project={p} rank={i + 2} />
            ))}
          </div>
        </div>
      </section>

      <section id="experience" className="border-y border-border bg-secondary/60">
        <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
          <SectionHeading eyebrow="Experience" title="Where I’ve done the work" />
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {experience.map((job) => (
              <article key={job.company} className="rounded-2xl border border-border bg-card p-7">
                <p className="text-sm font-medium text-accent">{job.period}</p>
                <h3 className="mt-2 text-2xl font-semibold text-primary">
                  {job.role} — {job.company}
                </h3>
                <ul className="mt-5 space-y-3 text-foreground/80">
                  {job.points.map((pt) => (
                    <li key={pt} className="flex gap-3">
                      <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-accent" aria-hidden />
                      {pt}
                    </li>
                  ))}
                </ul>
                {job.note && <p className="mt-5 text-sm text-muted-foreground">{job.note}</p>}
              </article>
            ))}
          </div>

          <div className="mt-16">
            <h3 className="text-2xl font-semibold text-primary sm:text-3xl">Selected Client Results</h3>
            <p className="mt-2 max-w-2xl text-foreground/75">
              Google Search Console reports from client websites I’ve worked on. Click any screenshot to view it larger.
            </p>
            <div className="mt-8 grid gap-6 lg:grid-cols-2">
              {clientResults.map((r) => (
                <article key={r.client} className="min-w-0 rounded-2xl border border-border bg-card p-4 sm:p-5">
                  <div className="mb-4 flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 px-1">
                    <h4 className="text-xl font-semibold text-primary">{r.client}</h4>
                    <p className="text-sm text-muted-foreground">{r.domain}</p>
                  </div>
                  <EvidenceFigure evidence={r.evidence} />
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="skills" className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
        <SectionHeading eyebrow="Skills" title="Core SEO skills" />
        <div className="mt-10 grid gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
          {skills.map((s) => (
            <div key={s.title} className="bg-card p-6">
              <h3 className="text-xl font-semibold text-primary">{s.title}</h3>
              <p className="mt-2 text-foreground/75">{s.body}</p>
            </div>
          ))}
          <div className="bg-accent-soft p-6">
            <h3 className="text-xl font-semibold text-primary">Markets</h3>
            <p className="mt-2 text-foreground/75">Egyptian, Saudi, and Spanish markets, plus English-language websites.</p>
          </div>
        </div>
        <h3 className="mt-14 text-2xl font-semibold text-primary">Tools and platforms</h3>
        <ul className="mt-5 flex flex-wrap gap-2.5">
          {tools.map((t) => (
            <li key={t} className="rounded-full border border-border bg-card px-4 py-2 text-sm font-medium text-foreground/85">
              {t}
            </li>
          ))}
        </ul>
      </section>

      <section id="contact" className="bg-primary text-primary-foreground">
        <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary-foreground/60">Contact</p>
          <h2 className="mt-3 max-w-2xl text-4xl font-semibold sm:text-5xl">Hiring for SEO? Let’s talk.</h2>
          <p className="mt-4 max-w-xl text-primary-foreground/75">
            Reach me by email or LinkedIn, or download my CV for the full background.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={`mailto:${profile.email}`} className="inline-flex items-center gap-2 rounded-full bg-primary-foreground px-6 py-3 font-semibold text-primary hover:bg-accent-soft">
              <Mail className="size-4" aria-hidden /> {profile.email}
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/30 px-6 py-3 font-semibold hover:border-white"
            >
              <Linkedin className="size-4" aria-hidden /> LinkedIn
              <span className="sr-only">(opens in a new tab)</span>
            </a>
            <a href={profile.cv} download className="inline-flex items-center gap-2 rounded-full border border-white/30 px-6 py-3 font-semibold hover:border-white">
              <Download className="size-4" aria-hidden /> Download CV
            </a>
          </div>
        </div>
      </section>
    </>
  );
}

function SectionHeading({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <div>
      <p className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">{eyebrow}</p>
      <h2 className="mt-3 text-4xl font-semibold text-primary sm:text-5xl">{title}</h2>
    </div>
  );
}
