// Client for tabs and reveal in the fullscreen layout: arrows, digits, Enter or a click switch what is shown.
// The state stays on the screen; nothing is sent anywhere. Switching is not choosing.
import { WORDS, draw } from './draw'

const ready = new WeakSet<object>()

export default function Switcher({ node, lang }: any, surface: any) {
  const { Box, Text } = surface.elements
  const words = WORDS[lang as 'en' | 'de'], tabs = node.k === 'tabs', n = tabs ? node.labels.length : 2
  const now = () => surface.state?.cur ?? (tabs ? 0 : node.open ? 1 : 0)
  const list = node.style === 'list', top = node.title ? 2 : 0 // rows above the labels: title and gap
  if (!ready.has(surface)) {
    ready.add(surface)
    surface.onKey((e: any) => {
      const to = (cur: number) => surface.setState({ cur: (cur + n) % n })
      if (e.key === 'right' || e.key === 'down') to(now() + 1)
      else if (e.key === 'left' || e.key === 'up') to(now() - 1)
      else if (!tabs && (e.key === 'return' || e.key === ' ')) to(now() + 1)
      else if (tabs && /^[1-9]$/.test(e.key) && Number(e.key) <= n) to(Number(e.key) - 1)
    })
    surface.onPointer((e: any) => {
      if (e.type !== 'down') return
      const y = e.y - top
      if (!tabs) { if (e.y === 0) surface.setState({ cur: now() ? 0 : 1 }); return }
      if (list) { if (y >= 0 && y < n) surface.setState({ cur: y }); return }
      let x = 0
      for (let i = 0; i < n && y === 0; i++) { const w = [...node.labels[i]].length + 4; if (e.x >= x && e.x < x + w) return surface.setState({ cur: i }); x += w + 1 }
    })
  }
  const cur = now(), ctx = { E: surface.elements, key: 'v', words }
  if (!tabs) {
    return (
      <Box flexDirection="column">
        <Text bold>{cur ? '▾' : '▸'} {node.summary}{cur ? '' : <Text dimColor> {words.open}</Text>}</Text>
        {cur ? <Box flexDirection="column" paddingLeft={2}>{draw(node.ch, ctx)}</Box> : null}
      </Box>
    )
  }
  return (
    <Box flexDirection="column" gap={1}>
      {node.title ? <Text bold>{node.title}</Text> : null}
      {list
        ? <Box flexDirection="column">{node.labels.map((l: string, i: number) => <Text key={`l${i}`} bold={i === cur} color={i === cur ? 'suggestion' : undefined} dimColor={i !== cur}>{i === cur ? '› ' : '  '}{l}</Text>)}</Box>
        : <Box flexDirection="row" gap={1}>{node.labels.map((l: string, i: number) => <Text key={`t${i}`} inverse={i === cur} bold={i === cur} dimColor={i !== cur}>{`  ${l}  `}</Text>)}</Box>}
      <Box flexDirection="column" paddingLeft={list ? 2 : 0}>{draw(node.panes[cur], ctx)}</Box>
      <Text dimColor>{words.keys}</Text>
    </Box>
  )
}
