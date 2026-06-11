# Audit logging

Every guardrail decision should be recorded: who (actor), what (action), the
decision, and why (detail), with a timestamp. The `AuditLogger` keeps an
append-only list you can filter by actor. In production this would stream to a
tamper-evident store and feed compliance reporting.

A good audit trail answers: what did the agent do, what was blocked, and who
approved the rest.
