#!/usr/bin/env bash
set -euo pipefail

SKILL_ID="397"
SKILL_SLUG="str-freelance-rate-calculator-proposals"
REPO_URL="https://github.com/vbc-official/str-freelance-rate-calculator-proposals.git"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

show_help() {
  cat <<EOF
Usage: bash scripts/quickstart.sh [--info | --inputs | --checklist | --template FILE | --validate FILE | --install DIR]
Skill: [${SKILL_ID}] ${SKILL_SLUG}
EOF
}

show_info() {
  printf 'Skill ID: %s\n' "${SKILL_ID}"
  printf 'Slug:     %s\n' "${SKILL_SLUG}"
  printf 'Repo:     %s\n' "${REPO_URL}"
}

show_inputs() {
  printf 'Required inputs for %s:\n' "${SKILL_SLUG}"
  printf '  - %s: %s\n' "Target Annual Take-Home" "Desired net personal income after business expenses and self-employment taxes."
  printf '  - %s: %s\n' "Business Overhead & Taxes" "Annual software, equipment, insurance, accounting, and estimated tax rate (25-35%)."
  printf '  - %s: %s\n' "Realistic Billable Hours" "Expected billable hours per week (typically 20-28 hrs) * working weeks (46-48)."
  printf '  - %s: %s\n' "Project Scope & Client Value" "Deliverables, timeline, revision rounds, and estimated business impact for the client."
}

show_checklist() {
  printf 'Verification checklist for %s:\n' "${SKILL_SLUG}"
  printf '%s\n' "1. [ ] Personal freelance rate calculator (floor rate vs target value rate)"
  printf '%s\n' "2. [ ] 3-option client proposal template (Core / Recommended / Retainer)"
  printf '%s\n' "3. [ ] Scope-protection and change-order clause library"
  printf '%s\n' "4. [ ] 50/50 or upfront retainer billing schedule"
}

MODE="${1:---info}"
case "${MODE}" in
  --help|-h) show_help ;;
  --info) show_info ;;
  --inputs) show_inputs ;;
  --checklist) show_checklist ;;
  --template)
    OUT_FILE="${2:-input-template.json}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --template "${OUT_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --template "${OUT_FILE}"; fi
    ;;
  --validate)
    IN_FILE="${2:?Missing input JSON file path}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --validate "${IN_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --validate "${IN_FILE}"; fi
    ;;
  --install)
    TARGET_DIR="${2:-.agents/skills/${SKILL_SLUG}}"
    git clone "${REPO_URL}" "${TARGET_DIR}"
    ;;
  *)
    show_help
    exit 1
    ;;
esac
