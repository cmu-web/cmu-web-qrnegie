// Circuit Board, Breadboard, Laser Cut and Sewing Machine (the ideate
// collection), and the IDeATe wordmark they and Basic IDeATe share. Like the
// scc games, each keeps the code dark on light, lays out in module units with
// whole pixels per module and letters its own lines inside its design, so
// the image stays square.
import type { BitMatrix } from "qrcode";
import { lettering, round } from "./lettering";
import { darkAt, hash, labelText, layout, svgOpen, unit } from "./boards";
import { solidPattern } from "./games";
import { SizeError, fit, type Lines } from "./screens";
import { clearSpot } from "./styles";

// The IDeATe wordmark: even strokes on a capital height of 100, a
// wide D, narrow e's open at the lower right and a pointed A with a low
// crossbar. The box runs from 0 to `width` across and 0 to 100 down. Strokes
// are drawn centered on `strokes`; the A is a filled shape in `fills`.
const STROKE = 11.3;
export function wordmark() {
  const s = STROKE,
    half = s / 2,
    strokes: string[] = [];
  // I
  strokes.push(`M${half} 0V100`);
  // D: a stem and a bowl, straight along the top and bottom
  const d = 32.53,
    r = 50 - half,
    right = d + 71.8;
  strokes.push(
    `M${d} ${half}H${round(right - r)}A${round(r)} ${round(r)} 0 0 1 ${round(right - r)} ${100 - half}H${d}Z`,
  );
  // e: an oval on the x-height with a bar across its middle
  const e = (cx: number) => {
    const ry = 27.4,
      rx = ry * 0.85,
      cy = 100 - half - ry,
      open = (32 * Math.PI) / 180;
    strokes.push(
      `M${round(cx - rx)} ${round(cy)}H${round(cx + rx)}A${round(rx)} ${ry} 0 1 0 ${round(cx + rx * Math.cos(open))} ${round(cy + ry * Math.sin(open))}`,
    );
    return cx + rx + half;
  };
  e(151.35);
  // A: two legs meeting in a point, the crossbar low
  const x = 185.76,
    a = 76.9,
    lean = a / 2 / 100,
    leg = s * Math.sqrt(1 + lean * lean),
    inner = (100 * 2 * leg) / a,
    bar = 67.7,
    fills = [
      `M${x} 100L${round(x + a / 2)} 0L${round(x + a)} 100H${round(x + a - leg)}L${round(x + a / 2)} ${round(inner)}L${round(x + leg)} 100Z`,
      `M${round(x + leg / 2 + (100 - bar + half) * lean)} ${round(bar - half)}H${round(x + a - leg / 2 - (100 - bar + half) * lean)}V${round(bar + half)}H${round(x + leg / 2 + (100 - bar - half) * lean)}Z`,
    ];
  // T
  strokes.push(`M251.9 ${half}H315.3M283.6 0V100`);
  const width = e(328.24);
  // The A's middle lines: each leg from the point to the middle of its foot,
  // and the crossbar between them
  const middles = `M${round(x + a / 2)} 0L${round(x + leg / 2)} 100M${round(x + a / 2)} 0L${round(x + a - leg / 2)} 100M${round(x + leg / 2 + (100 - bar) * lean)} ${bar}H${round(x + a - leg / 2 - (100 - bar) * lean)}`;
  return {
    width: round(width),
    height: 100,
    strokes: strokes.join(""),
    fills: fills.join(""),
    middles,
  };
}
// The wordmark drawn in `paint`, in its own units
export function wordmarkSvg(paint: string) {
  const w = wordmark();
  return {
    ...w,
    body: `<path d="${w.strokes}" fill="none" stroke="${paint}" stroke-width="${STROKE}"/><path d="${w.fills}" fill="${paint}"/>`,
  };
}
// A mark's place in the code: about `share` of the code's width across,
// `ratio` as tall as it is wide, with `pad` modules of clear space around
// it; smaller when a dense code leaves no room. The box returned includes
// the space.
function markSpot(
  modules: BitMatrix,
  ratio: number,
  share: number,
  pad: number,
  what: string,
  least = 5,
) {
  for (let w = Math.max(least, Math.floor(modules.size * share)); w >= least - 1; w--) {
    const h = Math.max(1, Math.round(w * ratio)),
      spot = clearSpot(modules, w + 2 * pad, h + 2 * pad);
    if (spot) return { x: spot.x, y: spot.y, w: w + 2 * pad, h: h + 2 * pad, pad };
  }
  throw new SizeError(
    `This content leaves no room for ${what}. Choose Basic IDeATe or a shorter URL.`,
  );
}
const inside = (spot: { x: number; y: number; w: number; h: number }) => (x: number, y: number) =>
  x >= spot.x && y >= spot.y && x < spot.x + spot.w && y < spot.y + spot.h;
// The wordmark centered in a box, as wide as it can be at `fill` of the
// box's width or height
function placeWordmark(
  w: { width: number; height: number; body: string },
  x: number,
  y: number,
  width: number,
  height: number,
  fill = 1,
) {
  const k = Math.min((width * fill) / w.width, (height * fill) / w.height);
  return `<g transform="translate(${round(x + (width - w.width * k) / 2)} ${round(y + (height - w.height * k) / 2)}) scale(${+k.toFixed(5)})">${w.body}</g>`;
}

