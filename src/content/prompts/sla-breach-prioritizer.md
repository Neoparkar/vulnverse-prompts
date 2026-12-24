---
title: "SLA Breach & Backlog Prioritizer"
category: "VMS"
summary: "Group overdue vulnerability backlogs into actionable remediation waves based on exploitability, exposure, and owner team."
roles: ["VM Engineer", "VM Lead"]
testedModels: ["Claude", "GPT", "Gemini", "Copilot"]
lastVerified: "2026-12"
redactionWarning: "Remove client names, internal asset names, and real owner email addresses."
variables: ["SLA_POLICY", "BACKLOG_SUMMARY", "CONSTRAINTS"]
untrustedInputVar: "BACKLOG_SUMMARY"
outputFormat: "Wave Plan + Action Table"
presets:
  SLA_POLICY:
    - label: "Standard (KEV 72h, Crit 7-14d, High 30d)"
      value: "CISA KEV: 72 hours | Critical: 7-14 days | High: 30 days | Medium: 90 days"
    - label: "Regulated Enterprise (Crit 15d, High 30d, Med 60d)"
      value: "Critical: 15 days | High: 30 days | Medium: 60 days | Low: 180 days"
  CONSTRAINTS:
    - label: "Limited Weekend Change Window"
      value: "Production reboots restricted to weekend maintenance windows; zero-downtime fixes can run mid-week."
    - label: "Freeze Period / Peak Business Season"
      value: "Change freeze in effect; only actively exploited or internet-facing critical fixes get emergency approval."
---
You are a Vulnerability Management Lead triaging an overdue remediation backlog against our SLA policy:
{{SLA_POLICY}}

Overdue backlog summary:
{{BACKLOG_SUMMARY}}

Operational constraints:
{{CONSTRAINTS}}

Output:
1. Recommended Remediation Waves (Wave 1: Immediate 48-72h, Wave 2: Next 14d, Wave 3: 30d cleanup)
2. Prioritized Action Table (Wave, Vulnerability Group, Fix Type, Reboot Needed, Target Team)
3. Candidates for Exception / Compensating Control deferral where patching cannot meet SLA
