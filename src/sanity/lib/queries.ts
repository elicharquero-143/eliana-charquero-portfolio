import { groq } from "next-sanity";

export const homeIntroQuery = groq`
  *[_type == "homePage" && !(_id in path("drafts.**")) && !(_id in path("versions.**"))]
    | order(_updatedAt desc)[0] {
      introTitle,
      introTitleEn,
      introBody,
      introBodyEn,
      "featuredProjectSlugs": featuredProjects[]->slug.current
    }
`;

export const allProjectsQuery = groq`
  *[_type == "project"] | order(year desc) {
    title,
    titleEn,
    "slug": slug.current,
    year,
    description,
    descriptionEn,
    role,
    roleEn,
    services,
    servicesEn,
    tools,
    "coverImage": coverImage.asset->url,
    "heroImage": heroImage.asset->url,
    "gallery": gallery[].asset->url,
    externalLinks[]{label, labelEn, href},
    featured,
    category->{title, titleEn, "slug": slug.current, description, descriptionEn}
  }
`;

export const projectBySlugQuery = groq`
  *[_type == "project" && slug.current in [$slug, $decodedSlug]][0] {
    title,
    titleEn,
    "slug": slug.current,
    year,
    description,
    descriptionEn,
    role,
    roleEn,
    services,
    servicesEn,
    tools,
    "coverImage": coverImage.asset->url,
    "heroImage": heroImage.asset->url,
    "gallery": gallery[].asset->url,
    imageOnlyGallery,
    "galleryArtwork": select(imageOnlyGallery == true => gallery[defined(asset->url)][]{
      "url": asset->url,
      "width": asset->metadata.dimensions.width,
      "height": asset->metadata.dimensions.height,
      alt,
      altEn
    }),
    externalLinks[]{label, labelEn, href},
    caseStudy{
      enabled,
      context,
      contextEn,
      status,
      statusEn,
      problemTitle,
      problemTitleEn,
      researchTitle,
      researchTitleEn,
      decisionsTitle,
      decisionsTitleEn,
      solutionTitle,
      solutionTitleEn,
      resultsTitle,
      resultsTitleEn,
      problem{
        intro,
        introEn,
        "media": media[]{
          _key,
          alt,
          altEn,
          caption,
          captionEn,
          "url": image.asset->url,
          "width": image.asset->metadata.dimensions.width,
          "height": image.asset->metadata.dimensions.height
        }
      },
      research{
        intro,
        introEn,
        "blocks": blocks[]{
          _key,
          mediaOnly,
          title,
          titleEn,
          body,
          bodyEn,
          "media": media[]{
            _key,
            alt,
            altEn,
            caption,
            captionEn,
            "url": image.asset->url,
            "width": image.asset->metadata.dimensions.width,
            "height": image.asset->metadata.dimensions.height
          }
        }
      },
      decisions{
        intro,
        introEn,
        "blocks": blocks[]{
          _key,
          mediaOnly,
          title,
          titleEn,
          body,
          bodyEn,
          "media": media[]{
            _key,
            alt,
            altEn,
            caption,
            captionEn,
            "url": image.asset->url,
            "width": image.asset->metadata.dimensions.width,
            "height": image.asset->metadata.dimensions.height
          }
        }
      },
      solution{
        intro,
        introEn,
        "blocks": blocks[]{
          _key,
          mediaOnly,
          title,
          titleEn,
          body,
          bodyEn,
          "media": media[]{
            _key,
            alt,
            altEn,
            caption,
            captionEn,
            "url": image.asset->url,
            "width": image.asset->metadata.dimensions.width,
            "height": image.asset->metadata.dimensions.height
          }
        }
      },
      aiProcess{
        title,
        titleEn,
        intro,
        introEn,
        placement,
        items[]{
          _key,
          task,
          taskEn,
          tool,
          toolEn,
          function,
          functionEn,
          direction,
          directionEn,
          review,
          reviewEn,
          contribution,
          contributionEn
        },
        responsiblePractices[]{_key, text, textEn}
      },
      aiProduct{
        title,
        titleEn,
        need,
        needEn,
        dataNeeded,
        dataNeededEn,
        userControl,
        userControlEn,
        uncertaintyAndLimits,
        uncertaintyAndLimitsEn,
        conceptualScope,
        conceptualScopeEn,
        prototypedScope,
        prototypedScopeEn,
        implementedScope,
        implementedScopeEn,
        responsiblePractices[]{_key, text, textEn}
      },
      measuredResults[]{_key, text, textEn},
      resultsMedia[]{
        _key,
        alt,
        altEn,
        caption,
        captionEn,
        "url": image.asset->url,
        "width": image.asset->metadata.dimensions.width,
        "height": image.asset->metadata.dimensions.height
      },
      qualitativeObservations[]{_key, text, textEn},
      expectedImpact[]{_key, text, textEn},
      learnings[]{_key, text, textEn},
      limitation,
      limitationEn
    },
    featured,
    category->{title, titleEn, "slug": slug.current, description, descriptionEn}
  }
`;

export const projectSlugsQuery = groq`
  *[_type == "project" && defined(slug.current)] {
    "slug": slug.current
  }
`;

export const categoryBySlugQuery = groq`
  *[_type == "category" && slug.current == $slug][0] {
    title,
    titleEn,
    "slug": slug.current,
    description,
    descriptionEn,
    "projects": *[_type == "project" && references(^._id)] | order(year desc) {
      title,
      titleEn,
      "slug": slug.current,
      year,
      description,
      descriptionEn,
      "coverImage": coverImage.asset->url,
      category->{title, titleEn, "slug": slug.current}
    }
  }
`;

export const servicesQuery = groq`
  *[_type == "service"] | order(order asc) {
    title,
    "slug": slug.current,
    description,
    "icon": icon.asset->url,
    order,
    relatedWizardAnswers
  }
`;

export const testimonialsQuery = groq`
  *[_type == "testimonial"] | order(_createdAt asc) {
    quote,
    quoteEn,
    name,
    role,
    roleEn,
    company,
    "avatar": avatar.asset->url,
    rating
  }
`;
