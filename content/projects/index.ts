import { NEXUS_PROJECT } from './nexus-ai-workspace';
import { DEVGUARD_PROJECT } from './devguard-ai';
import { SOVEREIGN_PROJECT } from './sovereign';
import { CaseFileProject } from './types';

export * from './types';
export { NEXUS_PROJECT } from './nexus-ai-workspace';
export { DEVGUARD_PROJECT } from './devguard-ai';
export { SOVEREIGN_PROJECT } from './sovereign';

export const CASE_FILES: CaseFileProject[] = [
  NEXUS_PROJECT,
  DEVGUARD_PROJECT,
  SOVEREIGN_PROJECT,
];

export function getProjectBySlug(slug: string): CaseFileProject | undefined {
  return CASE_FILES.find((p) => p.slug === slug);
}
