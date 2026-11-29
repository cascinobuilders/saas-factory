/** Paths agents may never change without Taylor's approval. Keep in sync with CLAUDE.md. */
export const PROTECTED: RegExp[] = [
  /^CLAUDE\.md$/,
  /^factory\/config\.yaml$/,
  /^factory\/rules\//,
  /^factory\/scoring\//,
  /^factory\/lib\/guardrails\.ts$/,
  /^factory\/scripts\/check-guardrails\.ts$/,
  /^evals\/(?!agent-runs\/)/,
  /^\.github\//,
  /^package(-lock)?\.json$/,
];

export function isProtected(path: string): boolean {
  return PROTECTED.some((re) => re.test(path));
}
