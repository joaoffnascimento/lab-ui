# ADR-0020: Share the visual language through a design system package

- **Status:** Accepted
- **Date:** 2026-12-22
- **Scope:** shared

## Context

The seven projects were built to prove behaviour, and their interfaces show it: system fonts, default form controls, one stylesheet per project with its own colours. Each works and passes its accessibility checks, but none invites a visitor in, and no two look like the work of the same person. Rebuilding seven interfaces by hand would repeat what happened to configuration before ADR-0017: seven sets of colours, spacings and buttons that drift apart.

ADR-0010 keeps the browser applications on the platform: custom elements in the light DOM, no framework. The client core and its tests do not depend on how the interface looks.

## Decision

- A separate repository holds one package, `@joaoffnascimento/lab-ui`: design tokens, base styles, components as CSS classes, a small set of icons, self-hosted fonts and the few helpers that need behaviour (theme, toasts). It has no framework and no build step that a consumer must run.
- The visual language is one family: dark by default with a light theme, a fine grid, hairline borders, a sans for reading and a monospace for labels and numbers, and one accent colour per project. `docs/design-system.md` is the contract.
- Each project consumes the package as a dependency of its web application, first from a committed tarball in `vendor/`, later from the npm registry, exactly like the tooling package of ADR-0017.
- Only the interface layer of each project is rebuilt. `core/`, `adapters/` and their tests stay. `docs/frontend-standard.md` says how the layer is organised.
- Reference dashboards were studied for their visual language only. No code, text or image of theirs is copied.
- The package has a showcase page with every token and component in both themes. It is what gets reviewed by eye and audited for accessibility.

This adds a rule to ADR-0010 (styles come from the package) and does not change it.

## Consequences

**Positive**
- The seven projects read as one body of work, and a change of taste is made once.
- A project's stylesheet shrinks to its accent and what is unique to it.
- The strict content security policy survives: fonts and icons are local.

**Negative / trade-offs**
- One more repository to version, and a run-time dependency where there was none.
- A redesign touches every end-to-end test that selected by structure; tests must select by role and label.
- Captures, GIFs and READMEs of the seven projects have to be made again.
- The fonts are under the SIL Open Font License, not CC0 or CC BY; `ASSETS.md` records them.

## Alternatives considered

| Option | Why not |
|---|---|
| Move the interfaces to React with a component library | Rewrites the whole layer in seven projects and gives up the thesis of ADR-0010 |
| One stylesheet copied into each project | Seven copies that drift, as configuration did |
| A utility CSS framework | A build dependency and class soup in hand-written elements, for seven small applications |
| Shadow DOM components | Styles would have to be shipped inside each component, and global tokens and form semantics get harder for little gain here |

## References

- ADR-0010, ADR-0015, ADR-0017
- `docs/design-system.md`, `docs/frontend-standard.md`
