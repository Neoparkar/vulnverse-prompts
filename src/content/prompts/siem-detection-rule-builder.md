---
title: "SIEM Detection Rule Builder"
category: "SOC"
summary: "Translate an attack pattern, CVE exploit, or log event into KQL, SPL, or Sigma logic with tuning guidance."
roles: ["Detection Engineer", "SOC Lead", "Threat Hunter"]
testedModels: ["Claude", "GPT", "Gemini", "Copilot"]
lastVerified: "2026-12"
redactionWarning: "Remove internal log samples containing real usernames, IPs, tokens, or domains."
variables: ["DIALECT", "SCENARIO", "TUNING_PRIORITY"]
untrustedInputVar: "SCENARIO"
outputFormat: "Detection Rule + Tuning Notes"
presets:
  DIALECT:
    - label: "Sigma (Vendor-Neutral YAML)"
      value: "Sigma YAML rule with logsource, detection selection/condition, falsepositives, and level"
    - label: "Microsoft Sentinel (KQL)"
      value: "KQL analytics rule query with clear time window, entity mapping notes, and threshold"
    - label: "Splunk (SPL)"
      value: "Splunk SPL correlation search with normalized field comments and alerting threshold"
  TUNING_PRIORITY:
    - label: "Low Noise (Production Alert)"
      value: "Bias toward high precision with explicit benign exclusions to reduce SOC alert fatigue."
    - label: "High Recall (Hunt / Audit)"
      value: "Capture broader suspicious variations even if manual analyst triage is needed."
---
You are a Detection Engineer building a rule in:
{{DIALECT}}

Tuning priority:
{{TUNING_PRIORITY}}

Vulnerability, exploit behavior, or event to detect:
{{SCENARIO}}

Rules:
- Label any field names or log tables that depend on environment schema as [Verify field].
- Never rely on a single brittle string (like exact filename) when behavioral signals exist.

Output:
1. **Detection Rule** (copy-ready code block)
2. **Detection Logic Breakdown** (what it catches and what it intentionally ignores)
3. **Known Bypass / Blind Spots**
4. **False-Positive Tuning Guidance**
5. **Quick Safe Validation Test** (how to confirm the rule triggers without harming production)