// Circuit Board: a round periwinkle board darkening to slate at its rim,
// covered in thin navy traces that run mostly up and down, jog at right
// angles and end in open rings. The board fades smoothly from pale in the
// middle, under the code, to slate at the rim. The code's dark modules are
// traces of the same kind, packed close; the finder and alignment patterns
// are solid. The board's traces stay off the code and its margin. The
// wordmark is in the middle in violet fading to blue with a soft glow, and
// text above and below is lettered in the same colors. With frame=off, the
// code and its text are alone on white.
const PCB = {
  // The board: periwinkle, darkening to slate at the rim
  middle: "#9aa0dc",
  field: "#8389cc",
  slate: "#666cb0",
  rim: "#4a5093",
  // The glow under the code and its margin
  glow: "#e3e6fc",
  edge: "#363c7c",
  copper: "#0b1462",
  ring: "#c7cbef",
  violet: "#6a35d6",
  sky: "#1f86d6",
};
export function circuitBoard(
  modules: BitMatrix,
  size: number,
  lines: Lines & { options?: Record<string, string> },
) {
  const board = lines.options?.frame !== "off";
  // The disc: the code's block and its rows of text, with room to spare,
  // inside a circle; the block on whole modules. Without the board, the
  // block and its text fill the image.
  const n = modules.size,
    q = n + 8,
    row = 4,
    above = lines.above ? row : 0,
    tall = q + above + (lines.below ? row : 0),
    radius = Math.hypot(q / 2 + 0.6, tall / 2 + 0.6) + 1.6,
    side = board ? Math.ceil(2 * radius) : tall,
    c = side / 2,
    k = fit("ideate-circuit-board", side, size),
    offset = Math.round((size - side * k) / 2),
    x = Math.floor(c - q / 2),
    top = Math.floor(c - tall / 2),
    y = top + above,
    l = { q, row, side, k, offset, x, y, gap: 0 },
    ox = x + 4,
    oy = y + 4,
    dark = darkAt(modules),
    joined = solidPattern(modules),
    word = wordmarkSvg("url(#qrnegie-pcb-word)"),
    spot = markSpot(modules, word.height / word.width, 0.36, 1, "the wordmark"),
    covered = inside(spot),
    on = (i: number, j: number) => dark(i, j) && !covered(i, j);
  // The code's dark modules, drawn as the board's traces are, only heavier:
  // a thin trace through each module's middle, where scanners sample.
  // Neighbors up and down always join; neighbors across join now and then,
  // as jogs, or when a module would otherwise stand alone. Where a trace
  // ends, an open ring sits toward the module's far edge, clear of its
  // middle.
  const across = (i: number, j: number) =>
    on(i, j) &&
    on(i + 1, j) &&
    !joined(i, j) &&
    !joined(i + 1, j) &&
    (unit(i, j, 66) < 0.3 ||
      !(on(i, j - 1) || on(i, j + 1)) ||
      !(on(i + 1, j - 1) || on(i + 1, j + 1)));
  let links = "",
    rings = "",
    squares = "";
  const ring = (cx: number, cy: number) =>
    `M${round(cx - 0.22)} ${round(cy)}a.22 .22 0 1 1 .44 0a.22 .22 0 1 1-.44 0z`;
  for (let j = 0; j < n; j++)
    for (let i = 0; i < n; i++) {
      if (!on(i, j)) continue;
      const X = ox + i,
        Y = oy + j;
      if (joined(i, j)) {
        squares += `M${X} ${Y}h1v1h-1z`;
        continue;
      }
      const up = on(i, j - 1) && !joined(i, j - 1),
        down = on(i, j + 1) && !joined(i, j + 1),
        left = across(i - 1, j),
        right = across(i, j);
      if (down) links += `M${X + 0.5} ${Y + 0.5}v1`;
      if (right) links += `M${X + 0.5} ${Y + 0.5}h1`;
      const count = +up + +down + +left + +right;
      if (count === 1) {
        // An end: the ring on the side away from the trace
        const [dx, dy] = up ? [0, 1] : down ? [0, -1] : left ? [1, 0] : [-1, 0];
        links += `M${X + 0.5} ${Y + 0.5}l${round(dx * 0.1)} ${round(dy * 0.1)}`;
        rings += ring(X + 0.5 + dx * 0.37, Y + 0.5 + dy * 0.37);
      } else if (count === 0) {
        // Alone: a trace up through the middle from a ring
        links += `M${X + 0.5} ${Y + 0.1}V${Y + 0.58}`;
        rings += ring(X + 0.5, Y + 0.8);
      }
    }
  // The board's thin traces: walks on a grid, mostly up or down with a jog
  // across now and then, inside the rim and clear of the code's block and
  // its text
  const g = 1.3,
    cells = Math.ceil(side / g),
    at = (a: number) => a * g + g / 2,
    open = (i: number, j: number) => {
      const px = at(i),
        py = at(j);
      if (!board || Math.hypot(px - c, py - c) > radius - 1.3) return false;
      return !(px > x - 0.8 && px < x + q + 0.8 && py > top - 0.8 && py < top + tall + 0.8);
    },
    taken = new Set<number>(),
    free = (i: number, j: number) =>
      i >= 0 && j >= 0 && i < cells && j < cells && open(i, j) && !taken.has(j * cells + i);
  let thin = "",
    holes = "";
  for (let j = 0; j < cells; j++)
    for (let i = 0; i < cells; i++) {
      if (!free(i, j) || unit(i, j, 61) > 0.6) continue;
      const path: [number, number][] = [[i, j]],
        dy = hash(i, j, 62) % 2 ? 1 : -1,
        length = 5 + (hash(i, j, 63) % 13);
      taken.add(j * cells + i);
      let [pi, pj] = [i, j],
        jogged = 0;
      while (path.length < length) {
        let next: [number, number] = [pi, pj + dy];
        if (jogged > 1 && unit(pi, pj, 64) < 0.3) {
          const side = hash(pi, pj, 65) % 2 ? 1 : -1;
          if (free(pi + side, pj)) {
            next = [pi + side, pj];
            jogged = -1;
          }
        }
        if (!free(...next)) break;
        [pi, pj] = next;
        taken.add(pj * cells + pi);
        path.push(next);
        jogged++;
      }
      if (path.length < 3) {
        for (const [a, b] of path) taken.delete(b * cells + a);
        continue;
      }
      thin += path.map(([a, b], m) => `${m ? "L" : "M"}${round(at(a))} ${round(at(b))}`).join("");
      for (const [a, b] of [path[0], path[path.length - 1]])
        holes += `M${round(at(a) - 0.22)} ${round(at(b))}a.22 .22 0 1 1 .44 0a.22 .22 0 1 1-.44 0z`;
    }
  // The wordmark's place
  const wx = ox + spot.x + spot.pad,
    wy = oy + spot.y + spot.pad,
    ww = spot.w - 2 * spot.pad,
    wh = spot.h - 2 * spot.pad;
  const text = labelText(lines, l, top);
  return `${svgOpen(size, "white")}<defs><radialGradient id="qrnegie-pcb-board" gradientUnits="userSpaceOnUse" cx="${c}" cy="${c}" r="${round(radius)}"><stop offset="0" stop-color="${PCB.glow}"/><stop offset=".3" stop-color="${PCB.glow}"/><stop offset=".55" stop-color="#cdd1f5"/><stop offset=".75" stop-color="#aeb3e6"/><stop offset=".88" stop-color="${PCB.middle}"/><stop offset=".95" stop-color="${PCB.field}"/><stop offset="1" stop-color="${PCB.slate}"/></radialGradient><radialGradient id="qrnegie-pcb-halo"><stop offset="0" stop-color="white" stop-opacity=".9"/><stop offset="1" stop-color="white" stop-opacity="0"/></radialGradient><linearGradient id="qrnegie-pcb-word" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="${word.width}" y2="0"><stop offset="0" stop-color="${PCB.violet}"/><stop offset="1" stop-color="${PCB.sky}"/></linearGradient><linearGradient id="qrnegie-pcb-text" gradientUnits="userSpaceOnUse" x1="${round(x + q / 4)}" y1="0" x2="${round(x + (3 * q) / 4)}" y2="0"><stop offset="0" stop-color="${PCB.violet}"/><stop offset="1" stop-color="${PCB.sky}"/></linearGradient></defs><g transform="translate(${offset} ${offset}) scale(${k})">${board ? `<circle cx="${c}" cy="${c}" r="${round(radius)}" fill="url(#qrnegie-pcb-board)" stroke="${PCB.edge}" stroke-width=".3"/>` : ""}<path d="${thin}" fill="none" stroke="${PCB.copper}" stroke-width=".14" stroke-linejoin="round"/><path d="${holes}" fill="url(#qrnegie-pcb-board)" stroke="${PCB.copper}" stroke-width=".1"/><path d="${links}" fill="none" stroke="${PCB.copper}" stroke-width=".14" stroke-linecap="square" stroke-linejoin="miter"/><path d="${rings}" fill="${board ? "url(#qrnegie-pcb-board)" : "white"}" stroke="${PCB.copper}" stroke-width=".1"/><path d="${squares}" fill="${PCB.copper}" shape-rendering="crispEdges"/><ellipse cx="${round(wx + ww / 2)}" cy="${round(wy + wh / 2)}" rx="${round(ww * 0.62)}" ry="${round(wh * 0.95)}" fill="url(#qrnegie-pcb-halo)"/>${placeWordmark(word, wx, wy, ww, wh)}${text ? `<mask id="qrnegie-pcb-label" maskUnits="userSpaceOnUse" x="0" y="0" width="${side}" height="${side}"><g fill="white">${text}</g></mask><rect width="${side}" height="${side}" fill="url(#qrnegie-pcb-text)" mask="url(#qrnegie-pcb-label)"/>` : ""}</g></svg>`;
}

