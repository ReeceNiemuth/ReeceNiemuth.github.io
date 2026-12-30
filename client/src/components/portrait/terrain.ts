// A text-only, projected height field. Coordinates share the portrait's glyph grid.
export const COLS = 180;
export const ROWS = 86;
export const PORTRAIT_X = 15;
export const PORTRAIT_Y = 2;
export type PortraitData = { columns: number; rows: number; cells: (string[] | null)[][] };

export function makeOcclusion(data: PortraitData): Uint8Array {
  const mask = new Uint8Array(COLS * ROWS);
  // Fill each row's silhouette, including holes between glyphs, and add a quiet halo.
  for (let y = 0; y < data.rows; y++) {
    const row = data.cells[y];
    const left = row.findIndex(Boolean);
    let right = row.length - 1;
    while (right >= 0 && !row[right]) right--;
    if (left < 0) continue;
    for (let dy = -2; dy <= 2; dy++) {
      const yy = y + PORTRAIT_Y + dy;
      if (yy < 0 || yy >= ROWS) continue;
      const pad = 4 + (2 - Math.abs(dy));
      for (let xx = Math.max(0, left + PORTRAIT_X - pad); xx <= Math.min(COLS - 1, right + PORTRAIT_X + pad); xx++) mask[yy * COLS + xx] = 1;
    }
  }
  return mask;
}

export function terrainFrame(time: number, mask: Uint8Array): [string, string] {
  const dim = Array<string>(COLS * ROWS).fill(' ');
  const lit = Array<string>(COLS * ROWS).fill(' ');
  for (let depth = 0; depth <= 35; depth++) {
    const d = depth / 35;
    const z = d * 7;
    for (let j = 0; j < 100; j++) {
      const u = j / 99 * 2 - 1;
      const x = u * (76 + 25 * d) + 90;
      const h = Math.sin(u * 5.2 + z * .85 - time * .65) * (6 + d * 6)
        + Math.cos(u * 9.5 - z * .68 + time * .38) * (2.7 + d * 3.8)
        + Math.sin(u * 3.0 + z * .35 + time * .23) * 4;
      const y = 17 + d * 59 + h - u * 8;
      const ix = Math.round(x), iy = Math.round(y);
      if (ix < 2 || ix >= COLS - 2 || iy < 2 || iy >= ROWS - 1) continue;
      const idx = iy * COLS + ix;
      if (mask[idx]) continue;
      const ridge = Math.cos(u * 5.2 + z * .85 - time * .65);
      const edge = Math.min((ix - 1) / 10, (COLS - 2 - ix) / 10, 1);
      if (edge < .35 && (j + depth) % 3) continue;
      if ((depth % 5 === 0 || ridge > .88) && edge > .4) {
        lit[idx] = ridge > .72 ? '+' : ':';
        dim[idx] = ' ';
      } else if (lit[idx] === ' ') dim[idx] = ridge < -.5 ? '.' : ridge > .4 ? ':' : ',';
    }
  }
  const rows = (grid: string[]) => Array.from({ length: ROWS }, (_, y) => grid.slice(y * COLS, (y + 1) * COLS).join('')).join('\n');
  return [rows(dim), rows(lit)];
}
