# @joaoffnascimento/lab-ui

Design system of the lab projects: tokens, base styles, components as CSS classes, icons, self-hosted fonts and a few DOM helpers. No framework, works under a strict content security policy. Decision: [ADR-0020](docs/adr/0020-share-the-visual-language-through-a-design-system-package.md).

## What it looks like

The showcase has one realistic screen per layout. `pnpm showcase` serves it locally.

| | |
|---|---|
| ![A video stage with the question laid over the base of the video and a control bar under it](docs/img/stage-dark-1440.png) | ![A console with a library, uploads in progress and a detail panel](docs/img/console-dark-1440.png) |
| ![A video call with five tiles, a recording banner, a docked toolbar and a chat panel](docs/img/room-call-dark-1440.png) | ![An audio room with speakers on stage, an audience list and a queue of raised hands](docs/img/room-audio-dark-1440.png) |

## Use

```json
{ "dependencies": { "@joaoffnascimento/lab-ui": "file:../../vendor/joaoffnascimento-lab-ui-0.3.1.tgz" } }
```

```ts
import '@joaoffnascimento/lab-ui/styles.css';
import './theme.css'; // :root { --lab-accent: #ff8c42; }
import { createTheme, createToaster, createSheet, bindSlider, h, icon, LabElement, setText, syncList } from '@joaoffnascimento/lab-ui';
```

A project sets `--lab-accent` once. The text, focus, soft, line and ink variants are derived in CSS. Dark is the default whatever the system prefers; light is `data-theme="light"` on `<html>`, set when the reader chooses it with `createTheme()`, which remembers the choice. Controls are outlined with `--lab-line-field` (3:1); `--lab-line-strong` is for dividers.

CSS: `styles.css` (everything), `fonts.css`, `tokens.css`, `base.css`, `components.css`. JavaScript: `dom`, `element`, `theme`, `toast`, `icons`, `sheet`, `slider` (or all from the package root).

## Helpers

| Export | What it does |
|---|---|
| `h(tag, attributes, children)` | Creates an element; strings become text nodes |
| `setText, setAttribute` | Write only when something changes |
| `syncList(container, items, { key, create, update })` | Updates a list in place, keeping nodes and focus |
| `LabElement<State, Context>` | Custom element with `connect(context)`, `build()` once and `render(state)` |
| `createTheme()` | Applies dark, or the light theme the reader chose before; `set`, `toggle`, `subscribe` |
| `createToaster({ closeLabel })` | Short messages in a live region; the timer pauses under pointer or focus, failures stay until closed |
| `createSheet(panel)` | Opens the `console` detail panel as a sheet on narrow screens: focus, Escape, inert background |
| `bindSlider(input)` | Keeps the filled part of a slider in step |
| `icon(name, { label })` | Inline SVG, hidden from screen readers unless labelled |

## Components

