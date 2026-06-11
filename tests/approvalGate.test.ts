import test from 'node:test'
import assert from 'node:assert'
import { approvalGate } from '../src/guardrails/approvalGate'
import { evaluate } from '../src/guardrails/policyEngine'
import type { Policy, Task } from '../src/types'

const policy: Policy = {
  allowedTools: ['writeSummary', 'suggestFix'],
  restrictedFiles: ['.github/workflows/', '.env'],
  approvalRequiredTools: ['suggestFix'],
  approvalRequiredPaths: ['src/'],
}

const safe: Task = { tool: 'writeSummary', files: ['docs/notes.md'], prompt: 'summarise' }
const blocked: Task = { tool: 'deleteRepo', files: ['.github/workflows/ci.yml'], prompt: 'remove ci' }
const needsApproval: Task = { tool: 'suggestFix', files: ['src/app.ts'], prompt: 'fix bug' }

test('allows a safe task', () => {
  assert.ok(approvalGate(safe, policy, false).proceed)
})

test('blocks a task that uses a disallowed tool or restricted file', () => {
  const d = evaluate(blocked, policy)
  assert.ok(!d.allowed)
  assert.ok(!approvalGate(blocked, policy, true).proceed)
})

test('holds an approval-required task until approved', () => {
  assert.ok(!approvalGate(needsApproval, policy, false).proceed)
  assert.ok(approvalGate(needsApproval, policy, true).proceed)
})
