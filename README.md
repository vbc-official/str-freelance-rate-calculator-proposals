# Setting Profitable Freelance Rates, Retainers, and Scope Protection (Tính đơn giá Freelance có lãi, gói Retainer và điều khoản bảo vệ phạm vi)

> **Category / Danh mục:** Startup, SaaS & Business Finance | **Repository:** `vbc-official/str-freelance-rate-calculator-proposals` | **License:** MIT

- **EN:** Calculates sustainable freelance and solo-consultant hourly, project, and retainer rates factoring in non-billable time, taxes, benefits, and scope-protection clauses.
- **VI:** **Tính đơn giá Freelance có lãi, gói Retainer và điều khoản bảo vệ phạm vi** - Tính toán mức phí theo giờ, theo dự án và gói duy trì bền vững cho freelancer và chuyên gia độc lập dựa trên thời gian không tính phí, thuế, phúc lợi và điều khoản chống phình việc.

---

## 1. Overview & Core Capabilities / Tổng quan & Chức năng

This bilingual SEO skill equips AI agents and practitioners with a complete, repeatable execution workflow for **Setting Profitable Freelance Rates, Retainers, and Scope Protection** (**Tính đơn giá Freelance có lãi, gói Retainer và điều khoản bảo vệ phạm vi**):
1. **Input Schema Enforcement / Kiểm tra đầu vào:** Validates 4 required input fields before execution begins.
2. **Structured 5-Step Workflow / Quy trình 5 bước chuẩn:** Guides execution from discovery and standards checks through final deliverable generation.
3. **Guardrails & Quality Gate / Kiểm soát chất lượng:** Enforces domain rules, highlights common failure modes, and provides a 4-item verification checklist.

## 2. When to Use & Sample Prompts / Khi nào sử dụng & Câu lệnh mẫu

- Setting rates for independent consulting, fractional executive work, or freelance engineering/design.
- Transitioning from underpriced hourly billing to value-based project or monthly retainer packages.
- Drafting proposals with clear deliverables, revision caps, and payment milestones.

**Sample Prompts (EN / VI):**
- *"Use `str-freelance-rate-calculator-proposals` to execute Setting Profitable Freelance Rates, Retainers, and Scope Protection for my current project."*
- *"Áp dụng skill `str-freelance-rate-calculator-proposals` (Tính đơn giá Freelance có lãi, gói Retainer và điều khoản bảo vệ phạm vi) cho dự án hiện tại và xuất checklist nghiệm thu."*
- *"Generate the required input template and verification checklist for Setting Profitable Freelance Rates, Retainers, and Scope Protection."*

## 3. Core Principles & Standards / Nguyên tắc & Tiêu chuẩn

- A freelancer cannot bill 2,000 hours a year; price rates assuming realistic billable capacity (~1,000-1,250 hours/year after admin, sales, and PTO).
- Cover self-employment taxes, health insurance, software, and unbilled downtime before comparing to a W-2 salary.
- Anchor proposals to client business outcomes and cap revisions/meetings explicitly.

## 4. Required Inputs / Dữ liệu đầu vào

| Input Field | Requirement & Format |
| :--- | :--- |
| **Target Annual Take-Home** | Desired net personal income after business expenses and self-employment taxes. |
| **Business Overhead & Taxes** | Annual software, equipment, insurance, accounting, and estimated tax rate (25-35%). |
| **Realistic Billable Hours** | Expected billable hours per week (typically 20-28 hrs) * working weeks (46-48). |
| **Project Scope & Client Value** | Deliverables, timeline, revision rounds, and estimated business impact for the client. |

**Sample JSON Payload (`input.json`):**
```json
{
  "Target Annual Take-Home": "<Desired net personal income after business expen>",
  "Business Overhead & Taxes": "<Annual software, equipment, insurance, accountin>",
  "Realistic Billable Hours": "<Expected billable hours per week (typically 20-2>",
  "Project Scope & Client Value": "<Deliverables, timeline, revision rounds, and est>"
}
```

