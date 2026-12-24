---
title: "Security Business Case & ROI Brief"
category: "Executive"
summary: "Frame a new security tool, automation initiative, or headcount request in terms of risk reduction, time saved, and ROI."
roles: ["CISO", "Security Director", "Principal Engineer"]
testedModels: ["Claude", "GPT", "Gemini", "Copilot"]
lastVerified: "2026-12"
redactionWarning: "Do not include confidential vendor discount terms or sensitive internal budget figures."
variables: ["PROPOSAL_SUMMARY", "BUSINESS_PROBLEM", "ESTIMATED_COST_AND_EFFORT"]
outputFormat: "Executive Proposal"
presets:
  PROPOSAL_SUMMARY:
    - label: "Vulnerability Deduplication & Correlation Tool"
      value: "Deploy automated vulnerability correlation/deduplication across multiple scanners (Qualys, Rapid7, cloud CSPM)."
    - label: "Automated Patching & Exception Workflow"
      value: "Integrate VM findings directly with ITSM (ServiceNow/Jira) for automated SLA tracking and exception workflows."
    - label: "Dedicated AppSec / SAST-DAST Pipeline Gate"
      value: "Embed automated SAST/SCA checks in CI/CD pipelines to catch critical issues before production."
---
Create a concise, executive-ready business case brief for this security initiative:

Proposal:
{{PROPOSAL_SUMMARY}}

Current problem & risk exposure:
{{BUSINESS_PROBLEM}}

Estimated cost / effort (approx.):
{{ESTIMATED_COST_AND_EFFORT}}

Include:
1. One-Paragraph Executive Ask
2. Business Risk of Doing Nothing
3. Expected Outcomes (hours saved, MTTR improvement, audit readiness)
4. Phased 30-60-90 Day Rollout Outline
5. Clear Decision Options (Approve Full / Pilot First / Defer)
