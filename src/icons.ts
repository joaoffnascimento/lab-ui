import { type EIconName, ICON_PATHS } from './icon-paths.ts';

export { type EIconName, ICON_PATHS } from './icon-paths.ts';

const SVG_NAMESPACE = 'http://www.w3.org/2000/svg';

export interface IIconOptions {
  /** Set only when the icon stands alone; next to text it stays hidden from screen readers. */
  readonly label?: string;
}

const PRESENTATION = {
  class: 'lab-icon',
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  'stroke-width': '1.75',
  'stroke-linecap': 'round',
  'stroke-linejoin': 'round',
};

function createPath(data: string): SVGPathElement {
  const path = document.createElementNS(SVG_NAMESPACE, 'path');
  path.setAttribute('d', data);
  return path;
}

export function icon(name: EIconName, options: IIconOptions = {}): SVGSVGElement {
  const svg = document.createElementNS(SVG_NAMESPACE, 'svg');
  const naming: Record<string, string> = options.label
    ? { role: 'img', 'aria-label': options.label }
    : { 'aria-hidden': 'true', focusable: 'false' };
  for (const [attribute, value] of Object.entries({ ...PRESENTATION, ...naming })) {
    svg.setAttribute(attribute, value);
  }
  svg.append(...ICON_PATHS[name].map(createPath));
  return svg;
}
