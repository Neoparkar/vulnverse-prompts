---
title: "BOLA & Auth Logic Test Checklist"
category: "AppSec"
summary: "Generate targeted authorization and Broken Object Level Authorization (BOLA) test cases from API endpoints and roles."
roles: ["AppSec Engineer", "Pentester", "Developer"]
testedModels: ["Claude", "GPT", "Gemini", "Copilot"]
lastVerified: "2026-12"
redactionWarning: "Never paste live JWTs, session cookies, API keys, or real production user IDs."
variables: ["ENDPOINT_DEFINITIONS", "USER_ROLES", "MULTI_TENANCY_MODEL"]
outputFormat: "Test Case Checklist"
---
You are an AppSec engineer designing targeted authorization and BOLA (IDOR) test cases.

API endpoints (methods, paths, key parameters):
{{ENDPOINT_DEFINITIONS}}

Roles & intended permissions:
{{USER_ROLES}}

Tenancy / ownership model:
{{MULTI_TENANCY_MODEL}}

Generate a practical test checklist covering:
1. Horizontal privilege escalation (User A accessing User B's object IDs)
2. Vertical privilege escalation (standard role invoking admin/privileged endpoints)
3. Two-token replay & HTTP method/parameter tampering tests
4. Indirect object references (exports, batch endpoints, webhooks, GraphQL/search filters)
5. Expected secure status codes (401 vs. 403 vs. 404) to prevent enumeration
