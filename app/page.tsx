import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Section } from "@/components/ui/Section";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import Image from "next/image";
import { SocialLinks } from "@/components/ui/SocialLinks";
import { Timeline } from "@/components/ui/Timeline";
import {
  certifications,
  education,
  experiences,
  extracurricular,
  languages,
  profile,
  projects,
  recentProjects,
  skillCategories
} from "@/lib/profile";
import GalleryCarousel from "@/components/ui/GalleryCarousel";

const basePath = process.env.GITHUB_ACTIONS === "true" ? "/saimbahaeddine-portfolio" : "";

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar basePath={basePath} />

      <main id="hero" className="flex-1">
        <section className="border-b border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950">
          <div className="section-container grid items-center gap-8 pt-10 md:grid-cols-[3fr_2fr] md:pt-0">
            <div className="space-y-6 md:py-16">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-sky-700 dark:text-sky-300">
                Pilotage de projets · Data &amp; BI
              </p>
              <h1 className="font-display text-4xl font-semibold tracking-tight sm:text-5xl lg:text-7xl">
                {profile.name}
              </h1>
              <h2 className="text-xl font-semibold text-sky-800 dark:text-sky-300 lg:text-2xl">{profile.headline}</h2>
              <p className="max-w-xl leading-7 text-slate-600 dark:text-slate-300">{profile.positioning}</p>
              <div className="flex flex-wrap gap-3 text-sm font-semibold">
                <a href="#projects" className="rounded-full bg-sky-800 px-5 py-3 text-white hover:bg-sky-700">Voir mes projets</a>
                <a href="#experience" className="rounded-full border border-slate-400 px-5 py-3 hover:border-sky-500">Mon parcours</a>
              </div>
              <SocialLinks />
            </div>
            <div className="relative mx-auto w-full max-w-[290px] self-end md:max-w-none">
              <div className="absolute inset-x-0 bottom-0 aspect-[2/1.75] rounded-t-full bg-sky-100 dark:bg-sky-900" />
              <Image src={`${basePath}/img/Suits_bahaeddine.png`} width={1024} height={1024}
                className="relative w-full" alt="Bahaeddine Saim" priority />
            </div>
          </div>
        </section>

        <Section id="about" eyebrow="Profil" title="De l’ingénierie informatique au pilotage de projets">
          <div className="grid gap-6 leading-7 text-slate-700 dark:text-slate-300 md:grid-cols-2">
            <p>
              Ingénieur d’État diplômé de l’EHEI à Oujda, je poursuis un MSc Informatique &amp; Management à l’EPITA Paris,
              spécialisé en stratégie et valorisation de la data. Depuis novembre 2026, je suis en alternance chez Framatome à Lyon.
            </p>
            <p>
              Chez Royal Air Maroc, j’ai contribué au développement d’une application de gestion des contrats.
              Aujourd’hui, je m’intéresse à la façon dont les équipes choisissent leurs indicateurs,
              vérifient la qualité des données et suivent leurs projets.
            </p>
          </div>
        </Section>

        <Section id="projects" eyebrow="Projets" title="Data et intelligence artificielle · 2026">
          <div className="grid gap-5 md:grid-cols-2">
            {recentProjects.map((project) => (
              <Card key={project.repo}>
                <div className="space-y-4">
                  <h3 className="text-xl font-semibold">{project.title}</h3>
                  <p className="text-sm leading-6 text-slate-700 dark:text-slate-300">{project.summary}</p>
                  <div className="flex flex-wrap gap-2">
                    {project.tools.map(tool => <Badge key={tool}>{tool}</Badge>)}
                  </div>
                  <a href={`https://github.com/Bahaeddinesaim/${project.repo}`}
                    aria-label={`Voir ${project.title} sur GitHub`}
                    className="inline-block text-sm font-semibold text-sky-700 hover:underline dark:text-sky-300">
                    Voir sur GitHub ↗
                  </a>
                </div>
              </Card>
            ))}
          </div>
          <details>
            <summary className="cursor-pointer font-semibold">Projets de 2025 ({projects.length})</summary>
            <div className="mt-6 grid gap-5 md:grid-cols-2">
              {projects.map((project) => (
                <Card
                  key={project.title}
                  as="section"
                  className="min-w-0"
                >
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100">
                        {project.title}
                      </h3>
                      <p className="mt-2 text-[0.8rem] uppercase tracking-[0.22em] text-slate-500 dark:text-slate-400">
                        {project.year}
                      </p>
                    </div>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                    {project.context}
                  </p>

                  <div className="mt-4 space-y-3 text-sm text-slate-600 dark:text-slate-300">
                    <div>
                      <div className="text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400">
                        Rôle
                      </div>
                      <p className="mt-1 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                        {project.role}
                      </p>
                    </div>

                    <div>
                      <div className="text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400">
                        Défi
                      </div>
                      <p className="mt-1 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                        {project.challenge}
                      </p>
                    </div>

                    <div>
                      <div className="text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400">
                        Résultat
                      </div>
                      <p className="mt-1 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                        {project.result}
                      </p>
                    </div>
                  </div>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.tools.map((tool) => (
                      <span
                        key={tool}
                        className="rounded-full border border-slate-200/80 bg-slate-100 px-3 py-1 text-[0.7rem] font-medium text-slate-700 shadow-sm shadow-slate-900/5 dark:border-slate-800/80 dark:bg-slate-900/80 dark:text-slate-200 dark:shadow-slate-950/10"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full bg-sky-100 px-2.5 py-1 text-[0.7rem] font-semibold text-sky-700 dark:bg-sky-500/15 dark:text-sky-200"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </Card>
              ))}
            </div>
          </details>
        </Section>

        {/* Experience & Education */}
        <Section
          id="experience"
          eyebrow="Parcours"
          title="Expériences & formation."
          subtitle="Un parcours construit entre ingénierie, management, data et engagement associatif."
        >
          <div className="grid gap-10 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
            <div className="space-y-5">
              <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                Expériences professionnelles
              </h3>

              <Timeline
                variant="experience"
                items={experiences.map((exp) => ({
                  id: `${exp.company}-${exp.period}`,
                  title: exp.company,
                  subtitle: exp.role,
                  period: exp.period,
                  location: exp.location,
                  description: exp.focus,
                  meta: exp.stack ? `Stack : ${exp.stack}` : undefined
                }))}
              />
            </div>

            <div className="space-y-6">
              <div className="space-y-3">
                <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                  Formation
                </h3>

                <Timeline
                  variant="education"
                  items={education.map((edu) => ({
                    id: `${edu.school}-${edu.period}`,
                    title: edu.diploma,
                    subtitle: edu.school,
                    period: edu.period,
                    location: edu.location
                  }))}
                />
              </div>

              <div className="space-y-3">
                <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                  Certifications
                </h3>

                <div className="flex flex-wrap gap-2">
                  {certifications.map((cert) => (
                    <Badge key={`${cert.issuer}-${cert.title}`}>
                      {cert.issuer} · {cert.title}
                    </Badge>
                  ))}
                </div>
              </div>

              <div className="space-y-3">
                <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                  Engagements & associatif
                </h3>

                <ul className="space-y-2 text-xs text-slate-700 dark:text-slate-300">
                  {extracurricular.map((item) => (
                    <li key={item}>• {item}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </Section>

        {/* Skills */}
        <Section
          id="skills"
          eyebrow="Compétences"
          title="Outils et méthodes"
        >
          <div className="grid gap-6 md:grid-cols-2">
            {skillCategories.map((category) => (
              <Card key={category.name}>
                <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                  {category.name}
                </h3>

                <div className="mt-3 flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <Badge key={skill}>{skill}</Badge>
                  ))}
                </div>
              </Card>
            ))}
          </div>
        </Section>

        {/* Works / Small carousels */}
        <Section
          id="works"
          eyebrow="Travaux"
          title="Petites galeries de réalisations."
          subtitle="Captures d’écran et prototypes issus de travaux académiques et techniques."
        >
          <div className="grid gap-6 xl:grid-cols-2">
            <Card className="min-h-[420px]">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100">
                    Travaux TB
                  </h3>
                  <p className="mt-2 text-[0.8rem] uppercase tracking-[0.22em] text-slate-500 dark:text-slate-400">
                    TB1 · TB2 · TB3 · TB4
                  </p>
                </div>
              </div>

              <div className="mt-6">
                <GalleryCarousel
                  basePath={basePath}
                  variant="cards"
                  images={["tb1.png", "tb2.png", "tb3.png", "tb4.png"]}
                  intervalMs={5000}
                />
              </div>
            </Card>

            <Card className="min-h-[420px]">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100">
                    Captures d’écran
                  </h3>
                  <p className="mt-2 text-[0.8rem] uppercase tracking-[0.22em] text-slate-500 dark:text-slate-400">
                    Ecran1 · Ecran2 · Ecran3
                  </p>
                </div>
              </div>

              <div className="mt-6">
                <GalleryCarousel
                  basePath={basePath}
                  variant="cards"
                  images={["Ecran1.png", "Ecran2.png", "Ecran3.png"]}
                  intervalMs={5000}
                />
              </div>
            </Card>
          </div>
        </Section>

        {/* Parascolaire / Galerie */}
        <Section
          id="parascolaire"
          eyebrow="Associatif"
          title="Activités parascolaires & bénévolat"
          subtitle="Quelques photos d'événements, actions et engagements associatifs."
        >
          <div className="w-full">
            <GalleryCarousel
              basePath={basePath}
              count={18}
              prefix="Parascolaire"
              variant="hero"
            />
          </div>
        </Section>

        <Section id="contact" title="Une question sur un projet ?">
          <SocialLinks />
          <p className="text-sm">{languages.join(" · ")}</p>
        </Section>
      </main>

      <Footer />
    </div>
  );
}
