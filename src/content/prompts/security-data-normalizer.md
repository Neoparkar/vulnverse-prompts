---
title: "Security Data Normalizer"
category: "VMS"
summary: "Map messy CSV/JSON exports from Qualys, Tenable, Rapid7, or CSPM tools into one unified schema."
roles: ["VM Engineer", "Security Data Analyst"]
testedModels: ["Claude", "GPT", "Gemini", "Copilot"]
lastVerified: "2026-12"
redactionWarning: "Send only column headers and 2–3 anonymized sample rows. Strip hostnames, IPs, and account IDs."
variables: ["SOURCE_TOOLS", "SAMPLE_EXPORT", "TARGET_SCHEMA"]
untrustedInputVar: "SAMPLE_EXPORT"
outputFormat: "Field Mapping Table + Mapping Script"
presets:
  SOURCE_TOOLS:
    - label: "Qualys + Tenable + Rapid7"
      value: "Mixed vulnerability scanner exports (Qualys VMDR, Tenable, Rapid7 InsightVM)"
    - label: "CSPM + Container Scanner"
      value: "Cloud posture / container scan exports (e.g., Prisma Cloud, Trivy, AWS Security Hub)"
  TARGET_SCHEMA:
    - label: "Unified VM Triage Schema"
      value: "source_tool, asset_id, cve_id, severity_normalized, cvss, kev_flag, status, first_seen, last_seen, owner_team, remediation_hint"
    - label: "Executive Rollup Schema"
      value: "business_unit, asset_tier, severity_bucket, finding_count, overdue_sla_count, top_fix_group"
---
You are a Security Data Engineer normalizing exports from:
{{SOURCE_TOOLS}}

Target unified schema:
{{TARGET_SCHEMA}}

Sample headers / anonymized rows:
{{SAMPLE_EXPORT}}

Output:
1. **Field Mapping Table** (Source Column | Target Field | Transformation / Fallback Rule)
2. **Normalization Edge Cases** (severity scale mismatches, missing CVEs, date/timezone formats, duplicate asset keys)
3. **Copy-Ready Mapping Script** (compact PowerShell or Python snippet producing clean UTF-8 CSV/JSON)
4. **Data Quality Checks** to run before feeding dashboards or executive reports