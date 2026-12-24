---
title: "False-Positive & Exception Memo"
category: "VMS"
summary: "Draft a GRC-ready risk acceptance or false-positive justification memo from preset scenarios or custom findings."
roles: ["VM Engineer", "GRC Analyst"]
testedModels: ["Claude", "GPT", "Gemini", "Copilot"]
lastVerified: "2026-12"
redactionWarning: "Strip real hostnames, internal IP addresses, ticket owner emails, and client names."
variables: ["FINDING_SUMMARY", "DETERMINATION_TYPE", "TECHNICAL_EVIDENCE", "COMPENSATING_CONTROLS", "EXPIRY_WINDOW"]
untrustedInputVar: "FINDING_SUMMARY"
outputFormat: "GRC Memo"
presets:
  DETERMINATION_TYPE:
    - label: "False Positive (Backported Linux Patch)"
      value: "False Positive — OS vendor backported security fix not reflected in version banner"
    - label: "False Positive (Mitigated / Disabled Component)"
      value: "False Positive — Vulnerable feature/service is disabled or not installed"
    - label: "Temporary Risk Exception (30 Days)"
      value: "Temporary Risk Exception (30-day remediation deferral pending change window)"
    - label: "Temporary Risk Exception (90 Days)"
      value: "Temporary Risk Exception (90-day deferral pending major upgrade)"
  COMPENSATING_CONTROLS:
    - label: "Internal-only + WAF + EDR Monitoring"
      value: "Asset is internal-only (no public route), protected by WAF/IPS rules, restricted via firewall ACLs, and monitored by EDR."
    - label: "Network Segmented + MFA"
      value: "Isolated in restricted VLAN with MFA required for admin access and heightened SIEM alerting."
  EXPIRY_WINDOW:
    - label: "30 days"
      value: "30 days"
    - label: "60 days"
      value: "60 days"
    - label: "90 days (Quarterly Review)"
      value: "90 days (subject to quarterly GRC review)"
sampleOutput: |
  ### 1. Request Summary & Scope
  - **Type:** False Positive - OS vendor backported security fix not reflected in version banner.
  - **Scope:** Redacted Linux application server tier (`[HOST_GROUP_1]`).
  
  ### 2. Technical Justification
  Package inspection confirms the vendor-maintained RPM/DEB release incorporates the upstream security patch via backporting. Automated banner-based detection flagged the base upstream version string only.
  
  ### 3. Residual Risk & Compensating Controls
  Residual risk is assessed as **Low**. Hosts remain internal-only behind firewall ACLs and monitored by EDR.
  
  ### 4. Revalidation & Sign-Off
  Re-evaluate during the next quarterly review or after major OS upgrade.
  Approver: Security Engineering Lead | Date: YYYY-MM-DD | Conditions: None
---
Draft a concise, audit-ready memo for a {{DETERMINATION_TYPE}} covering the vulnerability finding below.

Scan finding:
{{FINDING_SUMMARY}}

Supporting technical evidence:
{{TECHNICAL_EVIDENCE}}

Compensating controls currently in place:
{{COMPENSATING_CONTROLS}}

Requested review / expiration window: {{EXPIRY_WINDOW}}

Include these sections:
1. Request Summary & Scope
2. Technical Justification (clear, evidence-based, non-defensive)
3. Residual Risk Assessment (with compensating controls factored in)
4. Revalidation & Expiration Criteria
5. Sign-off Block (Approver Role, Date, Conditions)