// Breadboard: a white solderless breadboard with a power rail along its top
// and bottom, each a red line and a blue one around two rows of holes in
// groups of five. Holes sit on the corners of the code's modules, clear of
// the middles scanners sample. The code's dark modules are jumper wires:
// runs across first, then runs down among what's left, each in a dark
// insulation color with bare ends (all black with wires=black); a module
// alone is a black header pin.
// The finder and alignment patterns are solid black squares. An IDeATe chip
// sits in the middle. Text above and below is printed in gray.
const BOARD = "#f4f1e8",
  BOARD_EDGE = "#d9d3c3",
  // Holes only a little darker than the plastic: any darker and jsQR
  // loses some codes
  HOLE = "#e6e2d8",
  RAIL_RED = "#d2392f",
  RAIL_BLUE = "#2f5fb3",
  PRINT = "#6b675e",
  WIRES = ["#1b1b1b", "#b3261e", "#1f4fa8", "#1e7a3c", "#6a2c91", "#7a4a12"];
export function breadboard(
  modules: BitMatrix,
  size: number,
  lines: Lines & { options?: Record<string, string> },
) {
  const colors = lines.options?.wires === "black" ? WIRES.slice(0, 1) : WIRES;
  const border = 4,
    l = layout("ideate-breadboard", modules, size, lines, border),
    n = modules.size,
    side = l.side,
    ox = l.x + 4,
    oy = l.y + 4,
    dark = darkAt(modules),
    joined = solidPattern(modules),
    word = wordmarkSvg("#d8d8dc"),
    spot = markSpot(modules, 0.42, 0.36, 1, "the chip"),
    covered = inside(spot);
  // The holes: on the code's module corners, its margin included, and in the
  // rails
  let holes = "";
  const hole = (x: number, y: number) => `M${round(x - 0.1)} ${round(y - 0.1)}h.2v.2h-.2z`;
  for (let j = 1; j < l.q; j++)
    for (let i = 1; i < l.q; i++) {
      // None under the chip
      if ([0, 1].every((a) => [0, 1].every((b) => covered(i - 4 - a, j - 4 - b)))) continue;
      holes += hole(l.x + i, l.y + j);
    }
  // The rails' holes: larger and dark, as on a real board, since they're
  // outside the code's margin
  let rails = "",
    railHoles = "";
  for (const [y0, flip] of [
    [0.6, false],
    [side - 3.4, true],
  ] as const) {
    const [red, blue] = flip ? [y0 + 2.6, y0 + 0.2] : [y0 + 0.2, y0 + 2.6];
    rails += `<path d="M1.2 ${red}H${side - 1.2}" stroke="${RAIL_RED}" stroke-width=".12"/><path d="M1.2 ${blue}H${side - 1.2}" stroke="${RAIL_BLUE}" stroke-width=".12"/>`;
    for (let x = 2, i = 0; x < side - 1.5; x++, i++)
      if (i % 6 !== 5)
        for (const y of [y0 + 1, y0 + 1.8])
          railHoles += `M${round(x - 0.16)} ${round(y - 0.16)}h.32v.32h-.32z`;
  }
  // The wires
  const taken = new Set<number>(),
    free = (x: number, y: number) =>
      dark(x, y) && !joined(x, y) && !covered(x, y) && !taken.has(y * n + x);
  let wires = "",
    pins = "",
    squares = "";
  const wire = (x: number, y: number, length: number, across: boolean) => {
    const color = colors[hash(x, y, 51) % colors.length],
      place = across
        ? `translate(${ox + x} ${oy + y})`
        : `translate(${ox + x + 1} ${oy + y}) rotate(90)`;
    wires +=
      `<g transform="${place}">` +
      // Bare ends, bent down into the holes
      `<path d="M.02 .5h.14M${length - 0.16} .5h.14" stroke="#9ea3a8" stroke-width=".14"/>` +
      `<rect x=".12" y=".07" width="${round(length - 0.24)}" height=".86" rx=".24" fill="${color}"/>` +
      `<rect x=".3" y=".2" width="${round(length - 0.6)}" height=".1" rx=".05" fill="white" opacity=".28"/></g>`;
  };
  for (let y = 0; y < n; y++)
    for (let x = 0; x < n; x++) {
      if (!free(x, y)) continue;
      let length = 0;
      while (free(x + length, y)) length++;
      if (length < 2) continue;
      for (let i = 0; i < length; i++) taken.add(y * n + x + i);
      wire(x, y, length, true);
    }
  for (let x = 0; x < n; x++)
    for (let y = 0; y < n; y++) {
      if (!free(x, y)) continue;
      let length = 0;
      while (free(x, y + length)) length++;
      for (let i = 0; i < length; i++) taken.add((y + i) * n + x);
      if (length >= 2) wire(x, y, length, false);
      else
        pins += `<rect x="${ox + x + 0.08}" y="${oy + y + 0.08}" width=".84" height=".84" rx=".1" fill="#1b1b1b"/><path d="M${ox + x + 0.2} ${oy + y + 0.3}v-.1h.5" fill="none" stroke="#5a5a5e" stroke-width=".07"/>`;
    }
  for (let y = 0; y < n; y++)
    for (let x = 0; x < n; x++)
      if (joined(x, y) && dark(x, y)) squares += `M${ox + x} ${oy + y}h1v1h-1z`;
  // The chip: a black package with a notch at its left end, a row of legs
  // along its top and bottom, and the wordmark
  const cx = ox + spot.x + spot.pad,
    cy = oy + spot.y + spot.pad,
    cw = spot.w - 2 * spot.pad,
    ch = spot.h - 2 * spot.pad;
  let legs = "";
  for (let i = 0.5; i < cw; i++)
    legs += `M${round(cx + i - 0.17)} ${round(cy - 0.45)}h.34v${round(ch + 0.9)}h-.34z`;
  const chip =
    `<path d="${legs}" fill="#b9bcc0"/>` +
    `<rect x="${cx}" y="${cy}" width="${cw}" height="${ch}" rx=".14" fill="#1d1d20"/>` +
    `<path d="M${cx} ${round(cy + ch / 2 - 0.35)}a.35 .35 0 0 1 0 .7z" fill="#3a3a3f"/>` +
    `<circle cx="${round(cx + 0.45)}" cy="${round(cy + ch - 0.45)}" r=".13" fill="#3a3a3f"/>` +
    placeWordmark(word, cx + 0.5, cy, cw - 0.7, ch, 0.78);
  const text = labelText(lines, l, border);
  return `${svgOpen(size, "white")}<g transform="translate(${l.offset} ${l.offset}) scale(${l.k})"><rect x=".05" y=".05" width="${side - 0.1}" height="${side - 0.1}" rx=".6" fill="${BOARD}" stroke="${BOARD_EDGE}" stroke-width=".1"/>${rails}<path d="${railHoles}" fill="#57534b"/><path d="${holes}" fill="${HOLE}"/>${text ? `<g fill="${PRINT}">${text}</g>` : ""}<path d="${squares}" fill="#1b1b1b" shape-rendering="crispEdges"/>${wires}${pins}${chip}</g></svg>`;
}

