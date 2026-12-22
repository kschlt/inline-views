export type Block = { kind: 'md'; text: string } | { kind: 'view'; raw: string; unterminated?: boolean; parseError?: string }
export function parseDocument(text: string): Block[]
export function renderPictures(source: string, opts?: { width?: number; lang?: string }): { ok: boolean; tree: any; text: string; diagnostics: { level: string; code?: string; message: string }[] }
