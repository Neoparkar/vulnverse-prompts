---
title: "Prisma Cloud Onboarding & Defender Troubleshooter"
category: "CSPM"
summary: "Diagnose cloud account onboarding failures, missing read permissions, ingestion delays, and unhealthy Defenders."
roles: ["Cloud Security Engineer", "Platform Engineer", "CSPM Admin"]
testedModels: ["Claude", "GPT", "Gemini", "Copilot"]
lastVerified: "2026-12"
redactionWarning: "Remove IAM Role ARNs with real account IDs, tokens, external IDs, and internal proxy credentials."
variables: ["COMPONENT", "PLATFORM", "SYMPTOM_OR_ERROR"]
untrustedInputVar: "SYMPTOM_OR_ERROR"
outputFormat: "Ranked Root Causes + Diagnostic Steps"
presets:
  COMPONENT:
    - label: "Cloud Account Onboarding / Ingestion"
      value: "CSPM cloud account onboarding, IAM role/service-principal permissions, or stale resource ingestion"
    - label: "Compute Defender Health"
      value: "Prisma Cloud Compute Defender disconnected, crash-looping, or failing image/host scans"
  PLATFORM:
    - label: "AWS"
      value: "AWS (CloudFormation / Terraform IAM role, SCPs, CloudTrail)"
    - label: "Azure"
      value: "Azure (App Registration / Service Principal, RBAC, Activity Logs)"
    - label: "GCP"
      value: "GCP (Service Account, IAM roles, Org Policy, Audit Logs)"
    - label: "Kubernetes (EKS / AKS / GKE)"
      value: "Kubernetes DaemonSet Defender, egress/proxy, admission controller"
---
You are a Prisma Cloud Platform Administrator troubleshooting:
{{COMPONENT}}

Target platform:
{{PLATFORM}}

Symptom / error log:
{{SYMPTOM_OR_ERROR}}

Output:
1. **Top 4 Likely Root Causes** (ranked most probable first)
2. **Exact Diagnostic Checks** (read-only CLI / console checks to confirm each cause; mark version-specific flags as [Verify syntax])
3. **Safe Remediation Steps** (least-privilege fixes—never suggest overly broad Admin policies)
4. **Verification Check** to confirm healthy ingestion or Defender connectivity