import { HomePage } from "@/components/sections/home-page";
import { getHomeIntro, getServices, getTestimonials } from "@/sanity/lib/home-content";
import { getProjects, selectFeaturedProjects } from "@/sanity/lib/projects";

export const revalidate = 60;

export default async function Page() {
  const [projects, services, testimonials, intro] = await Promise.all([
    getProjects(),
    getServices(),
    getTestimonials(),
    getHomeIntro(),
  ]);

  return (
    <HomePage
      featuredProjects={selectFeaturedProjects(projects, intro?.featuredProjectSlugs)}
      intro={intro}
      services={services}
      testimonials={testimonials}
    />
  );
}
