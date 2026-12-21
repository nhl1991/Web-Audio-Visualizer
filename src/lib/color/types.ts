export type Color = RGB | RGBA | HSL | HSLA | HEX;
interface RGB {
  red: number;
  green: number;
  blue: number;
}

export interface RGBA extends RGB {
  alpha: number;
}

export interface HSL {
  hue: number;
  saturation: number;
  lightness: number;
}

export interface HSLA extends HSL {
  alpha: number;
}

export type HEX = `#${string}`;
