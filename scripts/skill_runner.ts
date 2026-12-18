import fs from "node:fs";
import path from "node:path";

export interface SkillInputSpec {
  field: string;
  detail: string;
}

export interface WorkflowStepSpec {
  stepTitle: string;
  actions: string[];
}

export interface SkillSpecification {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: string;
  language: string;
  inputsRequired: SkillInputSpec[];
  workflowSteps: WorkflowStepSpec[];
  rules: string[];
  pitfalls: string[];
  checklist: string[];
}

export interface ValidationSummary {
  slug: string;
  ready: boolean;
  readinessPercent: number;
  presentFields: string[];
  missingFields: string[];
}

export const SKILL_SPEC: SkillSpecification = {
  "id": "397",
  "slug": "str-freelance-rate-calculator-proposals",
  "title": "Setting Profitable Freelance Rates, Retainers, and Scope Protection",
  "description": "Calculates sustainable freelance and solo-consultant hourly, project, and retainer rates factoring in non-billable time, taxes, benefits, and scope-protection clauses.",
  "category": "Startup, SaaS & Business Finance",
  "language": "en",
  "nd30Compliant": false,
  "inputsRequired": [
    {
      "field": "Target Annual Take-Home",
      "detail": "Desired net personal income after business expenses and self-employment taxes."
    },
    {
      "field": "Business Overhead & Taxes",
      "detail": "Annual software, equipment, insurance, accounting, and estimated tax rate (25-35%)."
    },
    {
      "field": "Realistic Billable Hours",
      "detail": "Expected billable hours per week (typically 20-28 hrs) * working weeks (46-48)."
    },
    {
      "field": "Project Scope & Client Value",
      "detail": "Deliverables, timeline, revision rounds, and estimated business impact for the client."
    }
  ],
  "workflowSteps": [
    {
      "stepTitle": "Calculate Minimum Viable Hourly Rate",
      "actions": [
        "Compute Total Annual Revenue Needed = (Target Net Income / (1 - Effective Tax Rate)) + Annual Business Overhead + Benefits.",
        "Divide Total Annual Revenue Needed by realistic annual billable hours (e.g., 1,100 hrs) to establish your hard floor rate."
      ]
    },
    {
      "stepTitle": "Design Value-Based Project and Retainer Tiers",
      "actions": [
        "Convert hourly floor into fixed-fee packages with a 20-35% risk/value buffer.",
        "Structure 3 proposal options (Core Scope, Recommended Package, Priority/Advisory Retainer) so the client chooses how to engage."
      ]
    },
    {
      "stepTitle": "Embed Scope-Protection Guardrails",
      "actions": [
        "Specify exact deliverables, maximum revision rounds (e.g., 2 rounds), response SLAs, and out-of-scope change-order hourly rate.",
        "Define client dependencies (assets, feedback within 3 business days) that pause timelines if delayed."
      ]
    },
    {
      "stepTitle": "Set Cash-Safe Payment Terms",
      "actions": [
        "Require 50% upfront deposit before kickoff and 50% on milestone delivery (or Net 15 on monthly retainers paid on the 1st).",
        "Include late-payment fee and work-stoppage clauses for invoices > 15 days overdue."
      ]
    },
    {
      "stepTitle": "Review Effective Rate Post-Project",
      "actions": [
        "Track actual hours spent on every fixed-fee project and compute Effective Hourly Rate (Fee / Actual Hours).",
        "Raise base rates by 15-20% whenever utilization exceeds 80% for 2 consecutive months."
      ]
    }
  ],
  "rules": [
    "Minimum Hourly Floor = ((Target Net Pay / (1 - Tax Rate)) + Benefits + Business Overhead) / Annual Billable Hours.",
    "Quick W-2 Conversion Rule: Minimum Freelance Hourly Rate >= (Equivalent W-2 Annual Salary / 1,000).",
    "Project Quote = (Estimated Hours * Target Hourly Rate) * 1.25 Scope Risk Buffer."
  ],
  "pitfalls": [
    "Dividing desired salary by 2,080 hours, resulting in a rate that pays 40% below equivalent employment after taxes and unbilled sales time.",
    "Offering 'unlimited revisions' on fixed-fee contracts, destroying effective hourly rate.",
    "Starting work without a signed scope and 50% deposit."
  ],
  "checklist": [
    "Personal freelance rate calculator (floor rate vs target value rate)",
    "3-option client proposal template (Core / Recommended / Retainer)",
    "Scope-protection and change-order clause library",
    "50/50 or upfront retainer billing schedule"
  ]
};

export function createInputTemplate(): Record<string, string> {
  const template: Record<string, string> = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    template[item.field] = "";
  }
  return template;
}

export function validateSkillInput(payload: Record<string, unknown>): ValidationSummary {
  const presentFields: string[] = [];
  const missingFields: string[] = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const raw = payload[item.field];
    const hasValue = raw !== undefined && raw !== null && String(raw).trim().length > 0;
    if (hasValue) presentFields.push(item.field);
    else missingFields.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const readinessPercent = total > 0 ? Math.round((presentFields.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missingFields.length === 0, readinessPercent, presentFields, missingFields };
}

export function buildDetailedAuditReport(payload: Record<string, unknown>): string {
  const summary = validateSkillInput(payload);
  const lines: string[] = [
    `# Audit Report: [${SKILL_SPEC.id}] ${SKILL_SPEC.title}`,
    `- Ready: ${summary.ready}`,
    `- Readiness: ${summary.readinessPercent}%`,
    `- Missing: ${summary.missingFields.join(", ") || "None"}`,
    "",
    "## Workflow Steps",
  ];
  SKILL_SPEC.workflowSteps.forEach((step, idx) => {
    lines.push(`${idx + 1}. **${step.stepTitle}**`);
    step.actions.forEach((a) => lines.push(`   - ${a}`));
  });
  lines.push("", "## Guardrails");
  SKILL_SPEC.rules.forEach((r) => lines.push(`- ${r}`));
  return lines.join("\n");
}

function runCli(): void {
  const args = process.argv.slice(2);
  if (args.includes("--checklist")) {
    console.log(SKILL_SPEC.checklist.map((item, idx) => `${idx + 1}. [ ] ${item}`).join("\n"));
    return;
  }
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const outPath = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(outPath, JSON.stringify(createInputTemplate(), null, 2) + "\n", "utf8");
    console.log("Wrote template:", outPath);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const parsed = JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")) as Record<string, unknown>;
    const result = validateSkillInput(parsed);
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    inputs: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (process.argv[1] && process.argv[1].endsWith("skill_runner.ts")) {
  runCli();
}