// Laser Cut: a birch plywood panel with finger-joint edges, scorched where
// the laser cut it, lying on a laser cutter's open honeycomb bed. The code's dark
// modules are raster engraved: dark brown, with the laser's scan lines and a
// light scorch around them. The wordmark is engraved in the middle, and text
// above and below is engraved too.
const LASER = {
  cell: "#8a9096",
  ply: "#efd7a9",
  grain: "#e0c28c",
  char: "#5e3b1d",
  engrave: "#4a2b16",
  scan: "#6e4626",
  scorch: "#e3c391",
};
export function laserCut(modules: BitMatrix, size: number, lines: Lines) {
  const border = 4,
    l = layout("ideate-laser-cut", modules, size, lines, border),
    n = modules.size,
    side = l.side,
    ox = l.x + 4,
    oy = l.y + 4,
    dark = darkAt(modules),
    word = wordmarkSvg(LASER.engrave),
    spot = markSpot(modules, word.height / word.width, 0.34, 1, "the wordmark"),
    covered = inside(spot);
  // The panel's outline: finger joints along each edge, the corners in
  // and an odd number of fingers so every edge matches
  const c = side / 2,
    out = 0.9,
    deep = 1.8,
    span = side - 2 * deep,
    count = Math.max(3, Math.round(span / 2.6) | 1),
    finger = span / count;
  const edge: [number, number][] = [];
  for (let i = 0; i < count; i++) {
    const depth = i % 2 ? deep : out;
    edge.push([deep + i * finger, depth], [deep + (i + 1) * finger, depth]);
  }
  const turn = ([x, y]: [number, number]): [number, number] => [2 * c - y, x];
  let points: [number, number][] = [[deep, deep], ...edge],
    outline = "";
  for (let s = 0; s < 4; s++) {
    outline += points
      .map(([x, y], i) => `${i ? "L" : s ? "L" : "M"}${round(x)} ${round(y)}`)
      .join("");
    points = points.map(turn);
  }
  outline += "Z";
  // The honeycomb, only where the panel leaves it showing
  let cells = "";
  const r = 0.85,
    w = Math.sqrt(3) * r;
  for (let row = 0, y = 0; y < side + r; row++, y += 1.5 * r)
    for (let x = row % 2 ? w / 2 : 0; x < side + w; x += w) {
      if (x > deep + 1.5 && x < side - deep - 1.5 && y > deep + 1.5 && y < side - deep - 1.5)
        continue;
      cells += `M${round(x)} ${round(y - r)}l${round(w / 2)} ${round(r / 2)}v${round(r)}l${round(-w / 2)} ${round(r / 2)}l${round(-w / 2)} ${round(-r / 2)}v${round(-r)}z`;
    }
  // Grain: long, faint, gently bowed lines across the panel
  let grain = "";
  for (let y = 0.8; y < side; y += 0.7 + unit(0, Math.round(y * 10), 31) * 1.3) {
    const bow = (unit(1, Math.round(y * 10), 32) - 0.5) * 1.2;
    grain += `M0 ${round(y)}Q${round(c)} ${round(y + bow)} ${side} ${round(y)}`;
  }
  // The engraving: the dark modules as one shape, scan lines clipped to it
  let engraved = "";
  for (let y = 0; y < n; y++)
    for (let x = 0; x < n; x++)
      if (dark(x, y) && !covered(x, y)) engraved += `M${ox + x} ${oy + y}h1v1h-1z`;
  let scan = "";
  for (let y = oy + 0.1; y < oy + n; y += 0.2) scan += `M${ox} ${round(y)}h${n}`;
  const text = labelText(lines, l, border);
  return `${svgOpen(size, "white")}<defs><clipPath id="qrnegie-laser-panel"><path d="${outline}"/></clipPath><clipPath id="qrnegie-laser-bed"><rect width="${side}" height="${side}" rx=".4"/></clipPath><clipPath id="qrnegie-laser-engraved"><path d="${engraved}"/></clipPath></defs><g transform="translate(${l.offset} ${l.offset}) scale(${l.k})"><path d="${cells}" clip-path="url(#qrnegie-laser-bed)" fill="none" stroke="${LASER.cell}" stroke-width=".12"/><path transform="translate(.22 .32)" d="${outline}" fill="black" opacity=".25"/><path d="${outline}" fill="${LASER.ply}"/><path d="${grain}" clip-path="url(#qrnegie-laser-panel)" fill="none" stroke="${LASER.grain}" stroke-width=".3" opacity=".4"/><path d="${outline}" fill="none" stroke="${LASER.char}" stroke-width=".14" stroke-linejoin="round"/><path d="${engraved}" fill="none" stroke="${LASER.scorch}" stroke-width=".2" stroke-linejoin="round"/><path d="${engraved}" fill="${LASER.engrave}" shape-rendering="crispEdges"/><path d="${scan}" clip-path="url(#qrnegie-laser-engraved)" stroke="${LASER.scan}" stroke-width=".05" opacity=".7"/>${placeWordmark(word, ox + spot.x + spot.pad, oy + spot.y + spot.pad, spot.w - 2 * spot.pad, spot.h - 2 * spot.pad)}${text ? `<g fill="${LASER.engrave}">${text}</g>` : ""}</g></svg>`;
}

