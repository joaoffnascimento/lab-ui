import { readFileSync } from 'node:fs';

type IRgb = readonly [number, number, number];

export interface IOklch {
  readonly l: number;
  readonly c: number;
  readonly h: number;
}

export const TOKENS = readFileSync(new URL('../../styles/tokens.css', import.meta.url), 'utf8');

/** A number written in tokens.css, so that the tests follow the stylesheet instead of copying it. */
export function tokenNumber(pattern: RegExp): number {
  const found = pattern.exec(TOKENS)?.[1];
  if (found === undefined) {
    throw new RangeError(`tokens.css no longer matches ${pattern}; update the test.`);
  }
  return Number(found);
}

export function tokenPair(name: string): { light: string; dark: string } {
  const found = new RegExp(`${name}: light-dark\\((#[0-9a-f]{6}), (#[0-9a-f]{6})\\)`).exec(TOKENS);
  if (!found?.[1] || !found[2]) {
    throw new RangeError(`tokens.css has no light-dark() pair for ${name}.`);
  }
  return { light: found[1], dark: found[2] };
}

function toLinear(channel: number): number {
  return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
}

function parseHex(hex: string): IRgb {
  const value = Number.parseInt(hex.slice(1), 16);
  return [toLinear(((value >> 16) & 255) / 255), toLinear(((value >> 8) & 255) / 255), toLinear((value & 255) / 255)];
}

// Björn Ottosson's OKLab matrices.
export function toOklch(hex: string): IOklch {
  const [red, green, blue] = parseHex(hex);
  const long = Math.cbrt(0.4122214708 * red + 0.5363325363 * green + 0.0514459929 * blue);
  const medium = Math.cbrt(0.2119034982 * red + 0.6806995451 * green + 0.1073969566 * blue);
  const short = Math.cbrt(0.0883024619 * red + 0.2817188376 * green + 0.6299787005 * blue);
  const a = 1.9779984951 * long - 2.428592205 * medium + 0.4505937099 * short;
  const b = 0.0259040371 * long + 0.7827717662 * medium - 0.808675766 * short;
  const l = 0.2104542553 * long + 0.793617785 * medium - 0.0040720468 * short;
  return { l, c: Math.hypot(a, b), h: Math.atan2(b, a) };
}

/** Linear sRGB, clipped to the gamut as browsers paint it. */
function toRgb({ l, c, h }: IOklch): IRgb {
  const a = c * Math.cos(h);
  const b = c * Math.sin(h);
  const long = (l + 0.3963377774 * a + 0.2158037573 * b) ** 3;
  const medium = (l - 0.1055613458 * a - 0.0638541728 * b) ** 3;
  const short = (l - 0.0894841775 * a - 1.291485548 * b) ** 3;
  const clip = (value: number) => Math.min(1, Math.max(0, value));
  return [
    clip(4.0767416621 * long - 3.3077115913 * medium + 0.2309699292 * short),
    clip(-1.2684380046 * long + 2.6097574011 * medium - 0.3413193965 * short),
    clip(-0.0041960863 * long - 0.7034186147 * medium + 1.707614701 * short),
  ];
}

function luminance([red, green, blue]: IRgb): number {
  return 0.2126 * red + 0.7152 * green + 0.0722 * blue;
}

export function contrast(first: string | IOklch, second: string | IOklch): number {
  const values = [first, second].map((color) => {
    return luminance(typeof color === 'string' ? parseHex(color) : toRgb(color));
  });
  const [high = 0, low = 0] = values.sort((a, b) => b - a);
  return (high + 0.05) / (low + 0.05);
}
