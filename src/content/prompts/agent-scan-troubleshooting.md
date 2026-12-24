---
title: "Cloud Agent & Scan Troubleshooting"
category: "VMS"
summary: "Diagnose common vulnerability scanner and Cloud Agent failures (auth, stale check-ins, cloned UUIDs, GPO blocks)."
roles: ["VM Engineer", "Platform Admin"]
testedModels: ["Claude", "GPT", "Gemini", "Copilot"]
lastVerified: "2026-12"
redactionWarning: "Remove real hostnames, internal IPs, activation IDs, and proxy credentials."
variables: ["PLATFORM", "FAILURE_SCENARIO", "SYMPTOMS_OR_LOGS", "OS_TYPE"]
untrustedInputVar: "SYMPTOMS_OR_LOGS"
outputFormat: "Diagnostic Checklist"
presets:
  PLATFORM:
    - label: "Qualys Cloud Agent / Scanner"
      value: "Qualys VMDR Cloud Agent & Scanner Appliance"
    - label: "Rapid7 Insight Agent"
      value: "Rapid7 InsightVM / Insight Agent"
    - label: "Tenable Nessus Agent"
      value: "Tenable.io / Nessus Agent"
  FAILURE_SCENARIO:
    - label: "Stale Agent Check-In (>7 Days)"
      value: "Agent installed and running, but last check-in to cloud platform is stale (>7 days)."
    - label: "Cloned VM Agent UUID Duplicate"
      value: "Multiple VMs reporting under the same agent UUID after cloning from a golden image."
    - label: "Authenticated Scan Failing (GPO / WinRM / SSH)"
      value: "Unauthenticated scan works, but authenticated scan fails after recent GPO or credential rotation."
    - label: "Stale Library / False Version Detection"
      value: "Scanner flags an outdated package or library even after remediation or removal."
  OS_TYPE:
    - label: "Windows Server / Workstation"
      value: "Windows Server / Windows 11"
    - label: "Linux (RHEL / Ubuntu / Amazon Linux)"
      value: "Linux (RHEL / Ubuntu / Amazon Linux)"
    - label: "Mixed Fleet"
      value: "Mixed Windows and Linux"
---
You are a senior Vulnerability Management platform engineer troubleshooting {{PLATFORM}} on {{OS_TYPE}}.

Failure scenario:
{{FAILURE_SCENARIO}}

Observed symptoms or sanitized log snippets:
{{SYMPTOMS_OR_LOGS}}

Provide:
1. Top 3 most likely root causes (ordered by probability)
2. Step-by-step verification commands to isolate the issue
3. Exact remediation steps (including preventive fix for golden images/GPOs if applicable)
4. Confirmation check to verify clean reporting back in the console
