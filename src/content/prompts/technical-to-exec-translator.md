---
title: "Technical-to-Exec Risk Translator"
category: "Executive"
summary: "Turn raw vulnerability counts, SLA breaches, and open criticals into a crisp leadership-ready risk briefing."
roles: ["VM Lead", "CISO / Director", "Principal Engineer"]
testedModels: ["Claude", "GPT", "Gemini", "Copilot"]
lastVerified: "2026-12"
redactionWarning: "Do not include sensitive client names, exploitable unpatched host lists, or confidential incidents."
variables: ["REPORTING_PERIOD", "RAW_METRICS", "KEY_DECISIONS_NEEDED"]
untrustedInputVar: "RAW_METRICS"
outputFormat: "Executive Briefing"
sampleOutput: |
  ### Overall Posture Headline
  Overall vulnerability exposure decreased this cycle, with actively exploited findings addressed within SLA; two legacy system groups remain the primary focus for next month.
  
  ### 5-Bullet Executive Summary
  - **Critical Risk Reduction:** Remediated high-exposure internet-facing findings ahead of target SLA.
  - **SLA Performance:** Core server fleet remained aligned with patching targets; non-standard legacy hosts drove overdue counts.
  - **Root Cause Driver:** Deferred weekend change windows on business-critical apps slowed reboot-required patches.
  - **Exception Hygiene:** Temporary risk exceptions were documented with compensating controls and 30-90 day expirations.
  - **Next Focus:** Secure maintenance windows for the remaining legacy tier next cycle.
---
Translate the following technical security metrics for {{REPORTING_PERIOD}} into a concise executive briefing.

Raw metrics & operational notes:
{{RAW_METRICS}}

Decisions or support needed from leadership:
{{KEY_DECISIONS_NEEDED}}

Write:
1. Overall Posture Headline (1 clear sentence)
2. 5-Bullet Executive Summary focused on business risk, SLA trend, and root-cause drivers (no tool jargon)
3. Wins / Risk Reduction Achieved this period
4. Key Escalations & Decisions Needed (with owner and target date placeholders)
