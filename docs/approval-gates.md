# Approval gates

An approval gate pauses the agent until a human approves. Use one when a task:

- uses an approval-gated tool (for example one that writes code), or
- touches an approval-gated path (for example `src/` or `migrations/`).

The gate combines the policy decision with a human approval flag. A task that is
not allowed by policy never reaches the gate. A task that is allowed but sensitive
proceeds only once `humanApproved` is true. See `src/guardrails/approvalGate.ts`.
