import Image from "next/image";
import DigitalTwin from "@/components/DigitalTwin";
import {
  ArrowUpRight,
  BadgeCheck,
  Briefcase,
  Download,
  FolderKanban,
  GraduationCap,
  Mail,
  MapPin,
  User,
  Wrench,
} from "lucide-react";
import {
  certifications,
  education,
  experience,
  languages,
  profile,
  projects,
  skills,
  stats,
} from "@/lib/data";

const nav = [
  { label: "About", icon: User },
  { label: "Experience", icon: Briefcase },
  { label: "Projects", icon: FolderKanban },
  { label: "Skills", icon: Wrench },
  { label: "Certifications", icon: BadgeCheck },
  { label: "Education", icon: GraduationCap },
];

function LinkedInIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z" />
    </svg>
  );
}

function GitHubIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
    </svg>
  );
}

function Section({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} className="scroll-mt-8 border-t border-white/10 py-16 first:border-t-0 first:pt-0">
      <h2 className="mb-8 flex items-center gap-3 text-xs font-semibold tracking-[0.2em] text-sky-400 uppercase">
        <span className="h-px w-8 bg-sky-400" />
        {title}
      </h2>
      {children}
    </section>
  );
}

function Sidebar() {
  return (
    <aside className="relative overflow-hidden border-white/10 bg-ink text-slate-300 lg:fixed lg:inset-y-0 lg:left-0 lg:w-[400px] lg:border-r">
      <div className="pointer-events-none absolute -top-32 -right-32 size-96 rounded-full bg-accent/20 blur-3xl" />
      <div className="relative flex h-full flex-col px-8 py-12 [scrollbar-width:none] lg:overflow-y-auto lg:px-10 lg:py-10 lg:short:py-8">
        <div className="flex flex-col lg:short:flex-row lg:short:items-center lg:short:gap-5">
          <Image
            src="/profile.jpg"
            alt={`Portrait of ${profile.name}`}
            width={608}
            height={608}
            preload
            className="size-40 shrink-0 rounded-2xl object-cover shadow-2xl ring-1 ring-white/15 lg:short:size-24"
          />
          <div>
            <h1 className="mt-7 text-4xl font-semibold tracking-tight text-white lg:short:mt-0 lg:short:text-3xl">{profile.name}</h1>
            <p className="mt-2 text-lg font-medium text-sky-300 lg:short:mt-1 lg:short:text-base">{profile.title}</p>
            <p className="mt-1 text-sm text-slate-400">{profile.company}</p>
          </div>
        </div>
        <p className="mt-5 max-w-sm text-sm leading-relaxed text-slate-400">{profile.tagline}</p>

        <nav className="mt-9 hidden lg:block lg:short:mt-7" aria-label="Sections">
          <ul className="space-y-2.5">
            {nav.map(({ label, icon: Icon }) => (
              <li key={label}>
                <a
                  href={`#${label.toLowerCase()}`}
                  className="group flex items-center gap-3.5 text-xs font-semibold tracking-[0.2em] text-slate-500 uppercase transition-colors hover:text-white"
                >
                  <Icon className="size-4 text-slate-500 transition-colors group-hover:text-sky-300" />
                  <span className="transition-transform group-hover:translate-x-1">{label}</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="mt-10 space-y-5 lg:mt-auto lg:pt-10 lg:short:pt-8">
          <a
            href={profile.resume}
            download
            className="inline-flex items-center gap-2 rounded-lg bg-white px-4 py-2 text-sm font-semibold text-ink shadow-lg transition hover:bg-sky-100"
          >
            <Download className="size-4" />
            Download Resume
          </a>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm">
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 transition-colors hover:text-white">
              <LinkedInIcon className="size-4" />
              LinkedIn
            </a>
            <a href={`mailto:${profile.email}`} className="flex items-center gap-2 transition-colors hover:text-white">
              <Mail className="size-4" />
              Email
            </a>
            <a href={profile.github} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 transition-colors hover:text-white">
              <GitHubIcon className="size-4" />
              GitHub
            </a>
            <span className="flex items-center gap-2 text-slate-500">
              <MapPin className="size-4" />
              {profile.location}
            </span>
          </div>
        </div>
      </div>
    </aside>
  );
}

const card = "rounded-xl border border-white/10 bg-white/[0.04]";
const cardHover = "transition hover:-translate-y-0.5 hover:border-sky-400/40 hover:bg-white/[0.07] hover:shadow-2xl hover:shadow-black/30";

export default function Home() {
  return (
    <>
      <Sidebar />
      <main className="text-slate-300 lg:pl-[400px]">
        <div className="mx-auto max-w-3xl px-6 py-16 sm:px-10 lg:py-24">
          <Section id="about" title="About">
            <div className="space-y-5 text-lg leading-relaxed text-slate-300">
              {profile.summary.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <dl className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {stats.map((s) => (
                <div key={s.label} className={`${card} p-5`}>
                  <dt className="text-xs text-slate-400">{s.label}</dt>
                  <dd className="mt-1 text-2xl font-semibold tracking-tight text-white">{s.value}</dd>
                </div>
              ))}
            </dl>
          </Section>

          <Section id="experience" title="Experience">
            <ol className="space-y-12">
              {experience.map((job) => (
                <li key={job.company}>
                  <div className="flex items-center gap-4">
                    <Image
                      src={job.logo}
                      alt={`${job.company} logo`}
                      width={64}
                      height={64}
                      className="size-16 shrink-0 rounded-lg border border-white/10"
                    />
                    <div className="flex flex-1 flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                      <h3 className="text-xl font-semibold text-white">{job.company}</h3>
                      <span className="font-mono text-xs text-slate-400">{job.period}</span>
                    </div>
                  </div>
                  <ol className="mt-5 space-y-8 border-l border-white/15 pl-6">
                    {job.roles.map((role) => (
                      <li key={role.title} className="relative">
                        <span className="absolute top-1.5 -left-[29px] flex size-2.5">
                          <span className="absolute inline-flex size-full rounded-full bg-sky-400 opacity-75 motion-safe:animate-ping" />
                          <span className="relative inline-flex size-2.5 rounded-full bg-sky-400" />
                        </span>
                        <h4 className="font-medium text-white">{role.title}</h4>
                        <p className="mt-0.5 text-sm text-slate-400">
                          {role.period} · {role.location}
                        </p>
                        <ul className="mt-3 space-y-2 text-[15px] leading-relaxed">
                          {role.points.map((point) => (
                            <li key={point} className="flex gap-3">
                              <span className="mt-2.5 size-1 shrink-0 rounded-full bg-slate-500" />
                              {point}
                            </li>
                          ))}
                        </ul>
                      </li>
                    ))}
                  </ol>
                </li>
              ))}
            </ol>
          </Section>

          <Section id="projects" title="Projects">
            <div className="grid gap-6">
              {projects.map((project) => (
                <a
                  key={project.title}
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`group overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] ${cardHover}`}
                >
                  <div className="overflow-hidden border-b border-white/10">
                    <Image
                      src={project.image}
                      alt={`${project.title} screenshot`}
                      width={1440}
                      height={680}
                      className="h-auto w-full transition duration-500 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="flex items-center gap-2 text-lg font-semibold text-white">
                      {project.title}
                      <ArrowUpRight className="size-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-sky-400" />
                    </h3>
                    <p className="mt-2 leading-relaxed text-slate-300">{project.description}</p>
                    <ul className="mt-4 flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <li key={tag} className="rounded-full bg-sky-400/10 px-3 py-1 text-xs font-medium text-sky-300">
                          {tag}
                        </li>
                      ))}
                    </ul>
                  </div>
                </a>
              ))}
            </div>
          </Section>

          <Section id="skills" title="Skills">
            <div className="grid gap-8 sm:grid-cols-2">
              {skills.map((s) => (
                <div key={s.group}>
                  <h3 className="text-sm font-semibold text-white">{s.group}</h3>
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {s.items.map((item) => (
                      <li key={item} className="rounded-md border border-white/10 bg-white/[0.04] px-3 py-1.5 text-sm text-slate-200">
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <div className="mt-10">
              <h3 className="text-sm font-semibold text-white">Languages</h3>
              <ul className="mt-3 flex flex-wrap gap-x-8 gap-y-2 text-sm">
                {languages.map((l) => (
                  <li key={l.name}>
                    <span className="font-medium text-white">{l.name}</span> <span className="text-slate-400">— {l.level}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Section>

          <Section id="certifications" title="Certifications">
            <ul className="grid gap-4 sm:grid-cols-2">
              {certifications.map((c) => {
                const body = (
                  <>
                    <span className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-white p-2 shadow-sm">
                      <Image src={c.logo} alt={`${c.issuer} logo`} width={28} height={28} className="size-full object-contain" />
                    </span>
                    <div className="flex-1">
                      <h3 className="leading-snug font-medium text-white">{c.name}</h3>
                      <p className="mt-1 text-sm text-slate-400">
                        {c.issuer}
                        {c.year && ` · ${c.year}`}
                      </p>
                    </div>
                    {c.file && (
                      <ArrowUpRight className="size-4 shrink-0 text-slate-500 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-sky-400" />
                    )}
                  </>
                );
                const cardClass = `flex h-full gap-4 p-5 ${card}`;
                return (
                  <li key={c.name}>
                    {c.file ? (
                      <a
                        href={c.file}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`View ${c.name} certificate`}
                        className={`group ${cardClass} ${cardHover}`}
                      >
                        {body}
                      </a>
                    ) : (
                      <div className={cardClass}>{body}</div>
                    )}
                  </li>
                );
              })}
            </ul>
          </Section>

          <Section id="education" title="Education">
            <ul className="space-y-6">
              {education.map((e) => (
                <li key={e.school} className="flex gap-4">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-sky-400/10 text-sky-300">
                    <GraduationCap className="size-5" />
                  </span>
                  <div className="flex flex-1 flex-wrap items-baseline justify-between gap-x-4">
                    <div>
                      <h3 className="font-medium text-white">{e.school}</h3>
                      <p className="text-sm text-slate-400">{e.degree}</p>
                    </div>
                    <span className="font-mono text-xs text-slate-400">{e.period}</span>
                  </div>
                </li>
              ))}
            </ul>
          </Section>

          <footer className="border-t border-white/10 pt-8 text-sm text-slate-500">
            © 2026 {profile.name}. Built with Next.js and Tailwind CSS.
          </footer>
        </div>
      </main>
      <DigitalTwin />
    </>
  );
}
