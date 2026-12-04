declare module "fontkit" {
  interface SvgPath {
    scale(x: number, y: number): SvgPath;
    translate(x: number, y: number): SvgPath;
    toSVG(): string;
  }

  interface Glyph {
    advanceWidth: number;
    path: SvgPath;
  }

  interface Font {
    unitsPerEm: number;
    layout(text: string): { glyphs: Glyph[] };
  }

  export function openSync(path: string): Font;
}
