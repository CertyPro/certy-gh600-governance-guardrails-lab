import type { Task, Policy } from '../types'
import { evaluate } from './policyEngine'

export interface GateResult {
  proceed: boolean
  reason: string
}

// Combines the policy decision with a human approval flag into a final go / no-go.
export function approvalGate(task: Task, policy: Policy, humanApproved: boolean): GateResult {
  const decision = evaluate(task, policy)
  if (!decision.allowed) return { proceed: false, reason: decision.reasons.join('; ') }
  if (decision.requiresApproval && !humanApproved) {
    return { proceed: false, reason: 'Awaiting human approval' }
  }
  return { proceed: true, reason: decision.requiresApproval ? 'Approved by human' : 'Allowed by policy' }
}
