---
title: "Post-Incident RCA Writer"
category: "SOC"
summary: "Turn rough incident notes and a timeline into a structured, blameless post-incident review with preventive actions."
roles: ["SOC Lead", "Incident Commander"]
testedModels: ["Claude", "GPT", "Gemini", "Copilot"]
lastVerified: "2026-12"
redactionWarning: "Remove customer PII, employee names, real IP addresses, and sensitive legal notes."
variables: ["INCIDENT_TYPE", "TIMELINE_NOTES", "ROOT_CAUSE_AND_IMPACT"]
untrustedInputVar: "TIMELINE_NOTES"
outputFormat: "Post-Mortem Report"
presets:
  INCIDENT_TYPE:
    - label: "Phishing / Account Takeover"
      value: "Phishing / Compromised User Account"
    - label: "Unpatched Vulnerability Exploitation"
      value: "Exploitation of Known Vulnerability"
    - label: "Ransomware / Malware Containment"
      value: "Malware / Suspicious Execution Containment"
    - label: "Cloud Misconfiguration / Data Exposure"
      value: "Cloud Misconfiguration / Unintended Exposure"
---
Write a clear, blameless Post-Incident Review (RCA) for a {{INCIDENT_TYPE}} event.

Rough timeline notes:
{{TIMELINE_NOTES}}

Root cause & business impact:
{{ROOT_CAUSE_AND_IMPACT}}

Include:
1. Executive Summary (impact, duration, containment status)
2. Cleaned Chronological Timeline (Detect -> Triage -> Contain -> Recover)
3. Root Cause Analysis (contributing factors using 5-Whys thinking)
4. What Went Well vs. Where Detection/Response Lagged
5. Preventive Action Items table (Action, Owner Role, Priority, Target Window)
