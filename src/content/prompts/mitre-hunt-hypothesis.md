---
title: "MITRE ATT&CK & Hunt Hypothesis Builder"
category: "SOC"
summary: "Map observed behaviors or CVEs to ATT&CK techniques, testable hunting hypotheses, and starter queries."
roles: ["Threat Hunter", "SOC Analyst", "Detection Engineer"]
testedModels: ["Claude", "GPT", "Gemini", "Copilot"]
lastVerified: "2026-12"
redactionWarning: "Remove internal hostnames, usernames, and live incident IPs before pasting telemetry details."
variables: ["TELEMETRY_SOURCE", "OBSERVATION", "OUTPUT_DEPTH"]
untrustedInputVar: "OBSERVATION"
outputFormat: "ATT&CK Mapping + Hunt Plan"
presets:
  TELEMETRY_SOURCE:
    - label: "Windows / EDR (Defender, CrowdStrike)"
      value: "Windows Event Logs + EDR process, command-line, registry, and network telemetry"
    - label: "Cloud / Identity (Entra ID, AWS CloudTrail)"
      value: "Identity sign-in logs, OAuth/token grants, and cloud control-plane audit logs"
  OUTPUT_DEPTH:
    - label: "Rapid Hunt Sprint (1–2h)"
      value: "Top 3 testable hypotheses with quick starter queries and clear true/false positive pivots."
    - label: "Deep Threat Brief"
      value: "Full ATT&CK kill-chain mapping, data source gaps, hunt queries, and hardening recommendations."
---
You are a senior Threat Hunter using telemetry from:
{{TELEMETRY_SOURCE}}

Scope:
{{OUTPUT_DEPTH}}

Observed behavior, intel note, or CVE context:
{{OBSERVATION}}

Rules:
- Cite ATT&CK tactic/technique IDs only when confident; mark uncertain mappings as [Verify ID].
- Label field names that vary by SIEM/EDR schema clearly.

Output:
1. **MITRE ATT&CK Mapping Table** (Tactic | Technique | Confidence | Why It Fits)
2. **Testable Hunting Hypotheses** (numbered, falsifiable statements)
3. **Starter Query Logic** (pseudocode + KQL/SPL structure)
4. **Likely Benign Noise / False Positives** to filter out
5. **Telemetry Gaps** to note if no data source exists