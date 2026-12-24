---
title: "Zero-Day War Room & Rapid Response"
category: "VMS"
summary: "Turn a breaking zero-day or active CISA KEV alert into a complete 0-72h war-room pack: exec brief, hunt queries, containment, RACI, and comms."
roles: ["VM Lead", "Incident Commander", "SOC Lead", "Principal Engineer"]
testedModels: ["Claude", "GPT", "Gemini", "Copilot"]
lastVerified: "2026-12"
redactionWarning: "Never paste live hostnames, private IP ranges, tenant IDs, real user accounts, or confidential incident logs."
variables: ["ZERO_DAY_CVE", "THREAT_INTELLIGENCE", "EXPOSURE_SCOPE", "PATCH_STATUS", "INCIDENT_POSTURE"]
untrustedInputVar: "THREAT_INTELLIGENCE"
outputFormat: "War Room Pack"
quickLoads:
  - label: "ServiceNow Zero-Day (CVE-2026-138442)"
    values:
      ZERO_DAY_CVE: "CVE-2026-138442 — ServiceNow AI Platform (Unsafe Reflection)"
      THREAT_INTELLIGENCE: "CISA KEV added Dec 22, 2026 (due Dec 25, 2026). Exploited as a zero-day in limited attacks prior to remediation. Affects Zurich, Australia, Brazil, and Yokohama releases; forensic triage required for self-hosted instances."
      EXPOSURE_SCOPE: "Enterprise ITSM platform; confirm whether instances are vendor-hosted (auto-patched) or self-hosted/internet-facing."
      PATCH_STATUS: "Patch available — verify instance build version and hotfix status."
      INCIDENT_POSTURE: "Suspected Exposure / Unknown (Assume Active Hunt Needed)"
  - label: "Azure API Mgmt (CVE-2026-139934)"
    values:
      ZERO_DAY_CVE: "CVE-2026-139934 — Microsoft Azure API Management (EoP, CVSS 9.8)"
      THREAT_INTELLIGENCE: "Actively exploited zero-day (Dec 2026 Patch Tuesday). Incorrect authorization allows unauthenticated network privilege escalation with no user interaction."
      EXPOSURE_SCOPE: "Internet-facing API gateways fronting production microservices and external partners."
      PATCH_STATUS: "Vendor fix / guidance released — immediate validation required."
      INCIDENT_POSTURE: "Proactive Hunt & Rapid Remediation"
  - label: "Exchange OWA (CVE-2026-145693)"
    values:
      ZERO_DAY_CVE: "CVE-2026-145693 — Microsoft Exchange Server OWA (XSS/Spoofing, CVSS 9.3)"
      THREAT_INTELLIGENCE: "Actively exploited zero-day (published Dec 6, 2026). Crafted email executes script in user OWA session when viewed; verify Exchange SE patch availability."
      EXPOSURE_SCOPE: "On-premises and hybrid Exchange servers accessible from the internet."
      PATCH_STATUS: "Check Exchange build & emergency mitigations / cumulative update status."
      INCIDENT_POSTURE: "High-Priority Containment & Forensics"
  - label: "Cisco ASA/FTD (CVE-2026-131524)"
    values:
      ZERO_DAY_CVE: "CVE-2026-131524 — Cisco ASA / FTD (Buffer Overflow, KEV Dec 16)"
      THREAT_INTELLIGENCE: "Added to CISA KEV Dec 16, 2026. Perimeter network appliance vulnerability under active exploitation."
      EXPOSURE_SCOPE: "Internet-facing VPN concentrators and perimeter firewalls."
      PATCH_STATUS: "Fixed software release available — requires maintenance window/failover."
      INCIDENT_POSTURE: "Perimeter Emergency Response"
presets:
  ZERO_DAY_CVE:
    - label: "CVE-2026-138442 — ServiceNow AI Platform (KEV Dec 22)"
      value: "CVE-2026-138442 — ServiceNow AI Platform (Unsafe Reflection)"
    - label: "CVE-2026-145459 — Apple iOS/iPadOS SQLi (KEV Dec 22)"
      value: "CVE-2026-145459 — Apple iOS / iPadOS (SQL Injection)"
    - label: "CVE-2026-139934 — Azure API Management EoP (CVSS 9.8)"
      value: "CVE-2026-139934 — Microsoft Azure API Management (EoP, CVSS 9.8)"
    - label: "CVE-2026-145693 — Exchange Server OWA Spoofing (CVSS 9.3)"
      value: "CVE-2026-145693 — Microsoft Exchange Server OWA (XSS/Spoofing, CVSS 9.3)"
    - label: "CVE-2026-131524 — Cisco ASA/FTD (KEV Dec 16)"
      value: "CVE-2026-131524 — Cisco ASA / FTD (Buffer Overflow)"
    - label: "CVE-2026-142383 — Fortinet FortiWeb (KEV Dec 16)"
      value: "CVE-2026-142383 — Fortinet FortiWeb (Path Traversal)"
  PATCH_STATUS:
    - label: "No Vendor Patch Yet (Zero-Day Unpatched)"
      value: "No vendor patch available yet. Rely on compensating controls, detection, and vendor workarounds."
    - label: "Emergency Hotfix / Workaround Only"
      value: "Temporary workaround / virtual patch available; permanent fix pending."
    - label: "Patch Available (Requires Staging / Reboot)"
      value: "Official patch released; requires expedited staging check and production reboot/failover."
    - label: "Patch Available (Zero-Downtime / Auto-Updated)"
      value: "Official patch released; verify auto-update coverage across all tenants/instances."
  EXPOSURE_SCOPE:
    - label: "Internet-Facing Tier-0 / Perimeter"
      value: "Publicly exposed perimeter appliances, identity providers, mail gateways, or external APIs."
    - label: "Hybrid Production + Cloud Workloads"
      value: "Mix of on-prem servers, SaaS/PaaS platforms, and cloud workloads."
    - label: "Corporate Endpoint Fleet (Windows / macOS / Mobile)"
      value: "Managed employee laptops, desktops, and mobile devices behind EDR/MDM."
  INCIDENT_POSTURE:
    - label: "Proactive Readiness (No IOCs Seen Yet)"
      value: "No indicators of compromise detected yet; prioritize scope confirmation, patching, and preventive hunting."
    - label: "Assume Breach / Forensic Triage Required"
      value: "Exploited in the wild prior to patching; perform retroactive log hunting alongside remediation."
    - label: "Active Incident / Confirmed Suspicious Activity"
      value: "Suspicious activity observed on in-scope assets; prioritize immediate containment and evidence preservation."
