// Maps the renderer's parts (dist/terminal.mjs, see the README for the format) onto Claude Code's elements, in the hooks
// module. Layout decisions live in the renderer.

type Span = { t: string; c?: string; bg?: string; b?: 1; d?: 1; i?: 1 }
type Words = { drawing: string; row: string; keys: string }
export type Ctx = {
  E: any                                      // element table: $.ui.resolve(e) or surface.elements
  key: string                                 // prefix for element keys
  words: Words
  state?: (at: number, first: number) => number | undefined // what tabs/reveal number `at` show; undefined = every state
  press?: (at: number, cur: number) => void // fullscreen: the labels are buttons
  border?: string                             // frame colour where the terminal's is too strong
  mark?: boolean                              // VS Code draws every button alike: the open tab needs a sign
  inTabs?: boolean                            // the outer tabs already carry the hint
}

export const WORDS: Record<'en' | 'de', Words> = {
  en: { drawing: 'Drawing …', row: 'View (ctrl+x tab, ←/→, Enter)', keys: 'click to switch · switching is not choosing' },
  de: { drawing: 'Ansicht wird gezeichnet …', row: 'Ansicht (ctrl+x tab, ←/→, Enter)', keys: 'Klick schaltet um · Umschalten ist keine Auswahl' },
}

/** `p` is the path in the tree: stable keys, so a redraw keeps instances. `grow` fills a row's height. */
export function draw(n: any, c: Ctx, p = '0', grow = false): any {
  const { Box, Text, Markdown, Button, Svg } = c.E
  const key = `${c.key}:${p}`
  const kid = (ch: any, i: number | string, g = false) => draw(ch, c, `${p}.${i}`, g)
  switch (n.k) {
    case 'line': {
      if (n.lead) {
        return (
          <Box key={key} flexDirection="row">
            <Box width={n.lead.reduce((a: number, s: Span) => a + [...s.t].length, 0)} flexShrink={0}>{kid({ k: 'line', s: n.lead }, 'a')}</Box>
            <Box flexShrink={1}>{kid({ k: 'line', s: n.s }, 'b')}</Box>
          </Box>
        )
      }
      return (
        <Text key={key} wrap={n.trunc ? 'truncate-end' : 'wrap'}>
          {n.s.map((s: Span, i: number) => <Text key={`s${i}`} color={s.c} backgroundColor={s.bg} bold={!!s.b} dimColor={!!s.d} italic={!!s.i}>{s.t}</Text>)}
        </Text>
      )
    }
    case 'svg': return <Box key={key} flexDirection="column"><Svg source={n.source} alt={n.alt} width={n.w} height={n.h} /></Box>
    case 'md': return <Markdown key={key} text={n.text} />
    case 'row': {
      const total = n.weights.reduce((a: number, b: number) => a + b, 0)
      return (
        <Box key={key} flexDirection="row" gap={n.gap ?? 1}>
          {n.ch.map((ch: any, i: number) => <Box key={`c${i}`} flexDirection="column" width={`${Math.floor((100 * n.weights[i]) / total) - 1}%`} flexShrink={1}>{kid(ch, i, true)}</Box>)}
        </Box>
      )
    }
    case 'tabs': {
      const title = n.title ? <Text bold>{n.title}</Text> : null
      const cur = c.state?.(n.at, 0), list = n.style === 'list'
      if (cur !== undefined) {
        return (
          <Box key={key} flexDirection="column" gap={1}>
            {title}
            {c.press
              ? <Box flexDirection={list ? 'column' : 'row'} flexWrap={list ? 'nowrap' : 'wrap'} gap={list ? 0 : 1}>{n.labels.map((l: string, i: number) => <Button key={`${key}:t${i}`} label={c.mark && i === cur ? `▾ ${l}` : l} variant={i === cur ? 'primary' : undefined} dimColor={i !== cur} onPress={() => c.press!(n.at, i)} />)}</Box>
              : <Text>{n.labels.map((l: string, i: number) => <Text key={`l${i}`} bold={i === cur} color={i === cur ? 'suggestion' : undefined} dimColor={i !== cur}>{`${i === cur ? '▸' : ' '} ${l}   `}</Text>)}</Text>}
            <Box flexDirection="column" paddingLeft={list ? 2 : 0}>{draw(n.panes[cur], { ...c, inTabs: true }, `${p}.${cur}`)}</Box>
            {c.press && !c.inTabs ? <Text dimColor>{c.words.keys}</Text> : null}
          </Box>
        )
      }
      // every state visible: short panes side by side, else one below the other
      return (
        <Box key={key} flexDirection="column">
          {title}
          <Box flexDirection={n.side ? 'row' : 'column'} gap={1}>
            {n.labels.map((l: string, i: number) => n.side
              ? <Box key={`p${i}`} flexDirection="column" width={`${Math.floor(100 / n.labels.length) - 1}%`} borderStyle="round" borderColor="inactive" paddingX={1}><Text bold color="suggestion">{l}</Text>{kid(n.panes[i], i)}</Box>
              : <Box key={`p${i}`} flexDirection="column"><Text bold color="suggestion">{n.style === 'list' ? '› ' : '▸ '}{l}</Text><Box flexDirection="column" paddingLeft={2}>{kid(n.panes[i], i)}</Box></Box>)}
          </Box>
        </Box>
      )
    }
    case 'reveal': {
      const open = c.state?.(n.at, n.open ? 1 : 0) !== 0
      return (
        <Box key={key} flexDirection="column">
          {c.press
            ? <Button key={`${key}:t`} label={`${open ? '▾' : '▸'} ${n.summary}`} onPress={() => c.press!(n.at, open ? 0 : 1)} />
            : <Text bold>{open ? '▾' : '▸'} {n.summary}</Text>}
          {open ? <Box flexDirection="column" paddingLeft={2}>{kid(n.ch, 0)}</Box> : null}
        </Box>
      )
    }
    default:
      return (
        <Box key={key} flexDirection="column" gap={n.gap ?? 0} {...(grow ? { flexGrow: 1 } : {})} {...(n.border ? { borderStyle: 'round', borderColor: c.border ?? n.bc ?? 'inactive', paddingX: 1 } : {})}>
          {(n.ch ?? []).map((ch: any, i: number) => kid(ch, i))}
        </Box>
      )
  }
}
