// inline-visuals for Claude Code: draws ```view blocks of an assistant reply at the terminal's CodeBlock site.
// Display only: no tool, permission, prompt or plan hooks; no network, files, processes or clipboard. Any other
// language, and any block that does not parse, stays the normal code block. /copy and the stored message keep the source.
//
// Tabs and reveal: in fullscreen, where the terminal reports clicks, a Client switches them; it gets the arrow keys only
// after a click. Elsewhere every state is shown. The `tabRow` option puts a keyboard row for the latest view above the
// prompt, in both layouts; that view then follows the row (and, in fullscreen, clicks on its labels).
import type { Register } from 'claude-code'
import { renderTerminal } from './terminal.mjs'
import { WORDS, draw } from './draw'

const hash = (s: string) => { let h = 0x811c9dc5; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619) } return (h >>> 0).toString(36) }

export const register: Register = (on, options) => {
  const lang = options.lang === 'de' ? 'de' : 'en'
  const words = WORDS[lang]
  const tabRow = options.tabRow === true
  // the one view the row above the prompt works on; its state goes when a newer one comes
  const seen = new Set<string>()
  let latest: { key: string; labels: string[]; isTabs: boolean; cur: number } | null = null

  on('ui.render', { component: 'CodeBlock' }, async ($, e, next) => {
    if (e.surface !== 'terminal' || e.props.language !== 'view') return next(e)
    const E = $.ui.resolve(e)
    const { Box, Text, Client } = E
    if (!e.props.isClosed) return <Text dimColor>◌ {words.drawing}</Text>
    const source = e.props.source.trim(), key = hash(source)
    const r = renderTerminal(source, { columns: Math.max(24, Math.min(110, (e.viewport?.columns ?? 80) - 4)), lang })
    if (!r.ok) return next(e)
    const full = e.viewport?.isFullscreen === true, tree = r.tree
    const client = full ? (node: any, k: string) => <Client key={k} module="./switcher.tsx" props={{ node: JSON.parse(JSON.stringify(node)), lang }} /> : undefined
    if (tabRow && (tree.k === 'tabs' || tree.k === 'reveal')) {
      if (!seen.has(key)) {
        seen.add(key)
        latest = { key, labels: tree.k === 'tabs' ? tree.labels : [tree.summary], isTabs: tree.k === 'tabs', cur: tree.k === 'tabs' ? 0 : tree.open ? 1 : 0 }
        $.ui.invalidate('ui.render') // the view before shows all its states again, the row shows this one
      }
      if (latest?.key === key) return <Box flexDirection="column">{draw(tree, { E, key, words, client, cur: latest.cur, press: full ? (cur: number) => { if (latest) latest.cur = cur; $.ui.invalidate('ui.render') } : undefined })}</Box>
    }
    return <Box flexDirection="column">{draw(tree, { E, key, words, client })}</Box>
  })

  if (tabRow) on('ui.render', { component: 'AbovePrompt' }, async ($, e, next) => {
    if (e.surface !== 'terminal' || !latest || e.props.isWorking || e.props.hasSurvey) return next(e)
    const { Box, Button, Text } = $.ui.resolve(e)
    const v = latest
    const set = (cur: number) => { v.cur = cur; $.ui.invalidate('ui.render') }
    return (
      <Box flexDirection="row" flexWrap="wrap" gap={1}>
        <Text dimColor>{words.row}</Text>
        {v.isTabs
          ? v.labels.map((l, i) => <Button key={`tab${i}`} label={l} variant={i === v.cur ? 'primary' : undefined} dimColor={i !== v.cur} onPress={() => set(i)} />)
          : <Button key="detail" label={`${v.cur ? '▾' : '▸'} ${v.labels[0]}`} onPress={() => set(v.cur ? 0 : 1)} />}
      </Box>
    )
  })
}
