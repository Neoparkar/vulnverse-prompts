---
title: "STRIDE Threat Model Builder"
category: "AppSec"
summary: "Turn an architecture description or API overview into a structured STRIDE threat matrix with mitigations."
roles: ["AppSec Engineer", "Security Architect"]
testedModels: ["Claude", "GPT", "Gemini", "Copilot"]
lastVerified: "2026-12"
redactionWarning: "Abstract proprietary service names, internal domain names, cloud account IDs, and secret paths."
variables: ["SYSTEM_OVERVIEW", "DATA_SENSITIVITY", "TRUST_BOUNDARIES"]
outputFormat: "STRIDE Table + Mitigations"
---
You are an Application Security Architect conducting a lightweight STRIDE threat model.

System / feature overview:
{{SYSTEM_OVERVIEW}}

Data handled & sensitivity level:
{{DATA_SENSITIVITY}}

Known trust boundaries & external integrations:
{{TRUST_BOUNDARIES}}

Produce:
1. Key Assumptions & Missing Context (up to 4 bullets to confirm with engineering)
2. STRIDE Threat Table with columns: Category (S/T/R/I/D/E), Component, Attack Scenario, Likelihood (Low/Med/High), Impact, Concrete Mitigation
3. Top 3 Priority Security Requirements to add to the sprint backlog before launch
