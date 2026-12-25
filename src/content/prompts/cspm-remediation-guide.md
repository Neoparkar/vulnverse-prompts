---
title: "CSPM Alert to Terraform / CLI Fix"
category: "CSPM"
summary: "Turn Prisma Cloud, Wiz, or Defender for Cloud alerts into safe Terraform, CLI fixes, and validation commands."
roles: ["Cloud Security Engineer", "DevSecOps"]
testedModels: ["Claude", "GPT", "Gemini", "Copilot"]
lastVerified: "2026-12"
redactionWarning: "Mask real cloud account IDs, subscription IDs, bucket names, and resource ARNs."
variables: ["CSPM_PLATFORM", "ALERT_NAME", "CLOUD_AND_IAC", "RESOURCE_CONTEXT"]
untrustedInputVar: "CLOUD_AND_IAC"
outputFormat: "Remediation Playbook + IaC"
presets:
  CSPM_PLATFORM:
    - label: "Wiz"
      value: "Wiz"
    - label: "Palo Alto Prisma Cloud"
      value: "Palo Alto Prisma Cloud"
    - label: "Microsoft Defender for Cloud"
      value: "Microsoft Defender for Cloud"
    - label: "AWS Security Hub"
      value: "AWS Security Hub"
  CLOUD_AND_IAC:
    - label: "AWS + Terraform"
      value: "AWS (Terraform)"
    - label: "Azure + Terraform / Bicep"
      value: "Azure (Terraform / Bicep)"
    - label: "GCP + Terraform"
      value: "GCP (Terraform)"
  ALERT_NAME:
    - label: "Publicly Accessible Storage Bucket / Container"
      value: "Storage bucket allows public read/list access"
    - label: "Unrestricted Security Group (0.0.0.0/0 on 22/3389)"
      value: "Security group / NSG exposes SSH (22) or RDP (3389) to 0.0.0.0/0"
    - label: "Unencrypted Database / Snapshot"
      value: "Managed database or snapshot missing encryption at rest"
---
Generate a safe remediation guide for this {{CSPM_PLATFORM}} finding in {{CLOUD_AND_IAC}}.

Alert:
{{ALERT_NAME}}

Resource context / blast radius:
{{RESOURCE_CONTEXT}}

Include:
1. Why It Matters (1-2 sentences)
2. IaC Remediation Snippet (placeholder resource names only)
3. Quick CLI Remediation Option (for emergency containment)
4. Breaking-Change Watchouts before applying to production
5. Validation Check to confirm the alert resolves
