const NAMESPACE = 'http://www.w3.org/2000/svg';

function shape(tag: string, attributes: Record<string, string | number>): SVGElement {
  const node = document.createElementNS(NAMESPACE, tag);
  for (const [name, value] of Object.entries(attributes)) {
    node.setAttribute(name, String(value));
  }
  return node;
}

/** A silhouette standing in for a camera picture. */
export function portrait(hue: string): SVGElement {
  const attributes = { class: 'lab-tile__media', viewBox: '0 0 160 120', preserveAspectRatio: 'xMidYMid slice' };
  const svg = shape('svg', { ...attributes, 'aria-hidden': 'true' });
  svg.append(
    shape('rect', { width: 160, height: 120, fill: hue }),
    shape('circle', { cx: 122, cy: 28, r: 34, fill: '#ffffff', opacity: 0.06 }),
    shape('path', { d: 'M38 120c2-28 20-40 42-40s40 12 42 40z', fill: '#0b1018', opacity: 0.55 }),
    shape('circle', { cx: 80, cy: 54, r: 23, fill: '#d9b99b' }),
    shape('path', { d: 'M57 52c0-18 11-27 23-27s24 9 23 28c-8-12-15-15-22-16-7 8-15 11-24 15z', fill: '#2a1f1c' }),
  );
  return svg;
}
