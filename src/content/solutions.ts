import solutionsData from '../../content/solutions.json';

export interface Solution {
  title: string;
  slug: string;
  hero: string;
  problem: string;
  stakes: string;
  before: string[];
  after: string[];
  what_we_build: string[];
  timeline_weeks: number;
  guardrails: string[];
  faq: { q: string; a: string }[];
  primary_cta: { label: string; action: string };
  secondary_cta: { label: string; action: string };
}

export const solutions: Solution[] = solutionsData.solutions;

export function getSolutionBySlug(slug: string): Solution | undefined {
  return solutions.find((s) => s.slug === slug);
}
