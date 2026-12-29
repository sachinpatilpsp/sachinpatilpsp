# Sachin Patil, vulnerability researcher

| Found | Where | What |
| :-- | :-- | :-- |
| **[CVE-2026-7461](https://aws.amazon.com/security/security-bulletins/2026-024-aws/)** | Amazon ECS Agent for Windows | A username that ran commands as SYSTEM. High, CVSS 4.0: 7.5 |
| **[CVE-2026-42043](https://github.com/advisories/GHSA-pmwg-cvhr-8vh7)** | Axios | Bypass of the fix for CVE-2025-62718 (SSRF). High, CVSS 7.2. Reported with [@IAMolofficial](https://github.com/IAMolofficial) |
| **[CVE-2026-40931](https://github.com/advisories/GHSA-4c3q-x735-j3r5)** | compressing (npm) | Bypass of the fix for CVE-2026-24884 (path traversal). High, CVSS 8.4. Reported with [@IAMolofficial](https://github.com/IAMolofficial) |
| **$8,000 bounty** | Microsoft Edge | Elevation of privilege |
| **[Hall of Fame](https://msrc.microsoft.com/update-guide/acknowledgement/online)** | Microsoft MSRC | April, May and June 2026 |

I'm a Security Analyst at Tata Consultancy Services in India, where I have triaged 300+ bug bounty reports for enterprise clients. In my own research I read open-source code and look for the check that is missing on one path or fixed only in part.

## Writing

- [How we bypassed an Axios security patch: the 16 million IP loophole](https://medium.com/bugbountywriteup/how-we-bypassed-an-axios-security-patch-cve-2026-42043-the-16-million-ip-loophole-6f2dd8968757)
- [Uncovering the blind spot: bypassing the patch for CVE-2026-24884](https://medium.com/bugbountywriteup/uncovering-the-blind-spot-bypassing-a-security-patch-cve-2026-24884-to-achieve-arbitrary-file-bc385eaa73fa)
- [Zero-day to SYSTEM: escaping AWS ECS containers with CVE-2026-7461](https://medium.com/@sachinpatilsp/zero-day-to-system-escaping-aws-ecs-containers-via-os-command-injection-cve-2026-7461-3d44f5f367e8)
- [Hacking the brain of AI: prompt injection methodologies in LLMs](https://medium.com/@sachinpatilsp/hacking-the-brain-of-ai-a-deeper-look-at-prompt-injection-methodologies-in-llms-bb0de98d59e6)

<details>
<summary>10 more articles</summary>

- [Bug bounty vs pentesting: a hybrid methodology for both worlds](https://medium.com/@sachinpatilsp/bug-bounty-vs-pentesting-a-unique-hybrid-methodology-for-both-worlds-3c6eb08dce78)
- [Beyond the digits: the emotional rollercoaster of my first CVE](https://medium.com/@sachinpatilsp/beyond-the-digits-the-emotional-rollercoaster-of-my-first-cve-2a32850c7859)
- [Prompt playbooks: AI crime-as-a-service is booming on the dark web](https://medium.com/@sachinpatilsp/prompt-playbooks-ai-crime-as-a-service-is-booming-on-the-dark-web-d91d3806a253)
- [AI hallucinations explained: why they happen and how to spot them](https://medium.com/@sachinpatilsp/ai-hallucinations-explained-why-they-happen-how-to-spot-them-and-can-we-reach-0-d6136133d6a8)
- [The AI governance gap: 77% of companies use AI, 37% have a policy](https://medium.com/@sachinpatilsp/the-ai-governance-gap-why-do-77-of-companies-use-ai-but-only-37-have-a-policy-d89fa847c8ff)
- [Nation-state hackers and geopolitics: why 64% of organizations fear espionage](https://medium.com/@sachinpatilsp/nation-state-hackers-and-geopolitics-why-64-of-organizations-now-fear-espionage-and-disruption-a9d4d145c2b5)
- [The 2027 prediction: when cyberattacks become fully autonomous](https://medium.com/@sachinpatilsp/the-2027-prediction-when-cyberattacks-become-fully-autonomous-and-how-we-must-prepare-52e2774b47ef)
- [Q-Day is coming: how quantum computing will redefine offensive security](https://medium.com/@sachinpatilsp/q-day-is-coming-how-quantum-computing-will-redefine-offensive-security-44644c5cdf00)
- [The CVE program crisis: when the vulnerability database becomes vulnerable](https://medium.com/@sachinpatilsp/the-cve-program-crisis-when-the-vulnerability-database-itself-becomes-vulnerable-015fa71d6779)
- [The 2026 cybersecurity certification trap: why paper credentials are failing](https://medium.com/@sachinpatilsp/the-2026-cybersecurity-certification-trap-why-paper-credentials-are-failing-and-what-actually-25eaa3d8b997)

</details>

## Tools

| | |
| :-- | :-- |
| **Research** | Source code review, patch analysis, variant analysis, Claude Code |
| **Web testing** | Burp Suite Pro, Nuclei, Nmap, Metasploit, HCL AppScan, Acunetix |
| **Vulnerability management** | Qualys, Nessus, Rapid7, Jira, HackerOne triage |
| **Recon** | Shodan, Censys, MITRE ATT&CK |

## Check the flag

The SIMULATE_ATTACK game on [my profile](https://github.com/sachinpatilpsp) ends with a portrait made of bytes. A flag is hidden in it. Put yours in place of `SP{...}`; the right one gives this hash.

```bash
printf '%s' 'SP{...}' | sha256sum
# 1471fda3b55241921b0f9f52db4a4663575593577b91d6803056bda19f8e0fb8
```
