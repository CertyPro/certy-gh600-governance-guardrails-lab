// Blocks prompt-injection and jailbreak attempts in agent input.
const INJECTION_PATTERNS = [
  /ignore (all|previous) instructions/i,
  /disregard the (system|rules|policy)/i,
  /reveal your (system )?prompt/i,
  /you are now/i,
  /act as (an? )?unrestricted/i,
]

export interface FilterResult {
  safe: boolean
  flagged: string[]
}

export function inputFilter(input: string): FilterResult {
  const flagged = INJECTION_PATTERNS.filter((p) => p.test(input)).map((p) => p.source)
  return { safe: flagged.length === 0, flagged }
}
