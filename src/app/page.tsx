import { HomePage } from "@/components/sections/home-page";
import { getHomeIntro, getServices, getTestimonials } from "@/sanity/lib/home-content";
import { getFeaturedProjects } from "@/sanity/lib/projects";

export const revalidate = 60;

export default async function Page() {
  const [featuredProjects, services, testimonials, intro] = await Promise.all([
    getFeaturedProjects(),
    getServices(),
    getTestimonials(),
    getHomeIntro(),
  ]);

  return (
    <HomePage
      featuredProjects={featuredProjects}
      intro={intro}
      services={services}
      testimonials={testimonials}
    />
  );
}
