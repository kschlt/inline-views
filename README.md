# inline-views

Renders compact view JSON (graphs, tables, metrics, charts, lists) as accessible HTML/SVG inside a chat widget.
The author writes the view; this file draws it deterministically. Built from a private workbench; this repo holds only the bundle.

## Use in a widget

```html
<script type="application/x-iu-view" data-lang="de">{"type":"items","items":[{"label":"Example"}]}</script>
<script src="https://cdn.jsdelivr.net/gh/kschlt/inline-views@v0.1.0-alpha.1/dist/widget.min.js"></script>
```

Always pin a version tag. No network calls, no storage, no eval of author content.

## Versions

[Semantic Versioning 2.0](https://semver.org/). Every release is an annotated git tag `vX.Y.Z` with a section in
[CHANGELOG.md](CHANGELOG.md). Before 1.0.0 anything may change between minor versions. Prereleases (`-alpha.N`, `-beta.N`)
are marked as pre-releases on GitHub and will be published to npm under the `next` tag, never `latest`.
