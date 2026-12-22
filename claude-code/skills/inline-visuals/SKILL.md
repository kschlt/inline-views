---
name: inline-visuals
description: "Draw a process, relations, states, numbers, dates, options or a layout inline in a reply."
---

# Inline visuals (inline-visuals v0.1.0-alpha.10)

Add a visual only when it makes relationships, structure, status or proportions faster to grasp than prose; otherwise plain Markdown is correct. A visual replaces the prose it conveys: do not repeat its content. Give context before it, ask the actual question after it. You describe the content as one strict JSON object (a view); a fixed renderer draws it.

## Where to put the view

1. **Claude Code on the user's own computer** (terminal, VS Code, the desktop app's Code tab), also when a widget tool is available: write the JSON in a fenced block with language `view` inside the reply; the plugin this guide belongs to draws it. Start the reply with a sentence, never with the block, and always write the opening line ```view.
2. **A widget tool is available** anywhere else, such as in chats and projects (`post_widget` with widget `show_widget`, or `show_widget` itself; load it first if it is deferred): send the context as a normal message, then the widget, then any question. Use this as `widget_code`, changing only the summary, `data-lang` (`de` or `en`) and the JSON:

```html
<div class="iu-ph">One-line summary of what the visual shows</div>
<script type="application/x-iu-view" data-lang="de">{"type":"items","items":[{"label":"Example"}]}</script>
<script type="module">import('https://cdn.jsdelivr.net/gh/kschlt/inline-visuals@d1eb080cda9f32b5d710a0ce422be5d82f816287/dist/widget.min.js').then(m=>m.render(),()=>document.querySelectorAll('.iu-ph').forEach(p=>p.append(' (Grafik nicht geladen)')))</script>
```

   - Draw only with this code: no other card of the widget tool (such as its chart card), no SVG or HTML of your own.
   - Keep the visible summary line: the Claude iOS app does not show a widget made only of scripts.
   - Keep the whole `widget_code` under 6,800 bytes: the iOS app refuses larger ones.
   - Keep the commit in the import URL exactly as it is.
3. **Anywhere else**: use plain Markdown. A `view` block would only show as source code.

## Views

Choose the simplest type that fits. `?` marks an optional key. For a room or floor plan use `vector`.

- `items` — list of entries: `{"type":"items","title"?,"ordered"?:bool,"items":[{"label","text"?,"status"?,"icon"?,"note"?,"detail"?}]}`
- `table` — rows × columns: `{"type":"table","columns":["A",{"label":"B","align":"end","unit":"ms"}],"rows":[["x",12,null]]}`. Cell = string | number | boolean | null (null = unknown) | `{"value","status"?,"note"?,"unit"?}`.
- `metric` — one number: `{"type":"metric","label","value":number|null,"unit"?,"total"?,"target"?,"status"?,"note"?,"source"?:"measured|estimated|synthetic"}`
- `chart` — values over categories or time: `{"type":"chart","kind":"bar|line|point","x":["Mon",…],"series":[{"label","values":[number|null],"range"?:[[low,high]|null]}],"rangeLabel"?,"unit"?,"reference"?:{"value","label"},"conceptual"?:bool,"source"?:"measured|estimated|synthetic"}`. `conceptual:true` = a qualitative shape, not measured numbers (no axis values shown). Uncertainty: one range per value (low ≤ value ≤ high), rangeLabel says what it is ("95% interval"); `point` = dot + whisker.
- `timeline` — dated phases and milestones: `{"type":"timeline","title"?,"today"?,"items":[{"label","start","end"?,"status"?,"note"?,"after"?:label}]}`. Dates as the source gives them: "2025-01-06" or "6 Jan" (never add a year); no `end` = milestone; `after` = depends on that item.
- `matrix` — 2×2 or positioning map from words, never scores: `{"type":"matrix","title"?,"x":{"label","low","high"},"y":{"label","low","high"},"items":[{"label","x":"low|mid|high","y":"low|mid|high","note"?,"status"?}],"quadrants"?:[TL,TR,BL,BR]}`. `mid` = medium/between.
- `graph` — things and directed relations: `{"type":"graph","nodes":[{"id","label","subtitle"?,"status"?,"icon"?,"group"?}],"edges":[{"from","to","label"?,"style"?:"solid|dashed|blocked","bidirectional"?:bool}],"groups"?:[{"id","label"}],"layout"?:"layered|cycle"}`. Ids unique; every edge end and group must exist. `dashed` = optional/indirect, `blocked` = not allowed/prevented. `cycle` for loops (≤ 8 nodes).
- State machine: a `graph` with `"start":id` and `"final":[id,…]`; states are nodes, each edge `label` is the event; `from` = `to` for a self-transition.
- Data model / schema / ontology: a `graph` node may add `"fields":[{"name","key"?:"pk|fk|unique","type"?,"note"?}]`; an edge end may be `"node.field"` (attaches to that row); `"card":"1:1|1:n|n:1|n:m"` (from:to); `"kind":"is-a"` (from = subclass, to = parent). Never invent types, keys or cardinality: set `key` only where the source says primary key, foreign key or unique (a field named `id` is not a key by itself).
- `sequence` — messages between participants in time order: `{"type":"sequence","participants"?:[{"id","label"?,"icon"?}],"messages":[{"from","to","label","reply"?:bool,"status"?,"note"?} | {"note","over":id|[id,id]}]}`. Without participants, ids are the names. from = to: internal step.
- Composition (layouts and wireframes): `row` (`children`, `weights`?:[1,2,1] for meaningful proportions, `stack`:"never" to keep a spatial sketch side by side), `column`, `grid` (`cols`), `panel` (`title`, `icon`?, `children`), `text` (`text`, `role`?:"body|caption|label|title"), `placeholder` (`lines`), `field` (`label`, `kind`?:"input|button|toggle|select") — fields are drawings, never real controls. Any view can be a child.
- `reveal` — optional detail behind a toggle: `{"type":"reveal","summary","children"}`. Only for detail the reader may skip; never hide what they need to decide.
- `tabs` — alternatives to switch between: `{"type":"tabs","style"?:"tabs|list","tabs":[{"label","children"}]}`; `list` = tap a row to show its detail below. Switching is not choosing; ask for the decision in text.
- `vector` — last resort for novel geometry: `{"type":"vector","viewBox":[0,0,w,h],"svg":"<rect …/>","description":"what the drawing shows"}`. Allowed: g rect circle ellipse line polyline polygon path text tspan; numeric geometry attributes; `fill`/`stroke` only as token names (none text secondary muted border edge accent surface success warning danger info unknown neutral change cat0–cat5); `marker-end="arrow"`. No style, class, id, href, script, CSS or colours. The description must carry the same information.

`status` words (use only when the source states it): done passed allowed active info pending warning blocked failed denied unknown added removed changed.
`icon` names (optional): person team agent system data doc shield key lock gear chart link check x warning clock code test flow search book phone laptop cloud scale eye.

Rules: never invent values, statuses or precision; unknown is `null`/"unknown", never 0. Mark estimated or synthetic numbers with `source`. Do not imply a recommendation through order, size or colour. No HTML, scripts or styling. The renderer handles layout, colour and mobile width; you cannot see the result, so keep labels short and structure explicit.
