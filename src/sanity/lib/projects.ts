import { dictionaries } from "@/i18n/dictionaries";
import { sanityClient } from "@/sanity/lib/client";
import {
  allProjectsQuery,
  projectBySlugQuery,
  projectSlugsQuery,
} from "@/sanity/lib/queries";
import type { Project } from "@/types/project";

const fallbackProjects = dictionaries.es.projects as readonly Project[];
const sanityFetchOptions = {
  next: { revalidate: 60 },
} as const;

function hasSanityConfig() {
  return Boolean(process.env.NEXT_PUBLIC_SANITY_PROJECT_ID);
}

function normalizeProject(project: Project): Project {
  return {
    ...project,
    services: project.services ?? [],
    servicesEn: project.servicesEn ?? [],
    tools: project.tools ?? [],
    gallery: project.gallery ?? [],
    externalLinks: project.externalLinks ?? [],
    featured: Boolean(project.featured),
  };
}

function decodeSlug(slug: string) {
  try {
    return decodeURIComponent(slug);
  } catch {
    return slug;
  }
}

async function fetchSanityProjects(query: string): Promise<Project[]> {
  if (!hasSanityConfig()) {
    return [];
  }

  try {
    const projects = await sanityClient.fetch<Project[]>(
      query,
      {},
      sanityFetchOptions,
    );

    return projects
      .filter((project) => project?.title && project?.slug && project?.coverImage)
      .map(normalizeProject);
  } catch {
    return [];
  }
}

export async function getProjects() {
  const projects = await fetchSanityProjects(allProjectsQuery);

  return projects.length > 0 ? projects : [...fallbackProjects];
}

export function selectFeaturedProjects(
  projects: Project[],
  configuredSlugs?: Array<string | null> | null,
) {
  const bySlug = new Map(projects.map((project) => [project.slug, project]));
  const preferredSlugs = configuredSlugs?.length
    ? configuredSlugs
    : ["florecer-app", "guia", "chatbot"];

  return [
    ...preferredSlugs.map((slug) => (slug ? bySlug.get(slug) : undefined)),
    ...projects.filter((project) => project.featured),
  ]
    .filter((project): project is Project => Boolean(project))
    .filter((project, index, candidates) => candidates.indexOf(project) === index)
    .slice(0, 3);
}

export async function getProjectBySlug(slug: string) {
  const decodedSlug = decodeSlug(slug);

  if (hasSanityConfig()) {
    try {
      const project = await sanityClient.fetch<Project | null>(
        projectBySlugQuery,
        { decodedSlug, slug },
        sanityFetchOptions,
      );

      if (project?.title && project.slug && project.coverImage) {
        return normalizeProject(project);
      }
    } catch {
      return (
        fallbackProjects.find(
          (project) => project.slug === slug || project.slug === decodedSlug,
        ) ?? null
      );
    }
  }

  return (
    fallbackProjects.find(
      (project) => project.slug === slug || project.slug === decodedSlug,
    ) ?? null
  );
}

export async function getProjectSlugs() {
  if (hasSanityConfig()) {
    try {
      const projects = await sanityClient.fetch<Array<{ slug: string }>>(
        projectSlugsQuery,
        {},
        sanityFetchOptions,
      );

      if (projects.length > 0) {
        return projects.filter((project) => project.slug);
      }
    } catch {
      return fallbackProjects.map((project) => ({ slug: project.slug }));
    }
  }

  return fallbackProjects.map((project) => ({ slug: project.slug }));
}
