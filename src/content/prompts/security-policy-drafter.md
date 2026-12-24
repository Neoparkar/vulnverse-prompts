---
title: "Security Policy & Standard Drafter"
category: "GRC"
summary: "Generate a clean, practical security policy or standard (VM, patching, access control, AI acceptable use)."
roles: ["GRC Lead", "CISO / Security Manager"]
testedModels: ["Claude", "GPT", "Gemini", "Copilot"]
lastVerified: "2026-12"
redactionWarning: "Keep org-specific confidential terms out; fill internal approval names locally."
variables: ["POLICY_TOPIC", "ORGANIZATION_SIZE", "TARGET_STANDARD"]
outputFormat: "Structured Policy Document"
presets:
  POLICY_TOPIC:
    - label: "Vulnerability & Patch Management Policy"
      value: "Vulnerability and Patch Management Policy (including SLAs and exceptions)"
    - label: "Generative AI Acceptable Use Policy"
      value: "Generative AI & LLM Acceptable Use Policy (data classification, redaction, approved tools)"
    - label: "Access Control & MFA Standard"
      value: "Access Control, Least Privilege, and MFA Standard"
    - label: "Incident Response Policy"
      value: "Cybersecurity Incident Response Policy"
  ORGANIZATION_SIZE:
    - label: "Startup / SMB (50-250 employees)"
      value: "Small/mid-size cloud-first company (50-250 employees)"
    - label: "Enterprise (1,000+ employees)"
      value: "Large hybrid enterprise (1,000+ employees)"
  TARGET_STANDARD:
    - label: "ISO 27001:2022"
      value: "ISO/IEC 27001:2022"
    - label: "NIST CSF 2.0"
      value: "NIST CSF 2.0"
    - label: "SOC 2"
      value: "SOC 2 Trust Services Criteria"
---
Draft a practical, enforceable {{POLICY_TOPIC}} aligned with {{TARGET_STANDARD}} for a {{ORGANIZATION_SIZE}}.

Include:
1. Purpose & Scope
2. Roles & Responsibilities
3. Policy Statements (clear "shall" / "must" requirements, realistic to enforce)
4. Exception Handling Process
5. Review Cadence & Enforcement
6. Short 3-bullet Employee Plain-English Summary at the end
