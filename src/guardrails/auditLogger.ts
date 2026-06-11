export interface AuditEntry {
  at: string
  actor: string
  action: string
  decision: string
  detail: string
}

// Append-only audit log. A real system would persist this to a tamper-evident
// store; here it keeps an in-memory list that tests can assert against.
export class AuditLogger {
  private entries: AuditEntry[] = []

  log(entry: AuditEntry): void {
    this.entries.push(entry)
  }

  all(): AuditEntry[] {
    return [...this.entries]
  }

  forActor(actor: string): AuditEntry[] {
    return this.entries.filter((e) => e.actor === actor)
  }
}
