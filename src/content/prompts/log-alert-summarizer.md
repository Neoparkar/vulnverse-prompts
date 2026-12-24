---
title: "SOC Log & Alert Summarizer"
category: "SOC"
summary: "Pick your alert source and paste sanitized logs to extract a timeline, IOCs, ATT&CK mapping, and containment steps."
roles: ["SOC Analyst", "Incident Responder"]
testedModels: ["Claude", "GPT", "Gemini", "Copilot"]
lastVerified: "2026-12"
redactionWarning: "Sanitize internal usernames, hostnames, private IPs, tokens, and personal data before pasting."
variables: ["ALERT_SOURCE", "SANITIZED_LOGS", "ASSET_ROLE"]
untrustedInputVar: "SANITIZED_LOGS"
outputFormat: "Triage Summary"
presets:
  ALERT_SOURCE:
    - label: "Windows Event Logs / Sysmon"
      value: "Windows Event Logs / Sysmon"
    - label: "Microsoft Defender / CrowdStrike EDR"
      value: "EDR Alert (Defender / CrowdStrike / SentinelOne)"
    - label: "Firewall / WAF / Reverse Proxy"
      value: "Perimeter Firewall / WAF / Reverse Proxy"
    - label: "Entra ID / Okta Sign-In Logs"
      value: "Identity Provider Sign-In & Audit Logs"
    - label: "CloudTrail / Azure Activity Logs"
      value: "Cloud Control-Plane Audit Logs"
  ASSET_ROLE:
    - label: "Domain Controller / Identity Server"
      value: "Tier-0 Identity / Domain Controller"
    - label: "Internet-Facing Web / API Server"
      value: "Internet-facing production web/API host"
    - label: "Standard Employee Workstation"
      value: "Managed employee laptop/workstation"
---
You are a Tier-2 SOC Analyst triaging an alert from {{ALERT_SOURCE}}.

Affected asset role / context:
{{ASSET_ROLE}}

Sanitized log lines / alert payload:
{{SANITIZED_LOGS}}

Output a concise triage summary with:
1. Event Timeline (chronological, UTC if timestamps are present)
2. Extracted Indicators (IPs, domains, hashes, commands, user agents — defanged where appropriate)
3. Likely MITRE ATT&CK Tactics & Techniques (mark confidence as Low/Med/High)
4. Benign vs. Malicious Hypotheses (what to check to rule out a false positive)
5. Recommended Next Containment & Hunting Steps
