import { dictionaries } from "@/i18n/dictionaries";
import type { Language } from "@/i18n/language-provider";
import type {
  Project,
  ProjectCaseStudy,
  ProjectResultItem,
  ProjectStoryBlock,
  ProjectStoryMedia,
  ProjectStorySection,
} from "@/types/project";

const categoryTranslations: Record<string, string> = {
  "App de apoyo educativo": "Educational support app",
  "App de movilidad segura": "Safe mobility app",
  Branding: "Branding",
  "Diseño editorial": "Editorial design",
  "Identidad de marca": "Brand identity",
  Ilustración: "Illustration",
  "Producto digital": "Digital product",
  "UX UI": "UX UI",
  "UX/UI": "UX/UI",
};

const linkTranslations: Record<string, string> = {
  "Ver prototipo": "View prototype",
  "Ver proyecto": "View project",
};

function localizedValue(
  language: Language,
  spanishValue: string,
  englishValue?: string,
) {
  return language === "en" && englishValue?.trim()
    ? englishValue
    : spanishValue;
}

function translatedFallback(value: string, translations: Record<string, string>) {
  return translations[value] ?? value;
}

function localizedArray(
  language: Language,
  spanishValue: string[],
  englishValue?: string[],
) {
  return language === "en" && englishValue && englishValue.length > 0
    ? englishValue
    : spanishValue;
}

function localizeStoryMedia(
  media: ProjectStoryMedia[] | undefined,
  language: Language,
) {
  return media?.map((item) => ({
    ...item,
    alt: localizedValue(language, item.alt ?? "", item.altEn),
    caption: localizedValue(language, item.caption ?? "", item.captionEn),
  }));
}

function localizeStoryBlocks(
  blocks: ProjectStoryBlock[] | undefined,
  language: Language,
) {
  return blocks?.map((block) => ({
    ...block,
    body: localizedValue(language, block.body ?? "", block.bodyEn),
    media: localizeStoryMedia(block.media, language),
    title: localizedValue(language, block.title ?? "", block.titleEn),
  }));
}

function localizeStorySection(
  section: ProjectStorySection | undefined,
  language: Language,
) {
  if (!section) {
    return undefined;
  }

  return {
    ...section,
    blocks: localizeStoryBlocks(section.blocks, language),
    intro: localizedValue(language, section.intro ?? "", section.introEn),
    media: localizeStoryMedia(section.media, language),
  };
}

function localizeResultItems(
  items: ProjectResultItem[] | undefined,
  language: Language,
) {
  return items?.map((item) => ({
    ...item,
    text: localizedValue(language, item.text, item.textEn),
  }));
}

