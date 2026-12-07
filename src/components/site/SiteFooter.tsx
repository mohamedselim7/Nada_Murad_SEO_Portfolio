import { profile } from "@/data/projects";

export function SiteFooter() {
  return (
    <footer className="border-t border-white/10 bg-navy-deep text-primary-foreground/80">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-5 py-8 text-sm sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <p>
          © {new Date().getFullYear()} {profile.fullName} · {profile.role}
        </p>
        <p className="flex gap-5">
          <a className="hover:text-primary-foreground" href={`mailto:${profile.email}`}>
            Email
          </a>
          <a className="hover:text-primary-foreground" href={profile.linkedin} target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
          <a className="hover:text-primary-foreground" href={profile.cv} download>
            CV (PDF)
          </a>
        </p>
      </div>
    </footer>
  );
}
