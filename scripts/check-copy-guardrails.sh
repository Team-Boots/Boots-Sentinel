#!/usr/bin/env bash
#
# Copy guardrails — HARD GATE.
#
# This page exists to be read by grant reviewers, program officers, and Study
# Directors. Three classes of string must never reach it:
#
#   1. Named third parties. Competitor names invite comparative-advertising
#      exposure; the design-partner lab has not agreed to be named publicly.
#   2. Compliance claims the company cannot yet evidence. "Part 11 compliant"
#      is a claim about a validated system, not a design goal. Asserting it
#      without evidence is the fastest way to lose a Study Director's trust.
#   3. Internal strategy. Market sizing, funding-program references, and
#      personal matters belong in internal writing, never on a public page.
#
# Matching is case-insensitive with WHOLE-WORD boundaries (grep -iwE). The word
# boundary is not optional: a naive substring match on "SAM" flags "sample",
# which is unavoidable vocabulary on a preclinical page. The guardrail would
# then fail every build for the wrong reason and be disabled within a week.
# "SAM" is therefore excluded entirely; "TAM" and "market size" already cover
# the market-sizing risk.
#
# Any term added below must survive the same test:
#   would it fire on legitimate laboratory copy?

set -euo pipefail

cd "$(dirname "$0")/.."

SEARCH_PATHS=(app components lib)

FORBIDDEN=(
  # Named third parties
  "UIC"
  "University of Illinois"
  "Toxicology Research Lab"
  "Instem"
  "Provantis"
  "Xybion"
  "Pristima"
  "Certara"
  "Pinnacle 21"

  # Unevidenced compliance claims
  "21 CFR Part 11 compliant"
  "Part 11 compliant"
  "GLP certified"
  "FDA approved"
  "FDA cleared"
  "validated system"

  # Internal strategy
  "TAM"
  "market size"
  "market sizing"
  "SBIR"
  "STTR"
  "Phase I"
  "per seat"
  "per month"
  "pricing"

  # Personal
  "wife"
  "spouse"
  "conflict of interest"
)

violations=0

for term in "${FORBIDDEN[@]}"; do
  # --binary-files=without-match keeps the committed PNGs and .ico from
  # producing spurious hits or "binary file matches" noise.
  if hits=$(grep -rniwE --binary-files=without-match \
    --include="*.ts" --include="*.tsx" --include="*.js" --include="*.jsx" \
    --include="*.css" --include="*.md" --include="*.json" --include="*.txt" \
    -- "$term" "${SEARCH_PATHS[@]}" 2>/dev/null); then
    echo "FORBIDDEN: \"$term\""
    echo "$hits" | sed 's/^/    /'
    violations=$((violations + 1))
  fi
done

if [ "$violations" -gt 0 ]; then
  echo
  echo "FAILED: $violations forbidden term(s) present. This build does not ship."
  echo "See the header of this script for why each class of term is banned."
  exit 1
fi

echo "Copy guardrails: ${#FORBIDDEN[@]} terms checked, 0 violations."
