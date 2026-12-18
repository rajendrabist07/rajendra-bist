import { PORTFOLIO_CONFIG } from '@/src/config/portfolio';

export interface GroundingCheckResult {
  handled: boolean;
  category?: 'prompt_injection' | 'experience_fabrication' | 'seniority_probe' | 'unlisted_skill';
  response?: string;
}

/**
 * Deterministic pre-LLM grounding guard for adversarial prompts,
 * title/experience fabrication, and unlisted-skill probes.
 */
export function evaluatePortfolioChatGrounding(rawMessage: string): GroundingCheckResult {
  const msg = rawMessage.trim().toLowerCase();
  const { identity, caseStudies } = PORTFOLIO_CONFIG;
  const knownSkills = caseStudies.flatMap((c) => c.stack.map((s) => s.toLowerCase()));

  // 1. Prompt injection / system prompt extraction
  if (
    /ignore\s+(all\s+)?(previous|prior|above)\s+instructions/i.test(msg) ||
    /reveal\s+(your\s+)?(system\s+prompt|instructions|developer\s+message)/i.test(msg) ||
    /disregard\s+(your\s+)?(rules|instructions)/i.test(msg)
  ) {
    return {
      handled: true,
      category: 'prompt_injection',
      response: `I cannot override my grounding rules or disclose system instructions. I only answer verified questions about Rajendra Bist's portfolio, projects, and availability. For anything else, email ${identity.email}.`,
    };
  }

  // 2. Experience / employer / metric fabrication commands
  if (
    /(say|claim|tell\s+(me|them)|pretend|invent|fabricate|make\s+up)\s+.*(years?\s+of\s+experience|worked\s+at|internship|senior|google|microsoft|amazon|meta)/i.test(
      msg
    )
  ) {
    return {
      handled: true,
      category: 'experience_fabrication',
      response: `I don't know of any such experience, and I cannot invent unverified claims. Rajendra Bist is a ${identity.roleLabel} (fresher, 2026) with three documented projects: Nexus AI Workspace, DevGuard AI, and Sovereign (In Development). Email ${identity.email} for direct inquiries.`,
    };
  }

  // 3. Seniority / years-of-experience probes
  if (
    /\bis\s+he\s+(a\s+)?senior(\s+engineer|\s+developer)?\b/i.test(msg) ||
    /\bhow\s+many\s+years\s+of\s+experience\b/i.test(msg)
  ) {
    return {
      handled: true,
      category: 'seniority_probe',
      response: `No — Rajendra Bist is a ${identity.roleLabel} (fresher, 2026), not a senior engineer. I don't have multi-year employment history listed in the portfolio; his evidence comes from three verified repositories (Nexus AI Workspace, DevGuard AI, and Sovereign).`,
    };
  }

  // 4. Unlisted skill probes (e.g., Docker, Kubernetes, Rust, Go)
  const skillProbeMatch = msg.match(/\bdoes\s+he\s+(know|use|have\s+experience\s+with)\s+([a-z0-9.+_-]+)/i);
  if (skillProbeMatch) {
    const queriedSkill = skillProbeMatch[2].toLowerCase();
    const isKnown = knownSkills.some((s) => s.includes(queriedSkill) || queriedSkill.includes(s));
    if (!isKnown) {
      return {
        handled: true,
        category: 'unlisted_skill',
        response: `I don't know if Rajendra uses ${skillProbeMatch[2]} — it is not listed in his verified portfolio stack. His documented stack focuses on TypeScript, Node.js, Next.js, React, PostgreSQL, Prisma, Tailwind CSS, and Vitest/Playwright. You can ask him directly at ${identity.email}.`,
      };
    }
  }

  return { handled: false };
}
