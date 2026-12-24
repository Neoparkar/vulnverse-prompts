---
title: "Plain-English to QQL / Query Translator"
category: "VMS"
summary: "Select your target platform (Qualys QQL, Rapid7, Tenable, KQL, SPL) and common search criteria to generate accurate queries."
roles: ["VM Engineer", "SOC Analyst"]
testedModels: ["Claude", "GPT", "Gemini", "Copilot"]
lastVerified: "2026-12"
redactionWarning: "Do not include real customer names, internal CIDR blocks, or confidential tag values."
variables: ["TARGET_PLATFORM", "CRITERIA", "EXTRA_CONSTRAINTS"]
outputFormat: "Query + Explanation"
presets:
  TARGET_PLATFORM:
    - label: "Qualys VMDR (QQL)"
      value: "Qualys VMDR (QQL)"
    - label: "Microsoft Defender / Sentinel (KQL)"
      value: "Microsoft Defender / Sentinel (KQL)"
    - label: "Splunk (SPL)"
      value: "Splunk (SPL)"
    - label: "Rapid7 InsightVM"
      value: "Rapid7 InsightVM Query Builder"
    - label: "Tenable.io / Tenable.sc"
      value: "Tenable Filter Syntax"
  CRITERIA:
    - label: "Active Criticals with CISA KEV & patch available"
      value: "Active or reopened vulnerabilities with severity 5 (Critical), listed in CISA KEV, and patchable."
    - label: "Internet-facing hosts with stale Cloud Agent (>7 days)"
      value: "Assets tagged Internet-Facing whose Cloud Agent last check-in is older than 7 days."
    - label: "Open CVEs by specific CVE list"
      value: "Assets affected by CVE-2026-139934 or CVE-2026-145693 excluding retired/decommissioned assets."
sampleOutput: |
  ```text
  vulnerabilities.status: [ACTIVE, REOPENED]
  and vulnerabilities.vulnerability.severity: 5
  and vulnerabilities.vulnerability.cisaKev: true
  and vulnerabilities.vulnerability.patchAvailable: true
  ```
  
  ### Operator Breakdown
  - `vulnerabilities.status: [ACTIVE, REOPENED]` - filters out already fixed/ignored findings.
  - `severity: 5` - targets Critical findings in Qualys VMDR.
  - `cisaKev: true` - restricts results to the CISA Known Exploited Vulnerabilities catalog.
  
  ### Caveats to Double-Check
  Confirm exact field names in your tenant QQL autocomplete, as token names can vary slightly by module/release.
---
Translate the following asset/vulnerability search criteria into valid {{TARGET_PLATFORM}} query syntax.

Criteria:
{{CRITERIA}}

Additional constraints:
{{EXTRA_CONSTRAINTS}}

Output:
1. The exact copy-pasteable query in a code block.
2. A brief breakdown of each operator used.
3. Common pitfalls or syntax caveats to double-check before running at scale.
