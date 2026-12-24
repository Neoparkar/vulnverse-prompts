---
title: "Patch Tuesday Triage Digest"
category: "VMS"
summary: "Select the current Patch Tuesday month or load known zero-days to generate a prioritized P1-P4 remediation matrix."
roles: ["VM Engineer", "Patch Manager"]
testedModels: ["Claude", "GPT", "Gemini", "Copilot"]
lastVerified: "2026-12"
redactionWarning: "Remove internal server inventories, patch ring names, and maintenance window details."
variables: ["RELEASE_MONTH", "RAW_RELEASE_NOTES", "ENVIRONMENT_PRIORITIES"]
untrustedInputVar: "RAW_RELEASE_NOTES"
outputFormat: "Markdown Action Matrix"
quickLoads:
  - label: "Dec 2026 Patch Tuesday (4 Zero-Days)"
    values:
      RELEASE_MONTH: "December 2026 (Released Dec 8, 2026)"
      RAW_RELEASE_NOTES: "Microsoft addressed 1,314 CVEs (105 Critical), including 2 actively exploited zero-days and 2 publicly disclosed zero-days: CVE-2026-139934 (Azure API Management EoP, CVSS 9.8, actively exploited), CVE-2026-145693 (Exchange Server OWA spoofing/XSS, CVSS 9.3, actively exploited, check patch availability for Exchange SE), CVE-2026-20961 (Entra Connect Sync EoP, CVSS 7.2, publicly disclosed), CVE-2026-135312 (Windows Narrator EoP, CVSS 6.8, publicly disclosed). Also 38 Critical Hyper-V CVEs (incl. CVE-2026-116709, CVE-2026-116711) and 4 Critical Exchange RCEs (CVE-2026-118158, CVE-2026-132575, CVE-2026-132569, CVE-2026-132572)."
      ENVIRONMENT_PRIORITIES: "Internet-facing Exchange & Azure services first, then Hyper-V / VBS endpoints, domain-joined servers, and corporate workstations."
presets:
  RELEASE_MONTH:
    - label: "December 2026 (Current — Dec 8, 2026)"
      value: "December 2026 (Released Dec 8, 2026)"
    - label: "November 2026"
      value: "November 2026"
    - label: "October 2026"
      value: "October 2026"
    - label: "Out-of-Cycle / Emergency Advisory"
      value: "Out-of-Cycle Emergency Release (Dec 2026)"
  ENVIRONMENT_PRIORITIES:
    - label: "Enterprise Hybrid (Internet-facing + AD + Azure)"
      value: "Internet-facing Exchange/APIs/firewalls first, then identity (Entra Connect/AD), Hyper-V hosts, servers, and corporate endpoints."
    - label: "Cloud-First / SaaS Heavy"
      value: "Public cloud APIs, identity federation, Kubernetes/containers, then employee macOS/Windows endpoints."
    - label: "Regulated Healthcare / Finance"
      value: "CISA KEV and actively exploited CVEs within 48-72h, clinical/core-banking assets isolated in staging before rollout."
sampleOutput: |
  ### Headline Takeaways (December 2026 Patch Tuesday)
  - **Actively Exploited Zero-Days:** `CVE-2026-139934` (Azure API Management, CVSS 9.8) and `CVE-2026-145693` (Exchange OWA, CVSS 9.3) require immediate triage.
  - **High-Impact Infrastructure:** 38 Critical Hyper-V CVEs and 4 Critical Exchange RCEs warrant prioritized staging validation before production rollout.
  
  | Priority | Product / OS | CVE(s) | Exploit Status | Reboot | Suggested SLA |
  | :--- | :--- | :--- | :--- | :--- | :--- |
  | P1 | Azure API Management | CVE-2026-139934 | Actively Exploited | No | 24-48h |
  | P1 | Exchange Server (OWA) | CVE-2026-145693 | Actively Exploited | Yes | 24-48h |
  | P2 | Entra Connect Sync | CVE-2026-20961 | Publicly Disclosed | Yes | 7 days |
  | P2 | Hyper-V / VBS Hosts | CVE-2026-116709, -116711 | Likely | Yes | 14 days |
  | P3 | Windows Narrator | CVE-2026-135312 | Publicly Disclosed | Yes | 30 days |
  
  **Stakeholder Callout:** Escalate Azure API Management and Exchange SE patch checks to Cloud/Messaging owners today.
---
You are a senior Vulnerability Management engineer preparing a Patch Tuesday triage digest for {{RELEASE_MONTH}}.

Raw release notes / advisory summary:
{{RAW_RELEASE_NOTES}}

Environment priorities:
{{ENVIRONMENT_PRIORITIES}}

Output a prioritized triage digest containing:
1. Headline Takeaways (top 3-5 risks needing immediate attention)
2. Remediation Matrix table with columns: Priority (P1-P4), Product/OS, CVE(s), Exploit Status (Zero-Day/KEV/Likely), Reboot Required, Suggested SLA
3. Known Issues or Rollback Watchouts to test in staging first
4. Recommended Stakeholder Callout (what to escalate to server/app owners today)
