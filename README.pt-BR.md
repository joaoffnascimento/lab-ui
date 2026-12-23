# @joaoffnascimento/lab-ui

Sistema de design dos projetos do laboratório: tokens, estilos base, componentes em classes CSS, ícones, fontes hospedadas no pacote e alguns auxiliares de DOM. Sem framework e compatível com política de segurança de conteúdo estrita. Decisão: [ADR-0020](docs/adr/0020-share-the-visual-language-through-a-design-system-package.md) (em inglês).

## Como fica

A demonstração tem uma tela realista por layout. `pnpm showcase` a serve na sua máquina.

| | |
|---|---|
| ![Um palco de vídeo com a pergunta sobre a base do vídeo e a barra de controles embaixo](docs/img/stage-dark-1440.png) | ![Um console com a biblioteca, os envios em andamento e o painel de detalhes](docs/img/console-dark-1440.png) |
| ![Uma chamada de vídeo com cinco ladrilhos, a faixa de gravação, a barra de controles fixada e a conversa](docs/img/room-call-dark-1440.png) | ![Uma sala de áudio com quem fala no palco, a plateia em lista e a fila de mãos levantadas](docs/img/room-audio-dark-1440.png) |

## Uso

```json
{ "dependencies": { "@joaoffnascimento/lab-ui": "file:../../vendor/joaoffnascimento-lab-ui-0.3.1.tgz" } }
```

```ts
import '@joaoffnascimento/lab-ui/styles.css';
import './theme.css'; // :root { --lab-accent: #ff8c42; }
import { createTheme, createToaster, createSheet, bindSlider, h, icon, LabElement, setText, syncList } from '@joaoffnascimento/lab-ui';
```

O projeto define `--lab-accent` uma vez. As variantes de texto, foco, suave, linha e tinta são derivadas no CSS. O escuro é o padrão, qualquer que seja o sistema; o claro é `data-theme="light"` no `<html>`, aplicado quando a pessoa escolhe com `createTheme()`, que guarda a escolha. Controles usam o contorno `--lab-line-field` (3:1); `--lab-line-strong` é para divisórias.

CSS: `styles.css` (tudo), `fonts.css`, `tokens.css`, `base.css`, `components.css`. JavaScript: `dom`, `element`, `theme`, `toast`, `icons`, `sheet`, `slider` (ou tudo pela raiz do pacote).

## Auxiliares

| Export | O que faz |
|---|---|
| `h(tag, attributes, children)` | Cria um elemento; textos viram nós de texto |
| `setText, setAttribute` | Só escrevem quando algo muda |
| `syncList(container, items, { key, create, update })` | Atualiza uma lista no lugar, mantendo os nós e o foco |
| `LabElement<State, Context>` | Custom element com `connect(context)`, um `build()` e `render(state)` |
| `createTheme()` | Aplica o escuro, ou o claro escolhido antes; `set`, `toggle`, `subscribe` |
| `createToaster({ closeLabel })` | Mensagens curtas em região viva; o tempo pausa sob o ponteiro ou o foco, e falhas ficam até serem fechadas |
| `createSheet(panel)` | Abre o painel de detalhe do `console` como folha em telas estreitas: foco, Escape, fundo inerte |
| `bindSlider(input)` | Mantém a parte preenchida do controle deslizante |
| `icon(name, { label })` | SVG inline, escondido do leitor de tela quando não tem rótulo |

## Componentes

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

### Comportamentos que vale saber

- `hidden` sempre vence, inclusive sobre `lab-sheet-control`.
- O console que preenche tem a altura da janela menos a barra do topo; defina `--lab-fill-height` quando houver mais coisa acima. O token `--lab-reading` (44rem) é a largura da conversa num painel largo; ponha o esqueleto de carregamento dentro de `lab-messages` (com `aria-hidden="true"`) e ele mantém essa coluna.
- Ligado e desligado vêm de `data-on` e `data-off`, então `aria-pressed` mantém o significado que o projeto der. Mantenha o ícone normal com `data-off`: o risco é desenhado pelo pacote. Diga o estado no `aria-label`.
- O erro do formulário inteiro é um `lab-banner--danger` como primeiro filho do `form`, com `role="alert"`; o erro de um campo continua em `lab-field__error`.
- Ações dentro de uma região viva que some quando vazia ficam inalcançáveis enquanto ela está vazia.
- O foco nunca é cortado: o painel deixa de recortar enquanto algo dentro dele mostra o anel.

