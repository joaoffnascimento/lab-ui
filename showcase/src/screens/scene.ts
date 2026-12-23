const NAMESPACE = 'http://www.w3.org/2000/svg';

function shape(tag: string, attributes: Record<string, string | number>): SVGElement {
  const node = document.createElementNS(NAMESPACE, tag);
  for (const [name, value] of Object.entries(attributes)) {
    node.setAttribute(name, String(value));
  }
  return node;
}

function sky(): SVGElement[] {
  const stars = Array.from({ length: 70 }, (_, index) => {
    const x = (index * 197) % 1600;
    const y = (index * 89) % 380;
    return shape('circle', { cx: x, cy: y, r: index % 7 === 0 ? 2.4 : 1.2, fill: '#dfe9f5', opacity: 0.55 });
  });
  return [
    shape('rect', { width: 1600, height: 900, fill: '#0b1322' }),
    ...stars,
    shape('circle', { cx: 1220, cy: 190, r: 62, fill: '#e9e4d0' }),
  ];
}

function land(): SVGElement[] {
  return [
    shape('path', { d: 'M0 520L260 290 470 460 720 220 1010 500 1250 340 1600 560V900H0z', fill: '#152138' }),
    shape('path', { d: 'M0 600L340 460 640 580 980 430 1320 600 1600 500V900H0z', fill: '#101a2c' }),
    shape('rect', { y: 650, width: 1600, height: 250, fill: '#070b13' }),
  ];
}

function train(): SVGElement[] {
  const windows = Array.from({ length: 12 }, (_, index) => {
    const isLit = index % 5 !== 3;
    return shape('rect', {
      x: 150 + index * 92,
      y: 548,
      width: 56,
      height: 40,
      rx: 8,
      fill: isLit ? '#ffcf7a' : '#1d2940',
    });
  });
  return [shape('rect', { x: 110, y: 520, width: 1180, height: 118, rx: 28, fill: '#0f1726' }), ...windows];
}

// Something bright behind the sheet, like a lit frame and its captions, to prove the sheet hides it.
function glare(): SVGElement[] {
  const caption = shape('text', { x: 800, y: 800, fill: '#111111', 'font-size': 64, 'text-anchor': 'middle' });
  caption.textContent = 'A CAPTION AT THE FOOT OF THE FRAME';
  const above = shape('text', { x: 800, y: 620, fill: '#111111', 'font-size': 48, 'text-anchor': 'middle' });
  above.textContent = 'A bright frame, the kind that shows through';
  return [shape('rect', { y: 560, width: 1600, height: 340, fill: '#fdfbf3' }), above, caption];
}

export function createScene(label: string): SVGElement {
  const attributes = { viewBox: '0 0 1600 900', class: 'lab-stage__media', role: 'img', 'aria-label': label };
  const svg = shape('svg', { ...attributes, preserveAspectRatio: 'xMidYMid slice' });
  const isBright = new URLSearchParams(location.search).get('scene') === 'bright';
  svg.append(...sky(), ...land(), ...train(), ...(isBright ? glare() : []));
  return svg;
}
