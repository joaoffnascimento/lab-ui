import { h } from '@joaoffnascimento/lab-ui';
import { button } from '../kit.ts';

function article(): HTMLElement {
  return h('article', { class: 'lab-prose' }, [
    h('p', {}, [
      'A large file does not travel in one piece. It is cut into parts, and each part is confirmed before the next ',
      'one counts. When the connection drops, only the part in flight is lost.',
    ]),
    h('h2', {}, ['What the sender sees']),
    h('p', {}, ['The bar never goes backwards. Behind it, three things happen for every part:']),
    h('ul', {}, [
      h('li', {}, ['the part is sent with its position in the file;']),
      h('li', {}, ['the server answers with a ', h('code', {}, ['checksum']), ' of what arrived;']),
      h('li', {}, ['the sender marks it done only when both agree.']),
    ]),
    h('blockquote', {}, [h('p', {}, ['Resuming is a question, not a guess: which parts do you already have?'])]),
    h('h3', {}, ['Asking the question']),
    h('pre', { tabindex: 0 }, [
      h('code', {}, ['GET /v1/uploads/7f3a\n→ { "received": [0, 1, 2, 3], "partBytes": 8388608 }']),
    ]),
    h('p', {}, ['The full contract is in ', h('a', { href: '#document' }, ['the protocol notes']), '.']),
  ]);
}

export function documentScreen(): HTMLElement {
  return h('div', { class: 'lab-shell', 'data-layout': 'document' }, [
    h('div', { class: 'lab-shell__main lab-stack' }, [
      h('p', { class: 'lab-eyebrow' }, ['Field notes · 6 min']),
      h('h1', { class: 'lab-display' }, ['Uploads that survive the tunnel']),
      h('p', { class: 'lab-lede' }, ['Why a dropped connection should cost seconds, not the whole evening.']),
      article(),
      h('div', { class: 'lab-row' }, [button('Back to the files', { icon: 'arrow-left' })]),
    ]),
  ]);
}