## 5. Step-by-Step Workflow / Quy trình thực hiện từng bước

### Step 1: Calculate Minimum Viable Hourly Rate
  - Compute Total Annual Revenue Needed = (Target Net Income / (1 - Effective Tax Rate)) + Annual Business Overhead + Benefits.
  - Divide Total Annual Revenue Needed by realistic annual billable hours (e.g., 1,100 hrs) to establish your hard floor rate.

### Step 2: Design Value-Based Project and Retainer Tiers
  - Convert hourly floor into fixed-fee packages with a 20-35% risk/value buffer.
  - Structure 3 proposal options (Core Scope, Recommended Package, Priority/Advisory Retainer) so the client chooses how to engage.

### Step 3: Embed Scope-Protection Guardrails
  - Specify exact deliverables, maximum revision rounds (e.g., 2 rounds), response SLAs, and out-of-scope change-order hourly rate.
  - Define client dependencies (assets, feedback within 3 business days) that pause timelines if delayed.

### Step 4: Set Cash-Safe Payment Terms
  - Require 50% upfront deposit before kickoff and 50% on milestone delivery (or Net 15 on monthly retainers paid on the 1st).
  - Include late-payment fee and work-stoppage clauses for invoices > 15 days overdue.

### Step 5: Review Effective Rate Post-Project
  - Track actual hours spent on every fixed-fee project and compute Effective Hourly Rate (Fee / Actual Hours).
  - Raise base rates by 15-20% whenever utilization exceeds 80% for 2 consecutive months.

## 6. Rules, Formulas & Guardrails / Quy tắc & Định mức kiểm soát

- Minimum Hourly Floor = ((Target Net Pay / (1 - Tax Rate)) + Benefits + Business Overhead) / Annual Billable Hours.
- Quick W-2 Conversion Rule: Minimum Freelance Hourly Rate >= (Equivalent W-2 Annual Salary / 1,000).
- Project Quote = (Estimated Hours * Target Hourly Rate) * 1.25 Scope Risk Buffer.

## 7. Common Pitfalls & Verification Checklist / Lỗi thường gặp & Checklist nghiệm thu

### Common Pitfalls to Avoid
- [!] Dividing desired salary by 2,080 hours, resulting in a rate that pays 40% below equivalent employment after taxes and unbilled sales time.
- [!] Offering 'unlimited revisions' on fixed-fee contracts, destroying effective hourly rate.
- [!] Starting work without a signed scope and 50% deposit.

### Verification Checklist
- [ ] Personal freelance rate calculator (floor rate vs target value rate)
- [ ] 3-option client proposal template (Core / Recommended / Retainer)
- [ ] Scope-protection and change-order clause library
- [ ] 50/50 or upfront retainer billing schedule

## 8. Installation & Repository Layout / Hướng dẫn Cài đặt & Cấu trúc Kho

### Quick Install / Cài đặt nhanh
```bash
git clone https://github.com/vbc-official/str-freelance-rate-calculator-proposals.git
```

- **Antigravity Plugin:** Copy this repository into `%USERPROFILE%\.gemini\config\plugins\str-freelance-rate-calculator-proposals` (Windows) or `~/.gemini/config/plugins/str-freelance-rate-calculator-proposals` (macOS/Linux).
- **Standalone Skill (Antigravity / Claude Code / Codex / Cursor / Gemini CLI):** Copy `skills/str-freelance-rate-calculator-proposals/` into `.agents/skills/str-freelance-rate-calculator-proposals` or `.claude/skills/str-freelance-rate-calculator-proposals`.

### Repository Layout / Cấu trúc tệp
```text
str-freelance-rate-calculator-proposals/
├── SKILL.md                              # Bilingual EN/VI agent instruction specification
├── skills/str-freelance-rate-calculator-proposals/SKILL.md         # Plugin-compatible skill path
├── plugin.json                           # Antigravity plugin manifest
├── README.md                             # Bilingual EN/VI user & SEO guide
└── assets/icon.svg
```

## License / Giấy phép

MIT License - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (VBC).