// Sewing Machine: the code satin-stitched on a piece of linen, seen from
// above and a little in front, as a sewing machine's needle plate is. The
// machine's gray arm runs across the top, and a presser foot sits on the
// linen's topstitched seam. The linen, pinked all around, lies on the steel needle
// plate, which is set into the machine's bed with beveled edges and shows
// seam guide lines, their widths and slotted screws on either side. The
// code's dark modules are satin-stitched in violet thread, each a block of
// its own with its stitches running up and down or across by turns, and the
// wordmark is embroidered in the middle. Text above and below is
// embroidered too. The code stays flat, square to the viewer, so it keeps
// its full size for scanners.
const SEW = {
  arm: ["#eceef0", "#d3d6da", "#aeb3b9"],
  bed: "#d9dcdf",
  front: "#a4a9af",
  plate: "#c5c9ce",
  bevelLight: "#eef0f2",
  bevelDark: "#8e949b",
  rim: "#80868d",
  engrave: "#7f858c",
  steel: "#bcc1c7",
  linen: "#efe7d6",
  weave: "#e5dcc8",
  thread: "#4a2d85",
  // Between strands of thread and along each block's edge, only a little
  // darker than the thread
  gap: "#2f1a5c",
};
// The wordmark's stitches and the linen between them, in its units (cap
// height 100)
const STITCH = 20,
  GAP = 7;
