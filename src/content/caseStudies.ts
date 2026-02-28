import caseStudiesData from '../../content/case_studies.json';

// Types matching the structure in case_studies.json
export interface CaseStudyOutcome {
  headline: string;
  qualitative: string;
  // Dynamic metrics
  [key: string]: string | number | undefined;
}

export interface CaseStudy {
  title: string;
  slug: string;
  challenge: string;
  what_changed: string[];
  outcome: CaseStudyOutcome;
  industry: string;
  size: string;
  timeline: string;
  key_lesson: string;
  solution_slug: string;
  composite: boolean;
  disclaimer: string;
}

// Load and validate data
const loadCaseStudies = (): CaseStudy[] => {
  if (!caseStudiesData || !Array.isArray(caseStudiesData.case_studies)) {
    console.warn('Failed to load case studies from JSON or invalid format.');
    return [];
  }
  return caseStudiesData.case_studies as CaseStudy[];
};

export const caseStudies = loadCaseStudies();

// Helper to get a case study by slug
export const getCaseStudyBySlug = (slug: string): CaseStudy | undefined => {
  return caseStudies.find((cs) => cs.slug === slug);
};

// Helper to filter case studies by solution
export const getCaseStudiesBySolution = (solutionSlug: string): CaseStudy[] => {
  return caseStudies.filter((cs) => cs.solution_slug === solutionSlug);
};
