// Minimal typings for the slice of opentype.js this project uses (the package ships none).
declare module 'opentype.js' {
  export interface RenderOptions {
    kerning?: boolean;
    features?: Record<string, boolean>;
    hinting?: boolean | undefined;
    letterSpacing?: number | undefined;
    tracking?: number | undefined;
  }

  export class Path {
    toPathData(decimalPlaces?: number): string;
    getBoundingBox(): { x1: number; y1: number; x2: number; y2: number };
  }

  export class Font {
    unitsPerEm: number;
    numGlyphs: number;
    getPath(
      text: string,
      x: number,
      y: number,
      fontSize: number,
      options?: RenderOptions,
    ): Path;
    getAdvanceWidth(text: string, fontSize: number, options?: RenderOptions): number;
  }

  export function parse(buffer: ArrayBuffer): Font;
  const opentype: { parse: typeof parse };
  export default opentype;
}
