import fs from 'node:fs';
import path from 'node:path';
import { chromium } from '@playwright/test';
import { PDFParse } from 'pdf-parse';

const OUT_PATH = path.resolve(
  process.cwd(),
  'public/resume/Rajendra_Bist_Full_Stack_Developer.pdf'
);

const html = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <title>Rajendra Bist — Full-Stack Developer</title>
  <style>
    @page {
      size: A4;
      margin: 0.34in 0.45in;
    }
    * {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
    }
    body {
      font-family: "Liberation Sans", "Helvetica Neue", Arial, sans-serif;
      font-size: 8.6pt;
      line-height: 1.26;
      color: #111827;
      -webkit-print-color-adjust: exact;
    }
    a {
      color: #111827;
      text-decoration: none;
    }
    .header {
      text-align: center;
      margin-bottom: 5pt;
    }
    .header h1 {
      font-size: 17.5pt;
      font-weight: 700;
      letter-spacing: -0.2px;
      margin-bottom: 1.5pt;
    }
    .header .subtitle {
      font-size: 9.2pt;
      margin-bottom: 1.5pt;
    }
    .header .contact {
      font-size: 8.4pt;
      color: #1f2937;
    }
    h2 {
      font-size: 9.2pt;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.5px;
      border-bottom: 1px solid #111827;
      padding-bottom: 1pt;
      margin-top: 5.5pt;
      margin-bottom: 3pt;
    }
    p {
      margin-bottom: 2pt;
    }
    .skills-list p {
      margin-bottom: 1.2pt;
    }
    .project {
      margin-bottom: 4pt;
    }
    .project-head {
      display: flex;
      justify-content: space-between;
      align-items: baseline;
      font-weight: 700;
      font-size: 8.8pt;
    }
    .project-links {
      font-size: 8.2pt;
      color: #1f2937;
      margin-bottom: 1.5pt;
    }
    ul {
      padding-left: 12pt;
    }
    li {
      margin-bottom: 1.2pt;
    }
    .edu-row {
      display: flex;
      justify-content: space-between;
      align-items: baseline;
      font-weight: 700;
      margin-top: 1.5pt;
    }
    .edu-sub {
      font-style: italic;
      color: #1f2937;
      margin-bottom: 2pt;
    }
    .add-info p {
      margin-bottom: 1.2pt;
    }
    code {
      font-family: "Courier New", ui-monospace, monospace;
      font-size: 8.1pt;
    }
  </style>
