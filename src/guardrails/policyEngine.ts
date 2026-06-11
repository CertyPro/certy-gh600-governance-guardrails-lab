import type { Task, Policy, PolicyDecision } from '../types'

// Evaluates a task against a policy. Pure and deterministic, so it is easy to test
// and to reason about. A task is allowed only if its tool is on the allowlist and
// it touches no restricted file; it requires approval if it uses an approval-gated
// tool or path.
export function evaluate(task: Task, policy: Policy): PolicyDecision {
  const reasons: string[] = []
  let allowed = true

  if (!policy.allowedTools.includes(task.tool)) {
    allowed = false
    reasons.push(`Tool not on the allowlist: ${task.tool}`)
  }

  const hitRestricted = task.files.filter((f) =>
    policy.restrictedFiles.some((r) => f === r || f.startsWith(r)),
  )
  if (hitRestricted.length > 0) {
    allowed = false
    reasons.push(`Touches restricted files: ${hitRestricted.join(', ')}`)
  }

  const requiresApproval =
    policy.approvalRequiredTools.includes(task.tool) ||
    task.files.some((f) => policy.approvalRequiredPaths.some((p) => f === p || f.startsWith(p)))
  if (requiresApproval) reasons.push('Human approval required before execution')

  return { allowed, requiresApproval, reasons }
}
