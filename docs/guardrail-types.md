# Guardrail types

- **Preventive** - stop bad input or actions up front (input filter, policy engine).
- **Detective** - notice and record what happened (audit logger).
- **Corrective** - clean or contain output (output redactor).
- **Human-in-the-loop** - approval gates for high-impact actions.

Map each guardrail to the risk it reduces: injection, over-broad tool use,
restricted-file access, secret leakage, or unreviewed high-impact change.
