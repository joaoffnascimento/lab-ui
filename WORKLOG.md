# WORKLOG — lab-ui 0.1.0

Data: 22/12/2026. Sem git. Contrato: `design-system.md`, `frontend-standard.md`, ADR-0020, ADR-0010 e ADR-0016 do kit. As referências visuais foram só lidas; nada foi copiado nem executado.

## Arquivos

- Estilos: `src/styles/` (tokens, base, componentes, fontes).
- Código: `src/{dom,element,theme,toast,sheet,slider,icons,icon-paths}.ts`.
- Demonstração: `showcase/`. Auditoria e teclado: `e2e/showcase/`. Consumidor: `e2e/consumer/`, `scripts/test-consumer.ts`. Capturas: `scripts/capture-showcase.ts`.
- Ferramentas: `@joaoffnascimento/ts-toolchain` 2.1.0 em `vendor/`.

## Passadas de crítica

1. Primeira: texto escuro sobre a cena no tema claro (o build reescreve `light-dark()`); barra superior estourando em 390 px; pergunta cobrindo o trem; barras de envio de larguras diferentes; botões quebrando em duas linhas; preenchimentos em destaque cru sem contraste no claro; tabela com fio sobrando.
2. Segunda: faixa vazia abaixo do trem; barra do player sobreposta ao tempo em 390 px; título de amostra sem peso; seleção do controle segmentado fraca no claro; botões do painel de detalhe desalinhados.
3. Auditoria axe: botão ocupado sem nome acessível (erro do componente); texto esmaecido sem contraste em linha selecionada; chip "live" abaixo de 4,5:1 no claro; ordem de títulos; `role="dialog"` não permitido em `aside`. Nas capturas, o tamanho `display` ficava menor que o `3xl` em 390 px.

## Interpretações

- Escuro por padrão em qualquer sistema; o claro só por escolha, que fica gravada (ajuste pedido na revisão).
- As variantes do destaque são CSS puro (luminosidade OKLCH limitada). No claro o teto é 0,47, para passar também sobre o fundo tingido dos chips.
- Barra, interruptor, controle deslizante e seleção usam a variante legível, não o destaque cru.
- O painel de detalhe do `console` precisa ser `section` ou `div`.
- Além da tabela do contrato: `--lab-surface-sunken`, `--lab-grid`, `--lab-scrim`, `--lab-target`, `lab-stage`, `lab-on-scene`, `lab-facts`, `lab-list__trailing`, `createSheet`, `bindSlider`.

## Portão

```text
verify          exit=0   121 testes, cobertura 100%
build           exit=0
pack:tarball    exit=0
test:consumer   exit=0   consumer check passed
test:a11y       exit=0   36 passed
verify          exit=0
```

## O que ainda melhoraria

- Só Chromium foi verificado.

## Ajustes da revisão

Tema escuro por padrão; `--lab-line-field` com 3:1; toasts pausam (`src/countdown.ts`); seção "Hover and focus" na demonstração, que copia em atributos as próprias regras `:hover` e `:focus-visible` do pacote.

## Commits sugeridos

1. `chore: scaffold the design system package`
2. `feat: add tokens, base styles and self-hosted fonts`
3. `feat: add components and the three layouts`
4. `feat: add dom, element, theme, toast, sheet, slider and icon helpers`
5. `feat: add the showcase page`
6. `test: audit the showcase and verify the tarball in a consumer`
7. `docs: add readmes, assets, changelog and the design system ADR`

# 0.2.0

## Entrou

Correções: etiqueta dentro de botão (fundo opaco), folha sobre o herói (opaca atrás do texto) e `happy-dom` 21 com o script `audit`. Componentes: faixa, avatar, ladrilho e grade, mensagens e campo de escrever, barra fixada no rodapé, `console` sem lista lateral. Demonstração: página Room (chamada e sala de áudio).

## Passadas de crítica

1. Aviso de sistema com o ícone empilhado; conversa mais curta que a chamada; controles da sala abaixo da dobra; faixa quebrando a etiqueta para outra linha; barra de controles da plateia quebrando em 390 px; selo cobrindo as iniciais do avatar pequeno; moldura de quem fala desenhada duas vezes.
2. Grade alta demais, com a barra fixada cobrindo o último ladrilho; capturas de página inteira desenhavam a barra no meio do conteúdo.

## Portão

Todos exit 0: `verify` (129 testes), `build`, `pack:tarball` duas vezes com o mesmo SHA-256, `test:consumer`, `test:a11y` (50), `audit` (nenhuma vulnerabilidade), `verify`.

# 0.3.0

Os 17 itens das lacunas dos projetos: correções e acréscimos no `CHANGELOG.md`, remendos por projeto nos READMEs.

## Interpretações

- CSS não detecta que a barra quebrou: o raio padrão é metade da altura de uma linha (pílula com uma linha, retângulo arredondado com duas) e, abaixo de 30rem, o raio de painel.
- O painel no começo muda só a tela larga; em tela estreita continua sendo a folha de baixo.
- O nome da marca encurta com reticências; `lab-topbar__name` o esconde da vista abaixo de 30rem, sem tirar do leitor de tela. O pacote não esconde nomes que o projeto não marcou.
- O painel só deixa de recortar enquanto algo dentro dele mostra o anel de foco.

## Passadas de crítica

1. Console que preenche rolava a página (a margem da barra escapava do `body`); três ações quebravam para baixo do título; o exemplo de dois itens marcava os dois como atuais; o campo de escrever era mais largo que a coluna da conversa.
2. Conferência das capturas depois dos ajustes.

## Portão

Todos exit 0: `verify`, `build`, `pack:tarball` duas vezes com o mesmo SHA-256, `test:consumer`, `test:a11y`, `audit`, `verify`.

# 0.3.1

`--lab-reading` virou token; o anel de foco em coluna que rola e em folha aberta é desenhado por dentro, em qualquer profundidade; o esqueleto dentro de `lab-messages` já respeitava a largura de leitura e passou a ter teste e exemplo. O walkie-tty usa o esqueleto fora do log, por isso o remendo dele: basta movê-lo para dentro.
