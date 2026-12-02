"use client";

import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";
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
  const carouselRef = useRef<HTMLDivElement>(null);
  const carouselId = useId();
  const [canAdvance, setCanAdvance] = useState(true);

  useEffect(() => {
    const carousel = carouselRef.current;
    if (!carousel) return;

    const update = () => {
      setCanAdvance(carousel.scrollWidth - carousel.clientWidth - carousel.scrollLeft > 2);
    };
    const observer = new ResizeObserver(update);
    observer.observe(carousel);
    for (const item of carousel.children) observer.observe(item);
    carousel.addEventListener("scroll", update, { passive: true });
    update();

    return () => {
      observer.disconnect();
      carousel.removeEventListener("scroll", update);
    };
  }, [projects.length]);

  function advanceCarousel() {
    const carousel = carouselRef.current;
    if (!carousel) return;

    const edge = carousel.getBoundingClientRect().left;
    const nextCard = Array.from(carousel.children).find(
      (card) => card.getBoundingClientRect().left > edge + 2,
    );
    if (!nextCard) return;

    carousel.scrollBy({
      left: nextCard.getBoundingClientRect().left - edge,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
    });
  }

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

          {projects.length > 1 ? (
            <div className="mt-3 flex md:justify-end">
              <button
                aria-controls={carouselId}
                className="inline-flex min-h-11 items-center gap-3 text-left font-sans text-sm font-bold uppercase leading-5 tracking-[0.08em] text-muted transition-colors enabled:hover:text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink disabled:opacity-40 sm:text-base sm:leading-6"
                disabled={!canAdvance}
                onClick={advanceCarousel}
                type="button"
              >
                <span>{content.scrollHint}</span>
                <ArrowRight aria-hidden className="size-5 shrink-0" />
              </button>
            </div>
          ) : null}

          <Stagger
            className="mt-4 flex snap-x gap-4 overflow-x-auto pb-8 [scrollbar-width:thin] md:mt-6 md:gap-6"
            id={carouselId}
            ref={carouselRef}
          >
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
