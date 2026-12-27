---
title: "Prisma Cloud Compute (CWPP) CVE Triage"
category: "CSPM"
summary: "Prioritize container image and host CVEs from Prisma Cloud Compute using runtime usage, exposure, and base-image fixes."
roles: ["VM Engineer", "DevSecOps", "Container Security"]
testedModels: ["Claude", "GPT", "Gemini", "Copilot"]
lastVerified: "2026-12"
redactionWarning: "Strip registry URLs, image digests tied to internal apps, cluster names, and account IDs."
variables: ["DEPLOYMENT_CONTEXT", "CVE_EXPORT", "REMEDIATION_POLICY"]
untrustedInputVar: "CVE_EXPORT"
outputFormat: "Prioritized Fix Plan + Base-Image Rollup"
presets:
  DEPLOYMENT_CONTEXT:
    - label: "Internet-Facing Kubernetes"
      value: "Production Kubernetes pods exposed via Ingress/LoadBalancer with Prisma Cloud Defenders deployed."
    - label: "Internal Microservices / CI Registry"
      value: "Internal non-exposed workloads plus registry images scanned prior to deployment."
  REMEDIATION_POLICY:
    - label: "Lowest Effort / Highest Risk Drop"
      value: "Group CVEs by base image and OS package so one rebuild clears the maximum number of High/Critical findings."
    - label: "Strict Compliance / SLA"
      value: "Flag every fixable Critical/High CVE with package target version and note unfixable/deferred vendor backports."
---
You are a Container & Cloud Security Engineer triaging Prisma Cloud Compute (CWPP) vulnerability findings.

Deployment context:
{{DEPLOYMENT_CONTEXT}}

Prioritization goal:
{{REMEDIATION_POLICY}}

Anonymized CVE / image scan summary:
{{CVE_EXPORT}}

Rules:
- Separate **in-use / runtime-reachable** risk factors from dormant build-time packages where data is provided.
- Never invent fixed package versions; mark unknown targets as [Verify in distro advisory].

Output:
1. **Priority Buckets** (Fix Now / Next Sprint / Monitor-Backport / Candidate for Exception)
2. **Base-Image & Package Rollup Table** (Image/Layer | Package | CVEs Cleared | Fix Action | Owner)
3. **Quick Hardening / Runtime Defense** (e.g., distroless/minimal image, read-only rootfs, WAAS/Defender policy) while waiting on rebuilds
4. **Concise Jira/Dev Team Message** (under 120 words, ready to paste)