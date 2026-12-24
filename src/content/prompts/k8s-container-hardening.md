---
title: "K8s & Container Hardening Reviewer"
category: "CSPM"
summary: "Audit a Kubernetes manifest or Dockerfile for privileged settings, root execution, and supply-chain risks."
roles: ["Cloud Security Engineer", "Platform Engineer"]
testedModels: ["Claude", "GPT", "Gemini", "Copilot"]
lastVerified: "2026-12"
redactionWarning: "Strip private registry credentials, internal domains, and embedded environment secrets."
variables: ["ARTIFACT_TYPE", "MANIFEST_CONTENT", "EXPOSURE_LEVEL"]
untrustedInputVar: "MANIFEST_CONTENT"
outputFormat: "Findings + Hardened YAML/Dockerfile"
presets:
  ARTIFACT_TYPE:
    - label: "Kubernetes Deployment / Pod YAML"
      value: "Kubernetes Deployment / Pod YAML"
    - label: "Dockerfile"
      value: "Dockerfile"
    - label: "Docker Compose"
      value: "docker-compose.yml"
  EXPOSURE_LEVEL:
    - label: "Internet-Facing via Ingress / Load Balancer"
      value: "Publicly exposed behind Ingress / Load Balancer"
    - label: "Internal Cluster Service"
      value: "Internal-only service inside private namespace"
---
Review this {{ARTIFACT_TYPE}} for container and Kubernetes security issues.

Exposure: {{EXPOSURE_LEVEL}}

Manifest / Dockerfile:
{{MANIFEST_CONTENT}}

Output:
1. Risk Findings (privileged containers, root user, missing resource limits, hostPath/hostNetwork, latest tags, exposed secrets)
2. Hardened Replacement snippet ready to paste back
3. Optional Pod Security Standard / NetworkPolicy recommendation