// How far the presser foot's toes reach from the image's top edge, in
// modules
const FOOT = 14;
export function sewingMachine(modules: BitMatrix, size: number, lines: Lines) {
  const n = modules.size,
    q = n + 8,
    row = 4,
    above = lines.above ? row : 0,
    below = lines.below ? row : 0,
    arm = 5,
    // The linen: room for the foot above the code's block, a module on
    // the other sides
    fy0 = arm + 0.4,
    // Room above the code's block for the foot; its toes rest in the
    // code's margin unless text is above
    footRoom = FOOT - arm - 0.4 - (lines.above ? -0.3 : 1.7),
    top = fy0 + footRoom,
    fy1 = top + above + q + below + 1,
    frontHeight = 1.2,
    side = Math.ceil(fy1 + 1.2 + frontHeight),
    k = fit("ideate-sewing-machine", side, size),
    offset = Math.round((size - side * k) / 2),
    x = Math.floor((side - q) / 2),
    y = Math.round(top + above),
    l = { q, row, side, k, offset, x, y, gap: 0 },
    ox = x + 4,
    oy = y + 4,
    fx0 = x - 1,
    fx1 = x + q + 1,
    c = x + q / 2,
    dark = darkAt(modules),
    word = wordmarkSvg(SEW.thread),
    spot = markSpot(modules, word.height / word.width, 0.34, 1, "the wordmark"),
    covered = inside(spot),
    tooth = 0.35;
  // The bed, the needle plate set into it with bevels, and the bed's front
  // edge
  const plateX = 0.9,
    plateY = arm - 0.6,
    plateW = side - 1.8,
    plateH = side - frontHeight - 0.5 - plateY,
    bed =
      `<rect x=".2" y=".2" width="${side - 0.4}" height="${side - 0.4}" rx="1" fill="${SEW.bed}"/>` +
      `<rect x=".2" y="${round(side - frontHeight - 0.2)}" width="${side - 0.4}" height="${frontHeight}" rx=".6" fill="${SEW.front}"/>` +
      `<rect x="${plateX}" y="${plateY}" width="${round(plateW)}" height="${round(plateH)}" rx=".3" fill="${SEW.plate}"/>` +
      `<path d="M${plateX} ${round(plateY + plateH)}V${plateY}H${round(plateX + plateW)}" fill="none" stroke="${SEW.bevelDark}" stroke-width=".16"/>` +
      `<path d="M${round(plateX + plateW)} ${plateY}V${round(plateY + plateH)}H${plateX}" fill="none" stroke="${SEW.bevelLight}" stroke-width=".16"/>`;
  // Guide lines on both sides of the linen, with their widths, and screws
  let guides = "",
    widths = "";
  ["1/2", "5/8", "3/4"].forEach((mark, i) => {
    for (const [at, dir] of [
      [fx0, -1],
      [fx1, 1],
    ]) {
      const gx = at + dir * (0.9 + i * 1.15);
      if (gx < plateX + 0.6 || gx > plateX + plateW - 0.6) continue;
      guides += `M${round(gx)} ${round(fy0 + 1.6)}V${round(fy1 - 3)}`;
      widths += lettering(mark, 0.5, gx, round(fy0 + 1.2));
    }
  });
  const screws = [
    [(plateX + fx0) / 2, fy1 - 1.4],
    [(fx1 + plateX + plateW) / 2, fy1 - 1.4],
  ]
    .map(
      ([sx, sy]) =>
        `<circle cx="${round(sx)}" cy="${round(sy)}" r=".55" fill="${SEW.steel}" stroke="${SEW.engrave}" stroke-width=".1"/><path d="M${round(sx - 0.4)} ${round(sy + 0.2)}l.8 -.4" stroke="${SEW.engrave}" stroke-width=".14"/>`,
    )
    .join("");
  // The linen, pinked all around
  const pinked = (x0: number, y0: number, x1: number, y1: number) => {
    const length = Math.hypot(x1 - x0, y1 - y0),
      count = Math.max(2, Math.round(length / (2 * tooth))),
      ux = (x1 - x0) / count,
      uy = (y1 - y0) / count,
      nx = uy / Math.hypot(ux, uy),
      ny = -ux / Math.hypot(ux, uy);
    let d = "";
    for (let i = 0; i < count; i++)
      d += `L${round(x0 + ux * (i + 0.5) + nx * tooth * 0.6)} ${round(y0 + uy * (i + 0.5) + ny * tooth * 0.6)}L${round(x0 + ux * (i + 1))} ${round(y0 + uy * (i + 1))}`;
    return d;
  };
  const linen =
    `M${fx0} ${fy0}` +
    pinked(fx0, fy0, fx1, fy0) +
    pinked(fx1, fy0, fx1, fy1) +
    pinked(fx1, fy1, fx0, fy1) +
    pinked(fx0, fy1, fx0, fy0) +
    "Z";
  // The weave: fine threads both ways, only a little darker than the linen
  let weave = "";
  for (let wx = fx0 + 0.12; wx < fx1; wx += 0.25) weave += `M${round(wx)} ${fy0}V${fy1}`;
  for (let wy = fy0 + 0.12; wy < fy1; wy += 0.25) weave += `M${fx0} ${round(wy)}H${fx1}`;
  // The arm, seen from above and in front: its light top face, a crease,
  // and its shaded front face
  const arm3d =
    `<path d="M.2 1.2Q.2 .2 1.2 .2H${side - 1.2}Q${side - 0.2} .2 ${side - 0.2} 1.2V2.2H.2Z" fill="${SEW.arm[0]}"/>` +
    `<path d="M.2 2.2H${side - 0.2}V${arm - 0.4}Q${side - 0.2} ${arm} ${side - 1} ${arm}H1Q.2 ${arm} .2 ${arm - 0.4}Z" fill="url(#qrnegie-sewing-arm)"/>` +
    `<path d="M.6 2.2H${side - 0.6}" stroke="white" stroke-width=".12" opacity=".8"/>` +
    `<path d="M1 ${arm + 0.12}H${side - 1}" stroke="black" stroke-width=".35" opacity=".12"/>`;
  // The presser foot, flat from above, in module units from the middle of
  // its heel: the sole, its two toes rounded at the front with the slot
  // between them running back to a T-shaped opening for the needle, and the
  // H-shaped mount where it snaps onto the machine. Its toes end `FOOT`
  // modules from the image's top edge, and a soft shadow falls to its right.
  const half = 3.6,
    tall = 10.5,
    // How much longer than the toes and opening need: the heel reaches up
    // over the machine's arm
    extra = tall - 8,
    gap = 1.08,
    toe = (half - gap) / 2,
    toeY = tall - toe,
    neck = 0.4,
    head = 1.5,
    headTop = 3.8 + extra,
    headBottom = 4.55 + extra,
    slotTop = 5.1 + extra,
    bar = 1.9,
    // The mount, below the arm's edge
    mountTop = round(1.3 + extra * 0.6),
    mountBottom = round(2.9 + extra * 0.8),
    mountMiddle = (mountTop + mountBottom) / 2,
    sole =
      `M${-half + 0.3} 0H${half - 0.3}Q${half} 0 ${half} .3V${toeY}A${toe} ${toe} 0 0 1 ${gap} ${toeY}` +
      `V${slotTop}H${neck}V${headBottom}H${head - 0.25}Q${head} ${headBottom} ${head} ${headBottom - 0.3}V${headTop + 0.3}Q${head} ${headTop} ${head - 0.3} ${headTop}` +
      `H${-head + 0.3}Q${-head} ${headTop} ${-head} ${headTop + 0.3}V${headBottom - 0.3}Q${-head} ${headBottom} ${-head + 0.25} ${headBottom}H${-neck}V${slotTop}` +
      `H${-gap}V${toeY}A${toe} ${toe} 0 0 1 ${-half} ${toeY}V.3Q${-half} 0 ${-half + 0.3} 0Z`,
    mount =
      [-bar, bar]
        .map(
          (x) =>
            `M${round(x - 0.28)} ${mountTop}A.28 .28 0 0 1 ${round(x + 0.28)} ${mountTop}V${mountBottom}A.28 .28 0 0 1 ${round(x - 0.28)} ${mountBottom}Z`,
        )
        .join("") +
      `M${-bar + 0.28} ${round(mountMiddle - 0.17)}H${bar - 0.28}V${round(mountMiddle + 0.17)}H${-bar + 0.28}Z`,
    foot =
      `<path transform="translate(.25 .25)" d="${sole}" fill="black" opacity=".15"/>` +
      `<path d="${sole}" fill="${SEW.steel}" stroke="${SEW.rim}" stroke-width=".18" stroke-linejoin="round"/>` +
      `<path d="M${-half + 0.4} .4H${half - 0.4}" stroke="white" stroke-width=".14" stroke-linecap="round" opacity=".8"/>` +
      `<path d="${mount}" fill="#d6dade" stroke="${SEW.rim}" stroke-width=".14" stroke-linejoin="round"/>`;
  // The satin stitching: each dark module a block of its own, its stitches
  // running up and down or across by turns, like a checkerboard
  let down = "",
    across = "";
  for (let j = 0; j < n; j++)
    for (let i = 0; i < n; i++)
      if (dark(i, j) && !covered(i, j)) {
        const square = `M${ox + i} ${oy + j}h1v1h-1z`;
        if ((i + j) % 2) across += square;
        else down += square;
      }
  // One block's stitches: dark lines between strands of thread, slanting a
  // little, and a darker edge. Close to the thread: jsQR misreads any
  // texture inside a dark module that differs from it by much.
  const strands = [0.08, 0.21, 0.34, 0.47, 0.6, 0.73],
    block = (turn: boolean) =>
      `<rect width="1" height="1" fill="${SEW.thread}"/><path d="${strands.map((u) => (turn ? `M0 ${u}L1 ${u + 0.14}` : `M${u} 0L${u + 0.14} 1`)).join("")}" stroke="${SEW.gap}" stroke-width=".045"/><rect x=".03" y=".03" width=".94" height=".94" fill="none" stroke="${SEW.gap}" stroke-width=".06"/>`;
  // The wordmark, stitched: each stroke in long stitches with linen between
  // them, big enough to read on a small image, and in each stitch satin
  // across the stroke (level across the A's legs), with a darker edge. It sits where the code's modules are cleared, so its
  // stitches can show more than the blocks' do.
  const letters = wordmark(),
    embroidered = {
      width: letters.width,
      height: letters.height,
      body:
        `<g mask="url(#qrnegie-sewing-stitches)"><path d="${letters.strokes}" fill="none" stroke="${SEW.gap}" stroke-width="${STROKE + 2}"/><path d="${letters.fills}" fill="${SEW.gap}" stroke="${SEW.gap}" stroke-width="2" stroke-linejoin="round"/>` +
        word.body +
        // Satin across each stroke: a dark line between stitches, as a dash
        // pattern so it turns with the stroke, and a sheen down the middle of
        // each stitch
        `<path d="${letters.strokes}" fill="none" stroke="${SEW.gap}" stroke-width="${STROKE}" stroke-dasharray="1.1 2.7"/>` +
        `<path d="${letters.strokes}" fill="none" stroke="#8a6cd0" stroke-width="${round(STROKE * 0.3)}" stroke-dasharray="2.1 1.7" stroke-dashoffset="-1.4" opacity=".55"/>` +
        `<rect width="${letters.width}" height="100" fill="url(#qrnegie-sewing-letters)" mask="url(#qrnegie-sewing-word)"/></g>`,
    };
  const text = labelText(lines, l, top);
  return `${svgOpen(size, "white")}<defs><linearGradient id="qrnegie-sewing-arm" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${SEW.arm[1]}"/><stop offset="1" stop-color="${SEW.arm[2]}"/></linearGradient><pattern id="qrnegie-sewing-down" patternUnits="userSpaceOnUse" x="${ox}" y="${oy}" width="1" height="1">${block(false)}</pattern><pattern id="qrnegie-sewing-across" patternUnits="userSpaceOnUse" x="${ox}" y="${oy}" width="1" height="1">${block(true)}</pattern><pattern id="qrnegie-sewing-letters" patternUnits="userSpaceOnUse" width="3.8" height="3.8"><path d="M0 .55H3.8" stroke="${SEW.gap}" stroke-width="1.1"/><path d="M0 2.45H3.8" stroke="#8a6cd0" stroke-width="1.2" opacity=".55"/></pattern><mask id="qrnegie-sewing-stitches" maskUnits="userSpaceOnUse" x="-10" y="-10" width="${letters.width + 20}" height="120"><rect x="-10" y="-10" width="${letters.width + 20}" height="120" fill="white"/><path d="${letters.strokes}${letters.middles}" fill="none" stroke="black" stroke-width="${STROKE + 8}" stroke-dasharray="${GAP} ${STITCH}" stroke-dashoffset="${GAP}"/></mask><mask id="qrnegie-sewing-word" maskUnits="userSpaceOnUse" x="-10" y="-10" width="${letters.width + 20}" height="120"><path d="${letters.fills}" fill="white"/></mask></defs><g transform="translate(${offset} ${offset}) scale(${k})">${bed}<path d="${guides}" stroke="${SEW.engrave}" stroke-width=".07"/><g fill="${SEW.engrave}">${widths}</g>${screws}<path transform="translate(.15 .22)" d="${linen}" fill="black" opacity=".16"/><path d="${linen}" fill="${SEW.linen}"/><path d="${weave}" stroke="${SEW.weave}" stroke-width=".06"/><rect x="${fx0 + 0.55}" y="${round(fy0 + 0.55)}" width="${round(fx1 - fx0 - 1.1)}" height="${round(fy1 - fy0 - 1.1)}" fill="none" stroke="${SEW.thread}" stroke-width=".09" stroke-dasharray=".45 .25"/><path d="${down}" fill="url(#qrnegie-sewing-down)" shape-rendering="crispEdges"/><path d="${across}" fill="url(#qrnegie-sewing-across)" shape-rendering="crispEdges"/>${arm3d}<g transform="translate(${round(c)} ${FOOT - tall})">${foot}</g>${placeWordmark(embroidered, ox + spot.x + spot.pad, oy + spot.y + spot.pad, spot.w - 2 * spot.pad, spot.h - 2 * spot.pad)}${text ? `<g fill="${SEW.thread}">${text}</g>` : ""}<rect x=".2" y=".2" width="${side - 0.4}" height="${side - 0.4}" rx="1" fill="none" stroke="${SEW.rim}" stroke-width=".4"/></g></svg>`;
}