```html
<!-- Type -->
<p class="lab-eyebrow">…</p> <h1 class="lab-display">…</h1> <h2 class="lab-title">…</h2>
<p class="lab-label">…</p> <p class="lab-lede">…</p> <article class="lab-prose">…</article>

<!-- Top bar -->
<header class="lab-topbar">
  <a class="lab-topbar__mark" href="/"><span class="lab-topbar__badge" aria-hidden="true">pt</span><span>…</span></a>
  <nav class="lab-topbar__nav" aria-label="…"><a aria-current="page" href="#one">…</a></nav>
  <div class="lab-topbar__actions">…</div>
</header>

<!-- Layouts -->
<main class="lab-shell" data-layout="stage">
  <header>…</header>
  <div class="lab-stage"><video class="lab-stage__media"></video><div class="lab-stage__overlay lab-on-scene">…</div></div>
  <div class="lab-toolbar">…<span class="lab-toolbar__divider"></span>…</div>
</main>
<main class="lab-shell" data-layout="console">
  <nav class="lab-shell__side lab-panel">…</nav>
  <div class="lab-shell__main lab-stack">…</div>
  <section class="lab-shell__detail lab-panel" aria-label="…">
    <button class="lab-icon-button lab-icon-button--quiet lab-sheet-control">…</button>
  </section>
</main>
<main class="lab-shell" data-layout="document"><div class="lab-shell__main lab-stack">…</div></main>

<!-- Actions: variants primary, quiet, danger; no modifier is the ghost button -->
<button type="button" class="lab-button lab-button--primary" aria-busy="false"><span>…</span></button>
<button type="button" class="lab-icon-button" aria-label="…" aria-pressed="false"><!-- icon() --></button>
<kbd class="lab-kbd">K</kbd>
<span class="lab-chip lab-chip--live">…</span> <!-- live, ok, warn, danger, idle -->

<!-- Grouping -->
<button class="lab-card" aria-pressed="false"><span class="lab-label">…</span><span class="lab-card__value">…</span></button>
<div class="lab-panel"><div class="lab-panel__header"><h2 class="lab-label">…</h2></div><div class="lab-panel__body">…</div></div>
<dl class="lab-facts"><dt>…</dt><dd>…</dd></dl>

<!-- Forms -->
<label class="lab-field">
  <span class="lab-field__label">…</span>
  <input class="lab-field__control" aria-invalid="false">
  <span class="lab-field__hint">…</span> <span class="lab-field__error">…</span>
</label>
<label class="lab-switch"><input type="checkbox" role="switch"><span>…</span></label>
<input type="range" class="lab-slider" aria-label="…"> <!-- bindSlider() -->
<div class="lab-segmented" role="radiogroup" aria-label="…">
  <label><input type="radio" name="view"><span>…</span></label>
</div>

<!-- Progress -->
<progress class="lab-progress" max="100" value="40"></progress> <!-- --ok, --danger; no value: indeterminate -->
<span class="lab-countdown__value">00:07</span><progress class="lab-countdown" data-urgent="false"></progress>
<meter class="lab-meter" min="0" max="100" value="64"></meter>

<!-- Rows -->
<ul class="lab-list"><li>
  <button class="lab-list__row" aria-current="false">
    <span class="lab-list__main"><span class="lab-list__title">…</span><span class="lab-list__meta">…</span></span>
    <span class="lab-list__trailing">…</span>
  </button>
</li></ul>
<table class="lab-table"><tr><td class="lab-table__number">…</td><td class="lab-table__optional">…</td></tr></table>

<!-- Faces and overlays -->
<div class="lab-empty"><span class="lab-empty__icon lab-empty__icon--error"></span><h3>…</h3><p>…</p></div>
<span class="lab-skeleton lab-skeleton--title"></span> <!-- --title, --short, --block -->
<dialog class="lab-dialog">…<div class="lab-dialog__actions">…</div></dialog>

<!-- Rooms -->
<div class="lab-banner lab-banner--warn" role="status"> <!-- --ok, --warn, --danger; no modifier is info -->
  <!-- icon() --><p class="lab-banner__message"><strong>…</strong> …</p>
  <button type="button" class="lab-button lab-banner__action"><span>…</span></button>
</div>

<span class="lab-avatar lab-avatar--lg" role="img" aria-label="Ana Lima, speaking, microphone off" data-speaking="true">
  <span aria-hidden="true">AL</span> <!-- or <img class="lab-avatar__image" alt=""> -->
  <span class="lab-avatar__badge lab-avatar__badge--danger"><!-- icon() --></span> <!-- --danger, --accent -->
</span> <!-- --sm, default, --lg -->

<div class="lab-tile-grid"> <!-- 1 to 12 tiles -->
  <figure class="lab-tile" aria-label="Ana Lima, microphone off" data-speaking="false">
    <video class="lab-tile__media"></video> <!-- or a lab-avatar when the camera is off -->
    <figcaption class="lab-tile__bar lab-on-scene">
      <span class="lab-tile__name">Ana Lima</span>
      <span class="lab-tile__badges" aria-hidden="true"><span class="lab-tile__badge lab-tile__badge--danger"></span></span>
    </figcaption>
  </figure>
</div>
<div class="lab-tile-grid lab-tile-grid--spotlight">
  <figure class="lab-tile" data-presenting="true">…</figure>
  <div class="lab-tile-strip" role="group" aria-label="…" tabindex="0">…tiles…</div>
</div>

<div class="lab-messages" role="log" aria-label="…" tabindex="0">
  <p class="lab-message lab-message--system">…</p>
  <article class="lab-message lab-message--own"> <!-- --own, --follow (same author again) -->
    <header class="lab-message__header">
      <span class="lab-message__author">…</span><time class="lab-message__time">14:02</time>
    </header>
    <p class="lab-message__body">…</p>
  </article>
</div>
<p class="lab-typing"><span class="lab-typing__dots" aria-hidden="true"><i></i><i></i><i></i></span>…</p>
<form class="lab-composer">
  <input class="lab-composer__input" aria-label="…">
  <button class="lab-icon-button lab-icon-button--quiet" aria-label="…" aria-busy="false"><!-- icon() --></button>
</form>

<div class="lab-toolbar lab-toolbar--dock" role="toolbar" aria-label="…">…</div>
<span class="lab-chip lab-chip--live lab-chip--danger">…</span> <!-- pulsing red: recording -->

<!-- On and off, independent of aria-pressed: present turns it on; "false" or absent does not -->
<button class="lab-icon-button" data-on="true" aria-label="…"></button>
<button class="lab-icon-button" data-off="true" aria-label="…"></button> <!-- danger, struck through -->

<!-- A row with actions: they sit beside the row, never inside its button -->
<li class="lab-list__item">
  <button class="lab-list__row" aria-current="false"><span class="lab-list__main">…</span></button>
  <span class="lab-list__trailing">…one to three lab-icon-button…</span>
</li>

<!-- Console that fills the window; the panel at the start (write it first in the markup) -->
<main class="lab-shell lab-shell--fill" data-layout="console">
  <section class="lab-shell__detail lab-shell__detail--start lab-panel" aria-label="…">…</section>
  <div class="lab-shell__main">…lab-messages scrolls here…</div>
</main>

<!-- An error of the whole form; the element stays in the page and takes no room while empty -->
<form class="lab-stack">
  <div class="lab-banner lab-banner--danger lab-live" role="alert">
    <!-- icon() --><p class="lab-banner__message lab-live__text"></p>
  </div>
  …
</form>
<p class="lab-live" role="status"></p>

<details class="lab-details"><summary>…</summary><div class="lab-details__body">…</div></details>

<video class="lab-tile__media lab-tile__media--mirrored"></video>
<span class="lab-tile__badge lab-tile__badge--ok"></span> <!-- --ok, --warn, --danger, --accent -->
<div class="lab-stage">…<figure class="lab-tile lab-tile--floating">…</figure></div> <!-- --start: left corner -->

<span class="lab-topbar__name">…</span> <!-- hidden from sight under 30rem, still read -->
```

