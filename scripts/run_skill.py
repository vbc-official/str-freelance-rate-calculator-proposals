#!/usr/bin/env python3
"""Python runner and input validator for str-freelance-rate-calculator-proposals."""

import argparse
import json
import sys
from pathlib import Path
from typing import Any, Dict, List

SKILL_SPEC: Dict[str, Any] = json.loads(r"""{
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
}""")


def build_template() -> Dict[str, str]:
    """Create starter JSON keyed by every required field."""
    return {item["field"]: "" for item in SKILL_SPEC["inputsRequired"]}


def validate_payload(payload: Dict[str, Any]) -> Dict[str, Any]:
    """Validate input JSON against required fields."""
    missing: List[str] = []
    present: List[str] = []
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        val = payload.get(field)
        if val is None or (isinstance(val, str) and not val.strip()):
            missing.append(field)
        else:
            present.append(field)
    total = len(SKILL_SPEC["inputsRequired"])
    score = round((len(present) / total) * 100, 1) if total else 100.0
    return {
        "skill": SKILL_SPEC["slug"],
        "ready": len(missing) == 0,
        "readinessPercent": score,
        "presentFields": present,
        "missingFields": missing,
    }


def render_runbook(payload: Dict[str, Any]) -> str:
    """Render structured Markdown runbook from supplied inputs."""
    lines = [
        f"# Runbook: [{SKILL_SPEC['id']}] {SKILL_SPEC['title']}",
        f"- Category: {SKILL_SPEC['category']}",
        "",
        "## Provided Inputs",
    ]
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        lines.append(f"- **{field}**: {payload.get(field, '<missing>')}")
    lines.append("")
    lines.append("## Workflow Steps")
    for idx, step in enumerate(SKILL_SPEC["workflowSteps"], start=1):
        lines.append(f"{idx}. **{step['stepTitle']}**")
        for act in step["actions"]:
            lines.append(f"   - {act}")
    lines.append("")
    lines.append("## Checklist")
    for chk in SKILL_SPEC["checklist"]:
        lines.append(f"- [ ] {chk}")
    return "\n".join(lines)


def main() -> int:
    parser = argparse.ArgumentParser(description=f"Runner for {SKILL_SPEC['slug']}")
    parser.add_argument("--info", action="store_true")
    parser.add_argument("--checklist", action="store_true")
    parser.add_argument("--template", metavar="FILE")
    parser.add_argument("--validate", metavar="FILE")
    parser.add_argument("--runbook", metavar="FILE")
    args = parser.parse_args()

    if args.template:
        out_path = Path(args.template)
        out_path.write_text(json.dumps(build_template(), indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
        print(f"Wrote starter input template to {out_path}")
        return 0
    if args.validate:
        data = json.loads(Path(args.validate).read_text(encoding="utf-8"))
        report = validate_payload(data)
        print(json.dumps(report, indent=2, ensure_ascii=False))
        return 0 if report["ready"] else 2
    if args.runbook:
        data = json.loads(Path(args.runbook).read_text(encoding="utf-8"))
        print(render_runbook(data))
        return 0
    if args.checklist:
        for idx, chk in enumerate(SKILL_SPEC["checklist"], start=1):
            print(f"{idx}. [ ] {chk}")
        return 0

    print(json.dumps({
        "id": SKILL_SPEC["id"],
        "slug": SKILL_SPEC["slug"],
        "title": SKILL_SPEC["title"],
        "category": SKILL_SPEC["category"],
        "requiredInputCount": len(SKILL_SPEC["inputsRequired"]),
        "workflowStepCount": len(SKILL_SPEC["workflowSteps"]),
    }, indent=2, ensure_ascii=False))
    return 0


if __name__ == "__main__":
    sys.exit(main())