sampleOutput: |
  ### 1. Executive Flash Brief (CISO / Leadership)
  A critical zero-day (`CVE-2026-139934`, CVSS 9.8) affecting Microsoft Azure API Management is under active exploitation and allows unauthenticated network privilege escalation. Internet-facing API gateways are our highest-priority scope. We have initiated discovery, preventive containment checks, and a 24–48 hour remediation sprint.

  ### 2. Immediate Triage & Asset Discovery
  - **Qualys QQL:** `vulnerabilities.vulnerability.cveIds: "CVE-2026-139934" and vulnerabilities.status: [ACTIVE, REOPENED]`
  - **KQL / SIEM:** Query Azure Activity and API Management diagnostic logs for anomalous admin/config calls or unexpected policy changes over the past 14 days.
  - **Manual Check:** Export full inventory of externally reachable API Management instances and confirm SKU/tier exposure.

  ### 3. Containment & Compensating Controls (Before Patch Verification)
  1. Restrict management plane access to approved corporate/bastion IP ranges or private endpoints.
  2. Enable heightened WAF/rate-limiting rules and alert on 401/403 spikes targeting gateway admin paths.

  ### 4. Compromise Hunting Checklist
  - Review authentication anomalies, newly created subscription keys/service principals, and outbound connections from gateway-backed services.
  - Preserve relevant diagnostic logs for at least 90 days before making destructive changes.

  ### 5. 0–72 Hour Action Plan (RACI)
  | Window | Action | Lead | Support |
  | :--- | :--- | :--- | :--- |
  | 0–4h | Confirm full external/internal inventory & activate war room | VM Lead | Cloud Ops |
  | 4–12h | Apply compensating controls & start 14-day retroactive hunt | SOC Lead | Infra / SecOps |
  | 12–48h | Roll out vendor patch/fix & validate via targeted rescan | App/Cloud Owner | VM Lead |
  | 48–72h | Publish closure summary & executive post-mortem | Incident Commander | GRC / Leadership |

  ### 6. Ready-to-Send War-Room Update (Slack/Teams)
  **Zero-Day Mobilization — CVE-2026-139934 (Azure API Mgmt):** Actively exploited critical EoP flaw. Cloud & VM teams are confirming gateway inventory now; SOC is running retroactive log checks. Next status update in 4 hours.
---
You are a Principal Incident Commander and Vulnerability Management Lead running an active Zero-Day War Room.

Zero-Day / Vulnerability:
{{ZERO_DAY_CVE}}

Threat Intelligence & Advisory Details:
{{THREAT_INTELLIGENCE}}

Affected Environment / Exposure Scope:
{{EXPOSURE_SCOPE}}

Patch / Fix Status:
{{PATCH_STATUS}}

Current Incident Posture:
{{INCIDENT_POSTURE}}

Generate a crisp, high-urgency **Zero-Day War Room Pack** with zero fluff and clear operational ownership. If any technical indicator, CVE detail, or query token needs verification against vendor advisories or the user's console schema, explicitly mark it as `[VERIFY]`.

Structure your response into these 7 exact sections:
1. **Executive Flash Brief (3 sentences max):** Plain-English business risk, whether exploitation is active, and immediate mobilization status for leadership.
2. **Immediate Triage & Asset Discovery:** Ready-to-adapt discovery logic (Qualys QQL, Microsoft KQL, Splunk SPL, plus one manual inventory check) to find every exposed instance fast—including blind spots like shadow IT, SaaS/self-hosted splits, and stale agents.
3. **Containment & Compensating Controls:** Prioritized mitigation steps if patching cannot finish today (network ACLs, WAF/virtual patching, disabling vulnerable features, isolating Tier-0 assets), clearly noting any service-impact watchout.
4. **Threat Hunting & Compromise Checks (Assume-Breach):** Specific log sources, lookback window, behavioral indicators, and persistence checks to determine whether the organization was hit *before* patching. Remind teams to preserve forensic evidence before reimaging/restarting where relevant.
5. **0–72 Hour Action Plan (RACI Table):** Compact table covering `0–4h`, `4–12h`, `12–48h`, and `48–72h` windows with Action, Accountable Owner Role, and Supporting Team.
6. **Ready-to-Send Comms Pack:**
   - A <100-word **Slack/Teams War-Room Status Update**
   - A crisp **Asset / App Owner Escalation Blurb** asking for confirmation + patch ETA
7. **Closure & Verification Criteria:** Exact conditions required to exit the war room (rescan confirmation, clean hunt sign-off, exception handling if deferred, and lessons-learned check).
