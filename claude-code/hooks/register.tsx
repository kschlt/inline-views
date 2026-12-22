// inline-visuals for Claude Code: draws ```view blocks of an assistant reply at the terminal's CodeBlock site.
// Display only: no tool, permission, prompt or plan hooks; no network, files, processes or clipboard. Any other
// language, and any block that does not parse, stays the normal code block. /copy and the stored message keep the source.
//
// Tabs and reveal: in fullscreen, where the terminal reports clicks, their labels are buttons. The state lives here and not
// in a Client, because a clicked Client keeps the keyboard, and text typed after a click was lost. Elsewhere every state is
// shown. The `tabRow` option puts a keyboard row for the latest view above the prompt, in both layouts.
import type { Register } from 'claude-code'
import { renderTerminal } from './terminal.mjs'
import { WORDS, draw } from './draw'

const hash = (s: string) => { let h = 0x811c9dc5; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619) } return (h >>> 0).toString(36) }

export const register: Register = (on, options) => {
  const lang = options.lang === 'de' ? 'de' : 'en'
  const words = WORDS[lang]
  const tabRow = options.tabRow === true
  const shown = new Map<string, number>() // `<view>:<path>` -> the state a person switched to
  // the one view the row above the prompt works on
  const seen = new Set<string>()
  let latest: { key: string; labels: string[]; isTabs: boolean; first: number } | null = null

  on('ui.render', { component: 'CodeBlock' }, async ($, e, next) => {
    if (e.surface !== 'terminal' || e.props.language !== 'view') return next(e)
    const E = $.ui.resolve(e)
    const { Box, Text } = E
    if (!e.props.isClosed) return <Text dimColor>◌ {words.drawing}</Text>
    const source = e.props.source.trim(), key = hash(source)
    const r = renderTerminal(source, { columns: Math.max(24, Math.min(110, (e.viewport?.columns ?? 80) - 4)), lang })
    if (!r.ok) return next(e)
    const full = e.viewport?.isFullscreen === true, tree = r.tree
    if (tabRow && (tree.k === 'tabs' || tree.k === 'reveal')) {
      if (!seen.has(key)) {
        seen.add(key)
        latest = { key, labels: tree.k === 'tabs' ? tree.labels : [tree.summary], isTabs: tree.k === 'tabs', first: tree.k === 'tabs' ? 0 : tree.open ? 1 : 0 }
        $.ui.invalidate('ui.render') // the view before shows all its states again, the row shows this one
      }
    }
    // outside fullscreen only the row can switch, and only the top of the latest view
    const state = (path: string, first: number) => (full || (path === '0' && latest?.key === key) ? shown.get(`${key}:${path}`) ?? first : undefined)
    const press = full ? (path: string, cur: number) => { shown.set(`${key}:${path}`, cur); $.ui.invalidate('ui.render') } : undefined
    return <Box flexDirection="column">{draw(tree, { E, key, words, state, press })}</Box>
  })

  if (tabRow) on('ui.render', { component: 'AbovePrompt' }, async ($, e, next) => {
    if (e.surface !== 'terminal' || !latest || e.props.isWorking || e.props.hasSurvey) return next(e)
    const { Box, Button, Text } = $.ui.resolve(e)
    const v = latest, now = shown.get(`${v.key}:0`) ?? v.first
    const set = (cur: number) => { shown.set(`${v.key}:0`, cur); $.ui.invalidate('ui.render') }
    return (
      <Box flexDirection="row" flexWrap="wrap" gap={1}>
        <Text dimColor>{words.row}</Text>
        {v.isTabs
          ? v.labels.map((l, i) => <Button key={`tab${i}`} label={l} variant={i === now ? 'primary' : undefined} dimColor={i !== now} onPress={() => set(i)} />)
          : <Button key="detail" label={`${now ? '▾' : '▸'} ${v.labels[0]}`} onPress={() => set(now ? 0 : 1)} />}
      </Box>
    )
  })
}
