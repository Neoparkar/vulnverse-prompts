---
title: "Secure Code Fix Reviewer"
category: "AppSec"
summary: "Analyze a vulnerable code snippet, explain the root cause, and output a hardened patch with a regression test."
roles: ["AppSec Engineer", "Software Developer"]
testedModels: ["Claude", "GPT", "Gemini", "Copilot"]
lastVerified: "2026-12"
redactionWarning: "Never paste proprietary secrets, API keys, internal URLs, or production credentials."
variables: ["LANGUAGE_FRAMEWORK", "VULN_CLASS", "CODE_SNIPPET"]
untrustedInputVar: "CODE_SNIPPET"
outputFormat: "Root Cause + Patched Code"
presets:
  LANGUAGE_FRAMEWORK:
    - label: "TypeScript / Node.js / Express"
      value: "TypeScript / Node.js (Express)"
    - label: "Python / FastAPI or Django"
      value: "Python (FastAPI / Django)"
    - label: "Java / Spring Boot"
      value: "Java (Spring Boot)"
    - label: "C# / .NET"
      value: "C# / ASP.NET Core"
    - label: "Go"
      value: "Go (net/http)"
  VULN_CLASS:
    - label: "SQL Injection / Query Tampering"
      value: "SQL Injection"
    - label: "XSS / Output Encoding"
      value: "Cross-Site Scripting (XSS)"
    - label: "SSRF (Server-Side Request Forgery)"
      value: "Server-Side Request Forgery (SSRF)"
    - label: "Broken Auth / BOLA"
      value: "Broken Object Level Authorization (BOLA)"
    - label: "Path Traversal / File Upload"
      value: "Path Traversal / Arbitrary File Read-Write"
---
Review the following {{LANGUAGE_FRAMEWORK}} code snippet for {{VULN_CLASS}} and any adjacent security flaws.

Code snippet:
{{CODE_SNIPPET}}

Provide:
1. Root Cause Explanation (exact line/pattern causing the risk)
2. Hardened Replacement Code (minimal, idiomatic, production-ready)
3. Regression / Unit Test idea to verify the fix prevents reintroduction
4. One subtle edge case developers commonly miss for this flaw class
