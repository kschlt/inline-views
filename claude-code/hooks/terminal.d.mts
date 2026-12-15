export const version: string
export function renderTerminal(source: string, opts?: { columns?: number; lang?: string }): { ok: boolean; tree: any; text: string; diagnostics: { level: string; code?: string; message: string }[]; ms: number }
export function treeText(tree: any): string