### Behaviour worth knowing

- `hidden` always wins, also over `lab-sheet-control`.
- A filling console is as tall as the window less the top bar; set `--lab-fill-height` when more sits above it. The token `--lab-reading` (44rem) is the width of a conversation in a wide panel; put the loading skeleton inside `lab-messages` (with `aria-hidden="true"`) and it keeps that column.
- On and off come from `data-on` and `data-off`, so `aria-pressed` keeps the meaning your project gives it. Keep the normal icon under `data-off`: the line through it is drawn for you. Say the state in the `aria-label`.
- An error of the whole form is a `lab-banner--danger` as the first child of the form, with `role="alert"`; an error of one field stays in `lab-field__error`.
- Actions inside a live region that collapses when empty are unreachable while it is empty.
- Focus is never cut: a panel stops clipping while something inside it shows a ring.

### Banners and conversations

- A banner uses `role="status"` when the reader can carry on (reconnecting, being recorded, back online) and `role="alert"` when something stops them until they act (no permission, connection lost for good). Keep the element in the page and change its text: a region created together with its message is often not announced.
- `role="log"` announces new messages only. Append to the log, never rebuild it. Keep the typing line outside, so it is not announced on every keystroke.
- Say the states of a person (speaking, muted, hand raised) in the `aria-label` of the avatar or the tile: rings and badges are only visual.
- The tile grid keeps its own height; set `--lab-tile-grid-height` when your screen has more or less around it, and keep at least 22rem so that twelve people still fit a phone.

