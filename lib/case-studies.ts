import { PORTFOLIO_CONFIG } from '../src/config/portfolio';

export const CASE_STUDIES = PORTFOLIO_CONFIG.caseStudies.map((cs) => ({
  slug: cs.slug,
  title: cs.title,
  summary: cs.headline,
  problem: cs.problem,
  constraints: cs.constraints,
  architecture: cs.architecture.nodes.map((n) => n.label).join(' -> '),
  dataModel: cs.summary,
  decisions: [cs.decision.title, cs.decision.description, cs.decision.tradeoff],
  failureModes: cs.knownLimitations,
  result: cs.proofPoints.outcome,
  lessons: cs.decision.tradeoff,
  liveUrl: cs.links.live,
  githubUrl: cs.links.code,
}));

export function getCaseStudy(slug: string) {
  return CASE_STUDIES.find((study) => study.slug === slug);
}
