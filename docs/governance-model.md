# Governance model

Governance for autonomous agents is layered defence:

1. **Input filtering** - reject prompt injection and jailbreaks before planning.
2. **Policy engine** - decide what an agent may do (allowed tools, restricted files).
3. **Approval gates** - require a human to approve risky or sensitive work.
4. **Output redaction** - strip secrets and PII before output or storage.
5. **Audit logging** - record every decision for review and compliance.

No single control is enough. Each new capability an agent gains should come with a
matching guardrail.
