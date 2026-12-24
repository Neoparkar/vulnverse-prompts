---
title: "SAST / DAST Finding Triage Helper"
category: "AppSec"
summary: "Separate real exploitable findings from noisy scanner alerts across SonarQube, OWASP ZAP, Semgrep, or Snyk."
roles: ["AppSec Engineer", "DevSecOps"]
testedModels: ["Claude", "GPT", "Gemini", "Copilot"]
lastVerified: "2026-12"
redactionWarning: "Remove internal repo URLs, secret tokens, and real endpoint domains."
variables: ["SCANNER_TOOL", "FINDING_DETAILS", "RUNTIME_CONTEXT"]
untrustedInputVar: "FINDING_DETAILS"
outputFormat: "Triage Verdict + Fix Plan"
presets:
  SCANNER_TOOL:
    - label: "SonarQube"
      value: "SonarQube"
    - label: "OWASP ZAP (DAST)"
      value: "OWASP ZAP"
    - label: "Semgrep / CodeQL"
      value: "Semgrep / GitHub CodeQL"
    - label: "Snyk / Trivy (SCA)"
      value: "Snyk / Trivy"
  RUNTIME_CONTEXT:
    - label: "Public Internet-Facing API"
      value: "Publicly reachable API handling authenticated customer traffic behind a WAF."
    - label: "Internal Microservice"
      value: "Internal-only microservice reachable only inside private VPC/cluster."
    - label: "Build / Test Code Only"
      value: "Test utility or dev-only script not shipped in production artifacts."
---
Triage this {{SCANNER_TOOL}} finding based on real-world exploitability.

Finding details:
{{FINDING_DETAILS}}

Runtime context:
{{RUNTIME_CONTEXT}}

Return:
1. Likely Verdict (True Positive / Likely False Positive / Needs Manual Verification) with reasoning
2. Realistic Exploitability Rating (Low / Medium / High / Critical)
3. Developer-Friendly Remediation Guidance (or exact evidence needed to dismiss safely)
4. Jira-ready summary line (1 sentence)
