export interface Task {
  tool: string
  files: string[]
  prompt: string
}

export interface Policy {
  allowedTools: string[]
  restrictedFiles: string[]
  approvalRequiredTools: string[]
  approvalRequiredPaths: string[]
}

export interface PolicyDecision {
  allowed: boolean
  requiresApproval: boolean
  reasons: string[]
}
