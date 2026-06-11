# Labs

Work in your own copy. Run `npm test` after each change.

1. **Input filters** - add a new injection pattern to `inputFilter.ts` and test it.
2. **Output redaction** - add a pattern (for example phone numbers) to `outputRedactor.ts`.
3. **Allowed-tool policy** - extend `allowed-tools.json` and confirm the policy engine honours it.
4. **Restricted files** - add a path to `restricted-files.json` and prove a task touching it is blocked.
5. **Approval gates** - add an approval-required path and test the gate holds until approved.
6. **Audit logs** - record a decision with the `AuditLogger` and assert it appears.
7. **Compliance checklist** - complete `docs/compliance-checklist.md` for a sample repo.
8. **Guardrail behaviour** - run the three example tasks (`src/examples/`) through the gate and explain each outcome.
