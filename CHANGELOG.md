# Changelog

## 0.3.2

Compatible with 0.3.1.

- Fixed: `syncList` left nodes behind when two items shared a key, one more on every update, and when the container already had more than one child of its own.
- Fixed: `createSheet` lost the focus when the first control of the panel was disabled or hidden.
- Fixed: `open()` on a wide screen made the whole page inert; now it does nothing there, because the panel is part of the page.
- Fixed: toasts could not be read or closed while a sheet was open.
- Fixed: closing a toast from the keyboard sent the focus to the top of the page; it goes back to where it was.
- Fixed: `duration: Infinity` removed the toast at once; it keeps the message until it is closed.
- Fixed: the package can be imported where there is no DOM, for example on a server.
- The package no longer asks for a Node version: it runs in the browser.

## 0.3.1

Compatible with 0.3.0.

- Added the `--lab-reading` token.
- Fixed: controls at any depth of a scrolling column or of an open sheet draw their focus ring inside, so it is not cut.
- A skeleton inside `lab-messages` is shown and tested to keep the reading column.

## 0.3.0

Compatible with 0.2.0.

- Added `lab-shell--fill`, `lab-shell__detail--start`, `lab-list__item`, `lab-live`, `lab-details`, `data-on` and `data-off` on icon buttons, `lab-tile__media--mirrored`, `lab-tile__badge--ok|--warn`, `lab-tile--floating`, `lab-topbar__name` and the `edit` icon.
- Fixed: `hidden` wins over `lab-sheet-control`; a wrapped toolbar is no longer an oval and keeps its own width on a stage; two navigation items stay together on a phone; list dividers reach custom elements; `lab-list__trailing` grows for three actions; a conversation in a wide panel keeps a reading width; `lab-card` composes with `lab-stack`; panels and the top bar no longer cut focus rings; the margin of the top bar no longer makes a full height page scroll.

## 0.2.0

Compatible with 0.1.0.

- Added `lab-banner`, `lab-avatar`, `lab-tile` and `lab-tile-grid`, `lab-messages`, `lab-message`, `lab-typing`, `lab-composer`, `lab-toolbar--dock`, a `console` layout without a side list, busy icon buttons and the `crown` and `offline` icons.
- Added the Room page to the showcase: a video call and an audio room.
- Fixed: a chip keeps 4.5:1 inside a button in every state, because its background is now opaque.
- Fixed: `lab-stage__overlay` is opaque behind its text and controls; the fade is above them.
- `happy-dom` raised to 21 for two high severity advisories (development only).

## 0.1.0

- Tokens with a dark and a light theme, derived from one accent per project.
- Base styles and `lab-` components, with the `stage`, `console` and `document` layouts.
- Self-hosted Instrument Sans and JetBrains Mono.
- Icons, `h`, `setText`, `setAttribute`, `syncList`, `LabElement`, theme, toasts, sheet and slider helpers.
- Showcase page, with hover and focus shown side by side.
- Dark by default on every system; `--lab-line-field` for control outlines; toasts pause under pointer or focus.
