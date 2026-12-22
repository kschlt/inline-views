// Maps the renderer's parts (dist/terminal.mjs, see the README for the format) onto Claude Code's elements, in the hooks
// module and in the Client (switcher.tsx). Layout decisions live in the renderer.

type Span = { t: string; c?: string; bg?: string; b?: 1; d?: 1; i?: 1 }
type Words = { drawing: string; row: string; keys: string; open: string }
export type Ctx = {
  E: any                                      // element table: $.ui.resolve(e) or surface.elements
  key: string                                 // prefix for element keys
  words: Words
  cur?: number                                // state of the top tabs/reveal; undefined = show every state
  client?: (node: any, key: string) => any    // fullscreen: a Client draws tabs and reveal
  press?: (cur: number) => void               // with `cur`, fullscreen: the labels can be clicked too
}

export const WORDS: Record<'en' | 'de', Words> = {
  en: { drawing: 'Drawing …', row: 'View (ctrl+x tab, ←/→, Enter)', keys: 'click, then ←/→ · Esc: back to the prompt · switching is not choosing', open: '(click)' },
  de: { drawing: 'Ansicht wird gezeichnet …', row: 'Ansicht (ctrl+x tab, ←/→, Enter)', keys: 'Klick, dann ←/→ · Esc: zurück zur Eingabe · Umschalten ist keine Auswahl', open: '(Klick)' },
}

/** `p` is the path in the tree: stable keys, so a redraw keeps instances. `grow` fills a row's height. */
export function draw(n: any, c: Ctx, p = '0', grow = false): any {
  const { Box, Text, Markdown, Button } = c.E
  const key = `${c.key}:${p}`
  const kid = (ch: any, i: number | string, g = false) => draw(ch, { ...c, cur: undefined, press: undefined }, `${p}.${i}`, g)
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
      if (c.client && c.cur === undefined) return c.client(n, key)
      const title = n.title ? <Text bold>{n.title}</Text> : null
      if (c.cur !== undefined) {
        return (
          <Box key={key} flexDirection="column" gap={1}>
            {title}
            {c.press
              ? <Box flexDirection="row" flexWrap="wrap" gap={1}>{n.labels.map((l: string, i: number) => <Button key={`${key}:t${i}`} label={l} variant={i === c.cur ? 'primary' : undefined} dimColor={i !== c.cur} onPress={() => c.press!(i)} />)}</Box>
              : <Text>{n.labels.map((l: string, i: number) => <Text key={`l${i}`} bold={i === c.cur} color={i === c.cur ? 'suggestion' : undefined} dimColor={i !== c.cur}>{`${i === c.cur ? '▸' : ' '} ${l}   `}</Text>)}</Text>}
            {kid(n.panes[c.cur], c.cur)}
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
      if (c.client && c.cur === undefined) return c.client(n, key)
      const open = c.cur !== 0
      return (
        <Box key={key} flexDirection="column">
          {c.press && c.cur !== undefined
            ? <Button key={`${key}:t`} label={`${open ? '▾' : '▸'} ${n.summary}`} onPress={() => c.press!(open ? 0 : 1)} />
            : <Text bold>{open ? '▾' : '▸'} {n.summary}</Text>}
          {open ? <Box flexDirection="column" paddingLeft={2}>{kid(n.ch, 0)}</Box> : null}
        </Box>
      )
    }
    default:
      return (
        <Box key={key} flexDirection="column" gap={n.gap ?? 0} {...(grow ? { flexGrow: 1 } : {})} {...(n.border ? { borderStyle: 'round', borderColor: n.bc ?? 'inactive', paddingX: 1 } : {})}>
          {(n.ch ?? []).map((ch: any, i: number) => kid(ch, i))}
        </Box>
      )
  }
}
