---
title: "IAM Policy Least-Privilege Auditor"
category: "CSPM"
summary: "Select your cloud provider and audit a redacted IAM policy JSON for overly permissive actions."
roles: ["Cloud Security Engineer", "DevSecOps"]
testedModels: ["Claude", "GPT", "Gemini", "Copilot"]
lastVerified: "2026-12"
redactionWarning: "Replace real cloud account IDs, org IDs, bucket names, and ARN identifiers before pasting."
variables: ["CLOUD_PROVIDER", "POLICY_JSON", "INTENDED_WORKLOAD"]
untrustedInputVar: "POLICY_JSON"
outputFormat: "Audit Findings + Tightened JSON"
presets:
  CLOUD_PROVIDER:
    - label: "AWS IAM"
      value: "AWS IAM"
    - label: "Microsoft Azure RBAC"
      value: "Microsoft Azure RBAC"
    - label: "Google Cloud IAM"
      value: "Google Cloud IAM"
  INTENDED_WORKLOAD:
    - label: "Read-Only S3 / Storage Reporting Lambda"
      value: "Serverless function that only reads CSV/JSON reports from a single storage bucket and writes logs."
    - label: "CI/CD Deployment Role"
      value: "Automated pipeline role deploying container images and updating one target service."
---
Review the following {{CLOUD_PROVIDER}} IAM policy against least-privilege principles.

Intended workload purpose:
{{INTENDED_WORKLOAD}}

Redacted IAM policy JSON:
{{POLICY_JSON}}

Deliver:
1. High-Risk Permissions Found (wildcards, privilege escalation paths, broad Resource scopes, missing Conditions)
2. Specific risk explanation for each flagged statement
3. A tightened, least-privilege replacement policy in JSON (using placeholders where exact ARNs are required)
4. Validation steps to verify the workload still runs cleanly after applying the change
