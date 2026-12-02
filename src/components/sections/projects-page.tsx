"use client";

import Image from "next/image";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/reveal";
import { ProjectCard } from "@/components/projects/project-card";
import { dictionaries } from "@/i18n/dictionaries";
import { useLanguage } from "@/i18n/language-provider";
import { localizeProjects } from "@/lib/project-localization";
import type { Project } from "@/types/project";

type ProjectsPageProps = {
  initialProjects?: Project[];
};

export function ProjectsPage({ initialProjects }: ProjectsPageProps) {
  const { language } = useLanguage();
  const dictionary = dictionaries[language];
  const content = dictionary.projectPage;
  const projects =
    initialProjects && initialProjects.length > 0
      ? initialProjects
      : (dictionary.projects as readonly Project[]);
  const localizedProjects = localizeProjects(projects, language);

  return (
    <main className="min-h-screen overflow-hidden bg-cream">
      <SiteHeader />
      <section className="relative bg-cream px-5 pb-14 pt-20 md:px-[68px] md:pb-20 md:pt-[118px]">
        <Image
          alt=""
          aria-hidden
          className="spin-slow pointer-events-none absolute right-[8%] top-24 hidden h-auto w-[142px] md:block"
          height={172}
          src="/images/figma/shape-purple.svg"
          width={176}
        />
        <div className="home-scale">
          <Reveal className="relative max-w-[960px] md:mr-40" y={18}>
            <h1 className="text-pretty font-serif text-[44px] font-normal leading-none text-ink sm:text-[64px] lg:text-[88px]">
              {content.title}
            </h1>
          </Reveal>

          <Stagger className="mt-10 flex snap-x gap-4 overflow-x-auto pb-8 [scrollbar-width:thin] md:mt-12 md:gap-6">
            {localizedProjects.map((project) => (
              <StaggerItem
                className="min-w-[84vw] snap-start sm:min-w-[560px] lg:min-w-[680px]"
                key={project.slug}
              >
                <ProjectCard
                  ctaLabel={content.viewProject}
                  project={project}
                  variant="carousel"
                />
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}
