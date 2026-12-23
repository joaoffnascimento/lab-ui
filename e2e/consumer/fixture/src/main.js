import '@joaoffnascimento/lab-ui/styles.css';
import './theme.css';
import { createTheme, h, icon } from '@joaoffnascimento/lab-ui';
import { createToaster } from '@joaoffnascimento/lab-ui/toast';

createTheme();
const button = h('button', { type: 'button', class: 'lab-button lab-button--primary' }, [icon('play'), 'Play']);
const toaster = createToaster({ closeLabel: 'Close' });
button.addEventListener('click', () => toaster.show({ message: 'Playing' }));
document.body.append(h('main', {}, [h('h1', {}, ['Consumer']), h('p', { class: 'lab-mono' }, ['00:07']), button]));
