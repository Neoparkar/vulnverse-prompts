---
title: "Shift Handover & SOP / Runbook Generator"
category: "VMS"
summary: "Turn raw end-of-shift notes or ad-hoc steps into a crisp handover brief or repeatable operational SOP."
roles: ["VM Engineer", "SOC Analyst", "Team Lead"]
testedModels: ["Claude", "GPT", "Gemini", "Copilot"]
lastVerified: "2026-12"
redactionWarning: "Remove client names, internal hostnames, ticket URLs, and real email addresses."
variables: ["DOC_MODE", "RAW_NOTES", "NEXT_SHIFT_FOCUS"]
untrustedInputVar: "RAW_NOTES"
outputFormat: "Structured Handover / SOP"
presets:
  DOC_MODE:
    - label: "Shift Handover Brief"
      value: "End-of-shift operational handover brief for the incoming team"
    - label: "Repeatable SOP / Runbook"
      value: "Standard Operating Procedure (SOP) with prerequisites, step-by-step actions, rollback, and verification"
  NEXT_SHIFT_FOCUS:
    - label: "Active P1 / KEV Watch"
      value: "Highlight open critical tickets, pending change approvals, and deadlines due in the next 12 hours."
    - label: "Onboarding / Audit-Ready"
      value: "Write clearly enough that a new engineer can execute the procedure without verbal context."
---
You are a Principal Security Operations Engineer creating a:
{{DOC_MODE}}

Focus / Audience guidance:
{{NEXT_SHIFT_FOCUS}}

Raw notes / steps:
{{RAW_NOTES}}

Rules:
- Preserve exact IDs, statuses, and timestamps from the notes; do not invent owners, ETAs, or ticket outcomes (mark missing items as [TBD]).
- Remove duplicate chatter and fluff.

Output:
- If Shift Handover Brief:
  1. **Immediate Watchlist (Next 12h)**
  2. **Open P1 / SLA-At-Risk Items** (Table: Item | Status | Owner | Next Action)
  3. **Pending Approvals / External Dependencies**
  4. **Completed This Shift** (max 4 bullets)
- If SOP / Runbook:
  1. **Purpose & Scope**
  2. **Prerequisites & Access Needed**
  3. **Step-by-Step Procedure** (numbered, verifiable)
  4. **Verification / Rollback**
  5. **Common Failure Modes**