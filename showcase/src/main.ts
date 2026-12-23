import '@joaoffnascimento/lab-ui/styles.css';
import './showcase.css';
import { createTheme, h, type ITheme, icon, setAttribute } from '@joaoffnascimento/lab-ui';
import { mirrorStates } from './force-states.ts';
import { componentsScreen } from './screens/components.ts';
import { consoleScreen } from './screens/console.ts';
import { documentScreen } from './screens/document.ts';
import { roomScreen } from './screens/room/index.ts';
import { stageScreen } from './screens/stage.ts';
import { tokensScreen } from './screens/tokens.ts';

const SCREENS = {
  tokens: tokensScreen,
  components: componentsScreen,
  stage: stageScreen,
  console: consoleScreen,
  document: documentScreen,
  room: () => roomScreen(location.hash),
};
type EScreen = keyof typeof SCREENS;
const NAMES = Object.keys(SCREENS) as EScreen[];
const ACCENTS: Record<string, string> = {
  '#5eead4': 'Teal',
  '#ffd166': 'Amber',
  '#ff8c42': 'Orange',
  '#4f8cff': 'Blue',
  '#ff5d73': 'Rose',
  '#a78bfa': 'Violet',
  '#f472b6': 'Pink',
};

function themeToggle(theme: ITheme): HTMLElement {
  const node = h('button', { type: 'button', class: 'lab-icon-button lab-icon-button--quiet' });
  const paint = () => {
    const isDark = theme.current() === 'dark';
    setAttribute(node, 'aria-label', isDark ? 'Use the light theme' : 'Use the dark theme');
    node.replaceChildren(icon(isDark ? 'sun' : 'moon'));
  };
  node.addEventListener('click', theme.toggle);
  theme.subscribe(paint);
  paint();
  return node;
}

function setAccent(accent: string): void {
  // Through the object model, which the security policy allows.
  document.documentElement.style.setProperty('--lab-accent', accent);
}

function accentPicker(initial: string): HTMLElement {
  const options = Object.entries(ACCENTS).map(([value, name]) => {
    return h('option', { value, selected: value === initial }, [name]);
  });
  const select = h('select', { class: 'lab-field__control', 'aria-label': 'Accent colour' }, options);
  select.addEventListener('change', () => setAccent(select.value));
  return h('div', { class: 'lab-field accent-picker' }, [select]);
}

function topbar(theme: ITheme, accent: string): HTMLElement {
  const links = NAMES.map((name) => h('a', { href: `#${name}` }, [name[0]?.toUpperCase() + name.slice(1)]));
  return h('header', { class: 'lab-topbar' }, [
    h('a', { class: 'lab-topbar__mark', href: '#tokens' }, [
      h('span', { class: 'lab-topbar__badge', 'aria-hidden': 'true' }, ['ui']),
      h('span', { class: 'lab-topbar__name' }, ['lab-ui']),
    ]),
    h('nav', { class: 'lab-topbar__nav', 'aria-label': 'Showcase' }, links),
    h('div', { class: 'lab-topbar__actions' }, [accentPicker(accent), themeToggle(theme)]),
  ]);
}

function show(main: HTMLElement): void {
  const current = NAMES.find((name) => `#${name}` === location.hash.split('/')[0]) ?? 'tokens';
  main.replaceChildren(SCREENS[current]());
  for (const link of document.querySelectorAll('header.lab-topbar .lab-topbar__nav a')) {
    setAttribute(link, 'aria-current', link.getAttribute('href') === `#${current}` ? 'page' : null);
  }
}

// The query string lets the capture script and the audit choose a theme and an accent.
function start(): void {
  const query = new URLSearchParams(location.search);
  const theme = createTheme();
  const asked = query.get('theme');
  if (asked === 'light' || asked === 'dark') {
    theme.set(asked);
  }
  const accent = `#${query.get('accent') ?? '5eead4'}`;
  setAccent(accent in ACCENTS ? accent : '#5eead4');
  mirrorStates();
  const main = h('main');
  document.body.append(topbar(theme, accent), main);
  addEventListener('hashchange', () => show(main));
  show(main);
}

start();
