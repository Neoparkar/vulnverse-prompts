---
title: "Vendor Security Questionnaire Helper"
category: "GRC"
summary: "Draft accurate, concise answers for customer or vendor security questionnaires (SIG, CAIQ, custom RFPs)."
roles: ["GRC Analyst", "Security Engineer"]
testedModels: ["Claude", "GPT", "Gemini", "Copilot"]
lastVerified: "2026-12"
redactionWarning: "Never paste confidential pen-test reports, customer names, or internal network diagrams."
variables: ["QUESTION_TEXT", "OUR_CONTROL_POSTURE", "EVIDENCE_AVAILABLE"]
untrustedInputVar: "QUESTION_TEXT"
outputFormat: "Survey Response + Evidence"
presets:
  OUR_CONTROL_POSTURE:
    - label: "Vulnerability Mgmt (Qualys/Rapid7 + SLA)"
      value: "Continuous agent + authenticated scanning, CISA KEV 72h SLA, Critical 7-14d, quarterly pen-testing, documented exception workflow."
    - label: "Encryption & Identity (TLS 1.2+, AES-256, MFA)"
      value: "TLS 1.2/1.3 in transit, AES-256 at rest, SSO with phishing-resistant MFA, RBAC with quarterly access reviews."
    - label: "Incident Response & Logging"
      value: "24/7 SIEM monitoring, documented IR plan tested annually via tabletop, centralized immutable audit logs."
  EVIDENCE_AVAILABLE:
    - label: "SOC 2 Type II + Policy Summary"
      value: "SOC 2 Type II report (under NDA) and executive policy summary."
    - label: "ISO 27001 Certificate + Pen-Test Attestation"
      value: "ISO/IEC 27001:2022 certificate and third-party penetration test attestation letter."
---
Draft a crisp, honest, auditor-friendly response to this security questionnaire item:

Question:
{{QUESTION_TEXT}}

Our actual control posture:
{{OUR_CONTROL_POSTURE}}

Evidence we can share (under NDA if needed):
{{EVIDENCE_AVAILABLE}}

Output:
1. Direct Status (Yes / Partial / No / Not Applicable)
2. Concise Answer (2-4 sentences, no overpromising)
3. Suggested Evidence Artifact reference
4. Flag any detail that needs internal verification before submitting