function localizeCaseStudy(
  caseStudy: ProjectCaseStudy | undefined,
  language: Language,
) {
  if (!caseStudy) {
    return undefined;
  }

  return {
    ...caseStudy,
    aiProcess: caseStudy.aiProcess
      ? {
          ...caseStudy.aiProcess,
          intro: localizedValue(
            language,
            caseStudy.aiProcess.intro ?? "",
            caseStudy.aiProcess.introEn,
          ),
          items: caseStudy.aiProcess.items?.map((item) => ({
            ...item,
            contribution: localizedValue(
              language,
              item.contribution ?? "",
              item.contributionEn,
            ),
            direction: localizedValue(
              language,
              item.direction ?? "",
              item.directionEn,
            ),
            function: localizedValue(
              language,
              item.function ?? "",
              item.functionEn,
            ),
            review: localizedValue(language, item.review ?? "", item.reviewEn),
            task: localizedValue(language, item.task ?? "", item.taskEn),
            tool: localizedValue(language, item.tool ?? "", item.toolEn),
          })),
          responsiblePractices: localizeResultItems(
            caseStudy.aiProcess.responsiblePractices,
            language,
          ),
          title: localizedValue(
            language,
            caseStudy.aiProcess.title ?? "",
            caseStudy.aiProcess.titleEn,
          ),
        }
      : undefined,
    aiProduct: caseStudy.aiProduct
      ? {
          ...caseStudy.aiProduct,
          conceptualScope: localizedValue(
            language,
            caseStudy.aiProduct.conceptualScope ?? "",
            caseStudy.aiProduct.conceptualScopeEn,
          ),
          dataNeeded: localizedValue(
            language,
            caseStudy.aiProduct.dataNeeded ?? "",
            caseStudy.aiProduct.dataNeededEn,
          ),
          implementedScope: localizedValue(
            language,
            caseStudy.aiProduct.implementedScope ?? "",
            caseStudy.aiProduct.implementedScopeEn,
          ),
          need: localizedValue(
            language,
            caseStudy.aiProduct.need ?? "",
            caseStudy.aiProduct.needEn,
          ),
          prototypedScope: localizedValue(
            language,
            caseStudy.aiProduct.prototypedScope ?? "",
            caseStudy.aiProduct.prototypedScopeEn,
          ),
          responsiblePractices: localizeResultItems(
            caseStudy.aiProduct.responsiblePractices,
            language,
          ),
          title: localizedValue(
            language,
            caseStudy.aiProduct.title ?? "",
            caseStudy.aiProduct.titleEn,
          ),
          uncertaintyAndLimits: localizedValue(
            language,
            caseStudy.aiProduct.uncertaintyAndLimits ?? "",
            caseStudy.aiProduct.uncertaintyAndLimitsEn,
          ),
          userControl: localizedValue(
            language,
            caseStudy.aiProduct.userControl ?? "",
            caseStudy.aiProduct.userControlEn,
          ),
        }
      : undefined,
    context: localizedValue(
      language,
      caseStudy.context ?? "",
      caseStudy.contextEn,
    ),
    decisions: localizeStorySection(caseStudy.decisions, language),
    decisionsTitle: localizedValue(
      language,
      caseStudy.decisionsTitle ?? "",
      caseStudy.decisionsTitleEn,
    ),
    expectedImpact: localizeResultItems(caseStudy.expectedImpact, language),
    learnings: localizeResultItems(caseStudy.learnings, language),
    limitation: localizedValue(
      language,
      caseStudy.limitation ?? "",
      caseStudy.limitationEn,
    ),
    measuredResults: localizeResultItems(caseStudy.measuredResults, language),
    resultsMedia: localizeStoryMedia(caseStudy.resultsMedia, language),
    qualitativeObservations: localizeResultItems(
      caseStudy.qualitativeObservations,
      language,
    ),
    problem: localizeStorySection(caseStudy.problem, language),
    problemTitle: localizedValue(
      language,
      caseStudy.problemTitle ?? "",
      caseStudy.problemTitleEn,
    ),
    research: localizeStorySection(caseStudy.research, language),
    researchTitle: localizedValue(
      language,
      caseStudy.researchTitle ?? "",
      caseStudy.researchTitleEn,
    ),
    resultsTitle: localizedValue(
      language,
      caseStudy.resultsTitle ?? "",
      caseStudy.resultsTitleEn,
    ),
    solution: localizeStorySection(caseStudy.solution, language),
    solutionTitle: localizedValue(
      language,
      caseStudy.solutionTitle ?? "",
      caseStudy.solutionTitleEn,
    ),
    status: localizedValue(language, caseStudy.status ?? "", caseStudy.statusEn),
  };
}

export function localizeProject(project: Project, language: Language): Project {
  const dictionaryFallback =
    language === "en"
      ? (dictionaries.en.projects as readonly Project[]).find(
          (item) => item.slug === project.slug,
        )
      : null;

  return {
    ...project,
    caseStudy: localizeCaseStudy(project.caseStudy, language),
    category: {
      ...project.category,
      description: localizedValue(
        language,
        project.category.description ?? "",
        project.category.descriptionEn ?? dictionaryFallback?.category.description,
      ),
      title: localizedValue(
        language,
        project.category.title,
        project.category.titleEn ??
          dictionaryFallback?.category.title ??
          translatedFallback(project.category.title, categoryTranslations),
      ),
    },
    description: localizedValue(
      language,
      project.description,
      project.descriptionEn ?? dictionaryFallback?.description,
    ),
    externalLinks: project.externalLinks?.map((link) => ({
      ...link,
      label: localizedValue(
        language,
        link.label,
        link.labelEn ?? translatedFallback(link.label, linkTranslations),
      ),
    })),
    role: localizedValue(language, project.role, project.roleEn ?? dictionaryFallback?.role),
    services: localizedArray(
      language,
      project.services,
      project.servicesEn ?? dictionaryFallback?.services,
    ),
    title: localizedValue(
      language,
      project.title,
      project.titleEn ?? dictionaryFallback?.title,
    ),
  };
}

export function localizeProjects(projects: readonly Project[], language: Language) {
  return projects.map((project) => localizeProject(project, language));
}
