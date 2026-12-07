import { Maximize2, X } from "lucide-react";
import { forwardRef, useRef } from "react";

import type { Evidence } from "@/data/projects";

/** Large, zoomable view of a screenshot. Native <dialog> closes on Escape. */
export const EvidenceDialog = forwardRef<HTMLDialogElement, { evidence: Evidence }>(function EvidenceDialog({ evidence }, ref) {
  const close = (el: HTMLDialogElement | null) => el?.close();
  return (
    <dialog
      ref={ref}
      className="m-auto max-h-[92vh] w-[min(96vw,1600px)] max-w-none rounded-xl bg-card p-0 backdrop:bg-navy-deep/80"
      onClick={(e) => {
        if (e.target === e.currentTarget) close(e.currentTarget);
      }}
      aria-label={evidence.caption}
    >
      <div className="flex items-center justify-between gap-4 border-b border-border px-4 py-3">
        <p className="text-sm font-medium text-foreground">{evidence.caption}</p>
        <button
          type="button"
          onClick={(e) => close(e.currentTarget.closest("dialog"))}
          className="rounded-md p-1.5 text-primary hover:bg-muted"
          aria-label="Close screenshot"
        >
          <X className="size-5" />
        </button>
      </div>
      <div className="overflow-auto">
        <img src={evidence.src} alt={evidence.alt} width={evidence.width} height={evidence.height} className="h-auto w-full min-w-[720px]" />
      </div>
    </dialog>
  );
});

export function EvidenceFigure({ evidence, priority = false }: { evidence: Evidence; priority?: boolean }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  return (
    <figure className="overflow-hidden rounded-xl border border-border bg-card shadow-sm">
      <button
        type="button"
        onClick={() => dialogRef.current?.showModal()}
        className="group relative block w-full cursor-zoom-in bg-secondary/40 p-2 sm:p-3"
        aria-label={`Expand screenshot: ${evidence.caption}`}
      >
        <img
          src={evidence.src}
          alt={evidence.alt}
          width={evidence.width}
          height={evidence.height}
          loading={priority ? "eager" : "lazy"}
          fetchPriority={priority ? "high" : "auto"}
          className="h-auto w-full rounded-md border border-border/60"
        />
        <span className="absolute right-4 top-4 inline-flex items-center gap-1 rounded-full bg-primary/90 px-3 py-1 text-xs font-semibold text-primary-foreground">
          <Maximize2 className="size-3.5" aria-hidden /> Expand
        </span>
      </button>
      <figcaption className="border-t border-border px-4 py-3 text-sm text-muted-foreground">{evidence.caption}</figcaption>
      <EvidenceDialog ref={dialogRef} evidence={evidence} />
    </figure>
  );
}
