import { Link } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { useState } from "react";

import { profile } from "@/data/projects";

const nav = [
  { label: "Projects", hash: "projects" },
  { label: "Experience", hash: "experience" },
  { label: "Skills", hash: "skills" },
  { label: "Contact", hash: "contact" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-background/90 backdrop-blur">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:rounded-md focus:bg-primary focus:px-3 focus:py-2 focus:text-primary-foreground"
      >
        Skip to content
      </a>
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        <Link to="/" className="flex items-baseline gap-2" aria-label="Nada Murad, home">
          <span className="font-display text-xl font-semibold text-primary">{profile.displayName}</span>
          <span className="hidden text-xs font-semibold uppercase tracking-[0.18em] text-accent sm:inline">
            SEO Specialist
          </span>
        </Link>
        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex items-center gap-8 text-sm font-medium">
            {nav.map((item) => (
              <li key={item.hash}>
                <Link to="/" hash={item.hash} className="text-foreground/80 transition-colors hover:text-accent">
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <a
                href={profile.cv}
                download
                className="rounded-full bg-primary px-4 py-2 text-primary-foreground transition-colors hover:bg-navy-deep"
              >
                Download CV
              </a>
            </li>
          </ul>
        </nav>
        <button
          type="button"
          className="rounded-md p-2 text-primary md:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="size-6" /> : <Menu className="size-6" />}
        </button>
      </div>
      {open && (
        <nav id="mobile-nav" aria-label="Mobile" className="border-t border-border bg-background md:hidden">
          <ul className="mx-auto flex max-w-6xl flex-col px-5 py-3 text-base font-medium">
            {nav.map((item) => (
              <li key={item.hash}>
                <Link to="/" hash={item.hash} className="block py-3" onClick={() => setOpen(false)}>
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <a href={profile.cv} download className="block py-3 text-accent">
                Download CV
              </a>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
