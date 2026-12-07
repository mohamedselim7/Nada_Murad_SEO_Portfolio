import { Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, CalendarRange, Maximize2 } from "lucide-react";
import { useRef } from "react";

import { EvidenceDialog } from "@/components/site/EvidenceFigure";

import type { Project } from "@/data/projects";

export function ProjectCard({ project, rank, featured = false }: { project: Project; rank: number; featured?: boolean }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const shot = project.mainEvidence;
  return (
    <article
      className={`flex h-full flex-col rounded-2xl border border-border bg-card p-6 shadow-sm transition-shadow hover:shadow-md ${
        featured ? "sm:p-8" : ""
      }`}
    >
      <div className="flex items-center justify-between gap-3">
        <span className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">
          {featured ? "Lead project" : `Project ${String(rank).padStart(2, "0")}`}
        </span>
        <span className="text-xs text-muted-foreground">{project.category}</span>
      </div>
      <h3 className={`mt-3 font-semibold text-primary ${featured ? "text-3xl sm:text-4xl" : "text-2xl"}`}>{project.name}</h3>
      <a
        href={project.url}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-1 inline-flex w-fit items-center gap-1 text-sm font-medium text-accent underline-offset-4 hover:underline"
      >
        {project.domain} <ArrowUpRight className="size-3.5" aria-hidden />
        <span className="sr-only">(opens in a new tab)</span>
      </a>
      {featured && <p className="mt-4 max-w-xl text-foreground/80">{project.summary}</p>}
      <dl className="mt-6 grid grid-cols-2 gap-4">
        <div>
          <dt className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Total clicks</dt>
          <dd className={`font-display font-semibold text-primary ${featured ? "text-5xl" : "text-3xl"}`}>{project.metrics.clicks}</dd>
        </div>
        <div>
          <dt className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Total impressions</dt>
          <dd className={`font-display font-semibold text-primary ${featured ? "text-5xl" : "text-3xl"}`}>{project.metrics.impressions}</dd>
        </div>
      </dl>
      <p className="mt-4 flex items-start gap-2 text-sm text-muted-foreground">
        <CalendarRange className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden />
        <span>
          <span className="sr-only">Reporting window: </span>
          {project.reportingWindow}
        </span>
      </p>
      {shot && (
        <button
          type="button"
          onClick={() => dialogRef.current?.showModal()}
          className="mt-5 block w-full cursor-zoom-in overflow-hidden rounded-lg border border-border bg-secondary/40 p-1.5"
          aria-label={`Open the Search Console screenshot for ${project.name}`}
        >
          <img src={shot.src} alt={shot.alt} width={shot.width} height={shot.height} loading="lazy" className="h-auto w-full rounded" />
        </button>
      )}
      <div className="mt-5 rounded-lg bg-accent-soft/70 p-4">
        <p className="text-xs font-semibold uppercase tracking-wide text-accent">My Contribution</p>
        <p className="mt-1 text-sm leading-relaxed text-foreground/85">{project.cardContribution}</p>
      </div>
      <div className="mt-auto flex flex-wrap gap-3 pt-6">
        {shot && (
          <button
            type="button"
            onClick={() => dialogRef.current?.showModal()}
            className="inline-flex items-center gap-2 rounded-full border border-primary/25 px-5 py-2.5 text-sm font-semibold text-primary transition-colors hover:border-accent hover:text-accent"
          >
            <Maximize2 className="size-4" aria-hidden /> View Search Console Screenshot
            <span className="sr-only">: {project.name}</span>
          </button>
        )}
        <Link
          to="/projects/$slug"
          params={{ slug: project.slug }}
          className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-navy-deep"
        >
          View Case Study <ArrowRight className="size-4" aria-hidden />
          <span className="sr-only">: {project.name}</span>
        </Link>
      </div>
      {shot && <EvidenceDialog ref={dialogRef} evidence={shot} />}
    </article>
  );
}