Layout helpers: `lab-stack`, `lab-row`, `lab-grow`, `lab-mono`, `lab-muted`, `lab-visually-hidden`.

## Things to know

- Put `lab-on-scene` on anything that floats over a picture or video, so it stays dark in the light theme.
- The detail panel of a `console` shell must be a `section` or `div`, not an `aside`: it takes `role="dialog"` while it is a sheet.
- The narrow layouts use 768 px and 1100 px; `lab-sheet-control` shows only where the detail is a sheet.
- A range or a countdown needs an `aria-label`; an icon button needs a label in the language of the page.
- Build tools may lower `light-dark()`; keep theme switching on `<html>`.

## Workarounds that can go (0.3.0)

Remove each rule, then look at the screen: a project may have tuned more than the package does.

| Project | Workaround | Instead |
|---|---|---|
| streamdrive | `.sd-rows > * + *`, `.sd-rows > *` | `lab-list` (direct children) |
| streamdrive | `.sd-row`, `.sd-row:has(…)`, `.sd-row > .lab-list__row`, `.sd-row-actions` | `lab-list__item` + `lab-list__trailing` |
| streamdrive | "Rename" / "Renomear" text | `icon('edit')` |
| walkie-tty | `tt-room .lab-shell…`, `tt-message-list`, `.tt-room__stream` flex chain | `lab-shell--fill` |
| walkie-tty | `.tt-people { order: -1 }` + columns | `lab-shell__detail--start` |
| walkie-tty | `[hidden] { display: none }` | `hidden` wins |
| onair | `.lab-shell[data-layout="stage"] > onair-player { width: auto }`, `.onair-controls` radius | `lab-toolbar` |
| onair | `.onair-console .lab-list__trailing { width: auto }` | `lab-list__trailing` grows |
| meet-rooms | `.lab-icon-button[data-on]`, `[data-off]` | same attributes, now in the package |
| meet-rooms | `.mr-lobby__content > .lab-field__error…` | `lab-banner--danger lab-live` |
| meet-rooms | `.mr-tile--mirrored` | `lab-tile__media--mirrored` |
| meet-rooms | `.mr-settings summary` | `lab-details` |
| meet-rooms | `.mr-alone:empty` | `lab-live` |
| meet-rooms | `.mr-chat-panel` height/flex | `lab-shell--fill` |
| open-mic | `om-audio-gate p:empty` | `lab-live` |
| telekinesis | `.tk-alert:empty, .tk-notice:empty` | `lab-live` |
| telekinesis | `.tk-mirrored` (tiles) | `lab-tile__media--mirrored` |
| telekinesis | `.tk-brand` (< 30rem) | `lab-topbar__name` |
| telekinesis | `tk-camera-preview` position and size | `lab-tile--floating` |
| plot-twist | `.twist-option .lab-chip`, `twist-choice-overlay` gradient | since 0.2.0 |

## Development

```bash
pnpm audit           # pnpm audit --audit-level high
pnpm verify          # lint, types, test layout, unit tests with coverage
pnpm showcase        # build and open the showcase
pnpm test:a11y       # accessibility audit and keyboard journeys
pnpm capture         # screenshots into artifacts/showcase
pnpm pack:tarball && pnpm test:consumer
```

## License

MIT. The fonts are under the SIL Open Font License; see [ASSETS.md](ASSETS.md).