### Faixas e conversas

- A faixa usa `role="status"` quando a pessoa pode continuar (reconectando, gravação em andamento, de volta) e `role="alert"` quando algo a impede até agir (sem permissão, conexão perdida de vez). Mantenha o elemento na página e troque o texto: uma região criada junto com a mensagem muitas vezes não é anunciada.
- `role="log"` anuncia só as mensagens novas. Acrescente ao log, nunca o reconstrua. Deixe a linha de "digitando" fora dele, para não ser anunciada a cada tecla.
- Diga os estados da pessoa (falando, mudo, mão levantada) no `aria-label` do avatar ou do ladrilho: anel e selo são só visuais.
- A grade de ladrilhos tem altura própria; defina `--lab-tile-grid-height` quando a tela tiver mais ou menos coisa em volta, com pelo menos 22rem para doze pessoas caberem no telefone.

Layout helpers: `lab-stack`, `lab-row`, `lab-grow`, `lab-mono`, `lab-muted`, `lab-visually-hidden`.

## O que saber

- Use `lab-on-scene` no que flutua sobre imagem ou vídeo, para continuar escuro no tema claro.
- O painel de detalhe do `console` precisa ser `section` ou `div`, não `aside`: ele recebe `role="dialog"` enquanto é folha.
- Os layouts estreitos usam 768 px e 1100 px; `lab-sheet-control` só aparece onde o detalhe é folha.
- Controles deslizantes e contagens precisam de `aria-label`; botão só com ícone precisa de rótulo no idioma da página.
- Ferramentas de build podem reescrever `light-dark()`; troque o tema sempre no `<html>`.

## Remendos que deixam de ser necessários (0.3.0)

Remova cada regra e olhe a tela: o projeto pode ter ajustado mais do que o pacote faz.

| Projeto | Remendo | No lugar |
|---|---|---|
| streamdrive | `.sd-rows > * + *`, `.sd-rows > *` | `lab-list` (filhos diretos) |
| streamdrive | `.sd-row`, `.sd-row:has(…)`, `.sd-row > .lab-list__row`, `.sd-row-actions` | `lab-list__item` + `lab-list__trailing` |
| streamdrive | "Rename" / "Renomear" text | `icon('edit')` |
| walkie-tty | `tt-room .lab-shell…`, `tt-message-list`, `.tt-room__stream` flex chain | `lab-shell--fill` |
| walkie-tty | `.tt-people { order: -1 }` + columns | `lab-shell__detail--start` |
| walkie-tty | `[hidden] { display: none }` | `hidden` já vence |
| onair | `.lab-shell[data-layout="stage"] > onair-player { width: auto }`, `.onair-controls` radius | `lab-toolbar` |
| onair | `.onair-console .lab-list__trailing { width: auto }` | `lab-list__trailing` cresce |
| meet-rooms | `.lab-icon-button[data-on]`, `[data-off]` | mesmos atributos, agora no pacote |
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
| plot-twist | `.twist-option .lab-chip`, `twist-choice-overlay` gradient | desde a 0.2.0 |

## Desenvolvimento

```bash
pnpm audit           # pnpm audit --audit-level high
pnpm verify          # lint, tipos, árvore de testes, testes de unidade com cobertura
pnpm showcase        # gera e abre a demonstração
pnpm test:a11y       # auditoria de acessibilidade e jornadas de teclado
pnpm capture         # capturas em artifacts/showcase
pnpm pack:tarball && pnpm test:consumer
```

## Licença

MIT. As fontes usam a SIL Open Font License; ver [ASSETS.md](ASSETS.md).