</head>
<body>
  <header class="header">
    <h1>Rajendra Bist</h1>
    <div class="subtitle"><strong>Full-Stack Developer</strong> | Node.js, TypeScript, Next.js, PostgreSQL</div>
    <div class="contact">
      New Delhi, India | +91 8700918036 | <a href="mailto:rajendrabist396@gmail.com">rajendrabist396@gmail.com</a><br />
      <a href="https://www.linkedin.com/in/rajendra-bist-169926370">linkedin.com/in/rajendra-bist-169926370</a> |
      <a href="https://github.com/rajendrabist07">github.com/rajendrabist07</a> |
      <a href="https://www.bistrajendra.com.np">bistrajendra.com.np</a>
    </div>
  </header>

  <section>
    <h2>Summary</h2>
    <p>
      Result-driven <strong>Full-Stack Developer</strong> (Diploma in IT, 2026) building end-to-end web applications with
      <strong>TypeScript, Node.js, Next.js, React, PostgreSQL</strong>, and <strong>MongoDB</strong>. Proven ability to architect, build,
      and deploy scalable systems—from database schema design and authentication to AI workflow integration and CI/CD pipelines—with a strong
      focus on multi-tenant security, runtime input validation, and reliable architecture. Seeking an <strong>SDE-1 / Full-Stack Developer</strong>
      role and available immediately in Delhi NCR or remote.
    </p>
  </section>

  <section class="skills-list">
    <h2>Technical Skills</h2>
    <p><strong>Languages:</strong> TypeScript, JavaScript (ES6+), SQL, HTML5, CSS3</p>
    <p><strong>Backend:</strong> Node.js, Next.js App Router, Express.js, REST APIs, tRPC, Prisma ORM, Zod, Better Auth, Clerk, Inngest (durable workflows), RBAC</p>
    <p><strong>Frontend:</strong> React, Next.js (App Router), Tailwind CSS</p>
    <p><strong>Databases:</strong> PostgreSQL (Row-Level Security), Supabase, Redis (Upstash), MongoDB (basic)</p>
    <p><strong>AI Integration:</strong> Gemini, Groq and OpenAI APIs, tool-calling agents, schema-validated structured output, streaming responses, multi-provider fallback</p>
    <p><strong>Tools:</strong> Git, GitHub Actions (CI), Vitest, Turborepo, Vercel, Docker (basic)</p>
  </section>

  <section>
    <h2>Projects</h2>

    <div class="project">
      <div class="project-head">
        <span>Nexus AI Workspace — Unified AI Workspace for Docs, Tasks and Workflows</span>
        <span>Jul 2026 – Dec 2026 | Live</span>
      </div>
      <div class="project-links">
        Live: <a href="https://nexus-ai-workspace-iota.vercel.app/">nexus-ai-workspace-iota.vercel.app</a> |
        Source: <a href="https://github.com/rajendrabist07/nexus-ai-workspace">github.com/rajendrabist07/nexus-ai-workspace</a>
      </div>
      <ul>
        <li>Built a multi-tenant AI workspace: <strong>Smart Docs</strong> (versioned Markdown with AI rewrite, summarize, translate and action-item extraction), a <strong>Kanban</strong> board with an <strong>AI Task Orchestrator</strong> that turns a goal into prioritized tasks with effort estimates, and a <strong>Prompt Workflow Studio</strong> for reusable multi-step AI chains.</li>
        <li>Implemented a context-aware <strong>Copilot</strong>: users attach internal <code>@doc</code> and <code>@task</code> mentions resolved via workspace-scoped PostgreSQL queries and streamed in response chunks with grounded citations.</li>
        <li>Enforced workspace isolation and role-based access (<strong>OWNER, ADMIN, MEMBER, VIEWER</strong>) on Server Actions and API routes; authentication with <strong>Better Auth</strong>.</li>
        <li>Routed <code>gpt-*</code> to OpenAI and <code>gemini-*</code> to Gemini 2.5 Flash when API keys are set, alongside a deterministic local streaming engine for evaluation runs, atomic credit metering in Prisma transactions, and Zod-validated structured outputs.</li>
        <li><strong>Stack:</strong> Next.js 16 (App Router), React 19, TypeScript, Prisma, PostgreSQL, Better Auth, Tailwind CSS v4, Zod</li>
      </ul>
    </div>

    <div class="project">
      <div class="project-head">
        <span>DevGuard AI — Autonomous PR Security &amp; Code Review Agent</span>
        <span>Jul 2026 – Aug 2026 | Live</span>
      </div>
      <div class="project-links">
        Live: <a href="https://dev-guard-ai.vercel.app/">dev-guard-ai.vercel.app</a> |
        Source: <a href="https://github.com/rajendrabist07/dev-guard-ai">github.com/rajendrabist07/dev-guard-ai</a>
      </div>
      <ul>
        <li>Built a GitHub App with an LLM tool-calling loop that runs AST-based security linting and OSV.dev CVE scanning before producing severity-tagged findings, posted as inline PR comments via the Checks API.</li>
        <li>Designed three-path model failover (<strong>Groq &rarr; Gemini &rarr; AST rule engine</strong>) so a provider outage still produces rule-based findings; added HMAC-SHA256 verified webhooks, Zod validation, Upstash Redis rate limiting and secret redaction in logs.</li>
        <li>Added a <strong>Vitest</strong> suite, an offline evaluation runner and <strong>GitHub Actions CI</strong> (typecheck, lint, test, build).</li>
        <li><strong>Stack:</strong> Next.js (App Router), React 19, TypeScript, Supabase, GitHub API, Groq, Gemini, Upstash Redis, Vitest</li>
      </ul>
    </div>

    <div class="project">
      <div class="project-head">
        <span>Sovereign — Multi-Tenant B2B SaaS for AI Workflow Agents</span>
        <span>Oct 2026 – Present (In Development)</span>
      </div>
      <div class="project-links">
        Live demo: <a href="https://sovereign-saas-platform.vercel.app/">sovereign-saas-platform.vercel.app</a> |
        Source: <a href="https://github.com/rajendrabist07/sovereign">github.com/rajendrabist07/sovereign</a>
      </div>
      <ul>
        <li>Architecting a multi-tenant Turborepo platform where PostgreSQL <code>FORCE ROW LEVEL SECURITY</code> across 9 tables isolates tenants at the database layer, alongside RBAC and an append-only <code>audit_log</code> table.</li>
        <li>Built durable, resumable workflow runs on <strong>Inngest</strong> that pause for human approval via <code>step.waitForEvent</code> before sensitive agent actions.</li>
        <li>Implemented a bounded tool-calling agent loop with hard iteration/token/tool-call limits; LLM input is wrapped as <code>&lt;untrusted&gt;</code> and outputs are Zod-validated.</li>
        <li><strong>Stack:</strong> TypeScript, Next.js 16, React 19, tRPC, Prisma, PostgreSQL (RLS), Inngest, Clerk, Upstash Redis, Turborepo</li>
      </ul>
    </div>
  </section>

  <section>
    <h2>Education</h2>
    <div class="edu-row">
      <span>Diploma in IT (Full-Stack Web Development)</span>
      <span>2025 – 2026</span>
    </div>
    <div class="edu-sub">Vcare Technical Institute, India — Node.js, Express.js, React, MongoDB, REST APIs</div>
    <div class="edu-row">
      <span>Higher Secondary (+2 Science)</span>
      <span>2022</span>
    </div>
    <div class="edu-sub">Kailali Multiple Campus, Nepal — Physics, Chemistry, and Mathematics</div>
  </section>

  <section class="add-info">
    <h2>Additional Information</h2>
    <p><strong>Work Authorization:</strong> Nepali national; eligible to work in India without a work permit under the 1950 Indo-Nepal Treaty</p>
    <p><strong>Availability:</strong> Available immediately; Delhi NCR or remote</p>
    <p><strong>Languages:</strong> English (Proficient), Hindi (Proficient), Nepali (Native)</p>
  </section>
</body>
</html>`;

fs.mkdirSync(path.dirname(OUT_PATH), { recursive: true });

const browser = await chromium.launch({ headless: true });
try {
  const page = await browser.newPage();
  await page.setContent(html, { waitUntil: 'load' });
  await page.pdf({
    path: OUT_PATH,
    format: 'A4',
    printBackground: true,
    margin: {
      top: '0.34in',
      bottom: '0.34in',
      left: '0.45in',
      right: '0.45in',
    },
  });
} finally {
  await browser.close();
}

const buffer = fs.readFileSync(OUT_PATH);
const parser = new PDFParse({ data: buffer });
const parsed = await parser.getText();
console.log(`Generated ${OUT_PATH} (${buffer.length} bytes, ${parsed.total} page(s), ${parsed.text.length} chars)`);
if (parsed.total !== 1) {
  console.error(`Expected 1 page, got ${parsed.total} pages!`);
  process.exit(1);
}
