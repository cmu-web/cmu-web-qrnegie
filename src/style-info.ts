export const STYLES = [
  "plain",
  "scotty",
  "mosaic",
  "kraus-campo",
  "wean",
  "binary-heart",
  "tilted-square",
  "block-monogram",
  "icon",
  "mjs-mosaic-dragon",
  "mjs-dragon",
  "mjs-terminal",
  "mjs-punch-card",
  "merichar-engineering-paper",
  "merichar-minefield",
  "merichar-scantron",
  "scc-go-board",
  "scc-carnival-tent",
  "scc-sea-battle",
  "scc-tic-tac-toe",
  "thetartan-logo",
  "thetartan-mosaic",
  "ideate-logo",
  "ideate-circuit-board",
  "ideate-breadboard",
  "ideate-laser-cut",
  "ideate-sewing-machine",
] as const;
export type QrStyle = (typeof STYLES)[number];
export const STYLE_NAMES: Record<QrStyle, string> = {
  plain: "Basic Black",
  "thetartan-logo": "Basic Tartan",
  "thetartan-mosaic": "Mosaic Tartan",
  scotty: "Basic Scotty",
  mosaic: "Mosaic Scotty",
  "kraus-campo": "Kraus Campo",
  wean: "Wean Hall",
  "binary-heart": "Binary Heart",
  "tilted-square": "Tilted Square",
  "block-monogram": "Block Monogram",
  icon: "Center Icon",
  "mjs-mosaic-dragon": "Mosaic Dragon",
  "mjs-dragon": "Basic Dragon",
  "mjs-terminal": "Terminal",
  "mjs-punch-card": "Punch Card",
  "merichar-engineering-paper": "Engineering Paper",
  "merichar-minefield": "Minefield",
  "merichar-scantron": "Scantron",
  "scc-go-board": "Go Board",
  "scc-carnival-tent": "Basic Carnival",
  "scc-sea-battle": "Sea Battle",
  "scc-tic-tac-toe": "Tic-Tac-Toe",
  "ideate-logo": "Basic IDeATe",
  "ideate-circuit-board": "Circuit Board",
  "ideate-breadboard": "Breadboard",
  "ideate-laser-cut": "Laser Cut",
  "ideate-sewing-machine": "Sewing Machine",
};
export const MIN_MODULE: Record<QrStyle, number> = {
  plain: 3,
  "thetartan-logo": 3,
  "thetartan-mosaic": 6,
  scotty: 3,
  mosaic: 6,
  "kraus-campo": 6,
  wean: 5,
  "binary-heart": 6,
  "tilted-square": 3,
  "block-monogram": 3,
  icon: 3,
  "mjs-mosaic-dragon": 6,
  "mjs-dragon": 3,
  "mjs-terminal": 4,
  "mjs-punch-card": 3,
  "merichar-engineering-paper": 4,
  "merichar-minefield": 5,
  "merichar-scantron": 5,
  "scc-go-board": 5,
  "scc-carnival-tent": 3,
  "scc-sea-battle": 5,
  "scc-tic-tac-toe": 5,
  "ideate-logo": 3,
  "ideate-circuit-board": 5,
  "ideate-breadboard": 5,
  "ideate-laser-cut": 5,
  "ideate-sewing-machine": 5,
};
// Shared by the renderer, Builder, reference pages and MCP guidance
export const ERROR_CORRECTION: Record<QrStyle, "M" | "H"> = {
  plain: "M",
  "thetartan-logo": "H",
  "thetartan-mosaic": "H",
  scotty: "H",
  mosaic: "H",
  "kraus-campo": "H",
  wean: "H",
  "binary-heart": "H",
  "tilted-square": "M",
  "block-monogram": "M",
  icon: "H",
  "mjs-mosaic-dragon": "H",
  "mjs-dragon": "H",
  "mjs-terminal": "M",
  "mjs-punch-card": "H",
  "merichar-engineering-paper": "H",
  "merichar-minefield": "H",
  "merichar-scantron": "H",
  "scc-go-board": "H",
  "scc-carnival-tent": "H",
  "scc-sea-battle": "H",
  "scc-tic-tac-toe": "H",
  "ideate-logo": "H",
  "ideate-circuit-board": "H",
  "ideate-breadboard": "H",
  "ideate-laser-cut": "H",
  "ideate-sewing-machine": "H",
};
// The listed styles, by group, in the Builder, Styles and Reference. Styles in
// a collection aren't listed here.
export const STYLE_GROUPS: Record<string, readonly QrStyle[]> = {
  "Scotty Portraits": ["scotty", "mosaic"],
  "Campus Landmarks": ["kraus-campo", "wean"],
  "Carnegie Mellon Marks": ["binary-heart", "block-monogram", "tilted-square"],
  "Simple and Classic": ["plain", "icon"],
};
// Unlisted collections: styles made for one group. They work in image URLs
// and generate_qr for anyone who knows the name, but the Builder, Styles and
// Reference show them only in a browser that opened a page with
// ?collection=<key>. Not a secret: the names are in this public repository.
// A collection has no display name, only its key, which the pages show.
// To add a style to a collection, add it to STYLES and to the collection's
// styles; npm run docs does the rest.
// Each collection: a line under its name saying what the designs share, and
// its styles
export const COLLECTIONS: Record<string, { description: string; styles: readonly QrStyle[] }> = {
  ideate: {
    description: "Each design comes from IDeATe's labs and shops, with the IDeATe wordmark.",
    styles: [
      "ideate-logo",
      "ideate-circuit-board",
      "ideate-breadboard",
      "ideate-laser-cut",
      "ideate-sewing-machine",
    ],
  },
  merichar: {
    description:
      "Each design comes from whatever was on the desk that day. Any theme you find is a coincidence.",
    styles: ["merichar-engineering-paper", "merichar-minefield", "merichar-scantron"],
  },
  mjs: {
    description: "Each design comes from the School of Computer Science dragon or early computing.",
    styles: ["mjs-dragon", "mjs-mosaic-dragon", "mjs-terminal", "mjs-punch-card"],
  },
  scc: {
    description: "Each design comes from game night in the committee room.",
    styles: ["scc-carnival-tent", "scc-go-board", "scc-sea-battle", "scc-tic-tac-toe"],
  },
  thetartan: {
    description: "Designs using The Tartan newspaper's emblem.",
    styles: ["thetartan-logo", "thetartan-mosaic"],
  },
};
// The styles listed for everyone, in STYLES order
export const LISTED_STYLES = STYLES.filter(
  (style) => !Object.values(COLLECTIONS).some((c) => c.styles.includes(style)),
);
// Options a style takes besides text, style, width, above and below: each a
// parameter in image URLs and generate_qr that only its style reads. Another
// style ignores it. With values, it takes one of them (each value's Builder
// label beside it); without, the style checks it. The description is the
// Reference's, in HTML. The Builder, Styles and Reference show a style's
// options with the style, so an unlisted style's stay as unlisted as it is.
export interface StyleOption {
  name: string;
  label: string;
  description: string;
  default: string;
  values?: Record<string, string>;
}
export const STYLE_OPTIONS: Partial<Record<QrStyle, readonly StyleOption[]>> = {
  icon: [
    {
      name: "icon",
      label: "Icon",
      description:
        'A <a class="external" href="https://icons.getbootstrap.com/">Bootstrap Icons</a> name, like <code>wifi</code> or <code>calendar-event</code>. <a href="icons.json"><code>/icons.json</code></a> lists the available names. The Builder picks an icon for the content type unless you choose one.',
      default: "link-45deg",
    },
  ],
  "ideate-circuit-board": [
    {
      name: "frame",
      label: "Frame",
      description:
        "Whether to draw the round board around the code: <code>on</code>, or <code>off</code> for the traces and wordmark alone on white.",
      default: "on",
      values: { on: "Show", off: "Hide" },
    },
  ],
  "ideate-breadboard": [
    {
      name: "wires",
      label: "Wires",
      description:
        "The jumper wires' colors: <code>color</code> for red, blue, green, purple, brown and black, or <code>black</code> for black only.",
      default: "color",
      values: { color: "Colorful", black: "Black" },
    },
  ],
};
// Every option's name, for the image URL's parameter check
export const OPTION_NAMES = [
  ...new Set(Object.values(STYLE_OPTIONS).flatMap((options) => options.map(({ name }) => name))),
];
export const STYLE_DETAILS: Record<QrStyle, { description: string; example: string }> = {
  "thetartan-logo": {
    description: "The Tartan newspaper's emblem in the center of a QR code made of black squares.",
    example: "https://thetartan.org/",
  },
  "thetartan-mosaic": {
    description:
      "The Tartan newspaper's emblem formed from black squares, with white centers carrying the QR code's light dots. Use a larger image to keep the emblem clear.",
    example: "https://thetartan.org/",
  },
  mosaic: {
    description:
      "Scotty and his red scarf formed from the QR code's dots. Use a larger image to keep the portrait clear.",
    example: "https://www.cmu.edu/",
  },
  scotty: {
    description:
      "A Scotty portrait inside a QR code made of black squares, with room for the artwork in the center.",
    example: "https://www.cmu.edu/",
  },
  "kraus-campo": {
    description:
      "Numbered tiles inspired by the campus garden, with optional text incorporated into the orange frame.",
    example: "https://www.cmu.edu/public-art",
  },
  wean: {
    description:
      "Wean Hall's brutalist facade, turtle-head entrance and its former orange sculpture.",
    example: "Our Turtle Eating a Cheeto",
  },
  "binary-heart": {
    description:
      "Ones and zeros surrounding the red CMU heart. A detailed design for larger exports.",
    example: "https://www.cmu.edu/leadership/senior-admin/casalegno-bio",
  },
  "block-monogram": {
    description: "The historic Carnegie-Mellon block monogram, with the QR code replacing the M.",
    example: "https://www.cmu.edu/",
  },
  "tilted-square": {
    description:
      "A QR code turned inside a red square outline, echoing the university's tilted-square mark.",
    example: "https://www.cmu.edu/",
  },
  plain: {
    description: "Black squares on white, without added artwork. Good for small spaces.",
    example: "https://www.cmu.edu/",
  },
  "mjs-mosaic-dragon": {
    description:
      "The School of Computer Science dragon as a mosaic: red squares form the dragon, and a white center in a square carries the code's light dots.",
    example: "https://www.cs.cmu.edu/",
  },
  "mjs-dragon": {
    description:
      "The School of Computer Science dragon inside a QR code made of black squares, with room for the artwork in the center.",
    example: "https://www.cs.cmu.edu/",
  },
  "mjs-terminal": {
    description:
      "Check your baud rate, mind your escape sequences and leave the DIP switches alone. Text above and below prints as lines of output.",
    example: "https://www.cs.cmu.edu/~scsfacts/richards.html",
  },
  "mjs-punch-card": {
    description:
      "Eighty columns, one URL and a quiet disregard for Hollerith encoding. Do not fold, spindle or mutilate.",
    example: "https://www.cs.cmu.edu/~mjs/",
  },
  "merichar-engineering-paper": {
    description:
      "Cream engineering paper with squares colored in with a fat black marker, a stroke at a time, that happen to make a QR code.",
    example: "https://merichar.org/",
  },
  "merichar-minefield": {
    description:
      "A tile board from the classic desktop game: the code's dark squares are mines on revealed tiles, with numbered tiles, a mine counter and the face button.",
    example: "https://merichar.org/",
  },
  "merichar-scantron": {
    description:
      "A machine-scored quiz strip with green bracketed bubbles and timing marks down the edge: the code is made of answers, each dark square a bubble filled in.",
    example: "https://merichar.org/",
  },
  "scc-go-board": {
    description:
      "A wooden game board with a line through every square: the code's dark squares are black stones on the crossings, with a few white stones among them.",
    example: "https://www.cmu.edu/",
  },
  "scc-sea-battle": {
    description:
      "A naval guessing game's plotting grid, with numbers and letters along the edges: the code's dark squares are army-green warships, some sunk with black pegs in their holes, and black hit pegs, with a few miss rings.",
    example: "https://www.cmu.edu/",
  },
  "scc-tic-tac-toe": {
    description:
      "A game played out on notebook paper, with the big # drawn in pencil: the code's dark squares are X's in marker, with a few red O's among them.",
    example: "https://www.cmu.edu/",
  },
  "ideate-logo": {
    description: "The IDeATe wordmark in the middle of a QR code made of black squares.",
    example: "https://ideate.cmu.edu/",
  },
  "ideate-circuit-board": {
    description: "A round circuit board, with the QR code drawn in navy traces ending in rings.",
    example: "https://ideate.cmu.edu/",
  },
  "ideate-breadboard": {
    description: "A solderless breadboard, with the QR code laid out in jumper wires and pins.",
    example: "https://ideate.cmu.edu/",
  },
  "ideate-laser-cut": {
    description: "A finger-jointed plywood panel on a laser cutter, with the QR code engraved.",
    example: "https://ideate.cmu.edu/",
  },
  "ideate-sewing-machine": {
    description: "Linen on a sewing machine, with the QR code satin-stitched in violet thread.",
    example: "https://ideate.cmu.edu/",
  },
  "scc-carnival-tent": {
    description:
      "The Spring Carnival tent in red, in the middle of a QR code made of black squares.",
    example: "https://www.cmu.edu/",
  },
  icon: {
    description:
      "A black QR code with a red center icon. Choose an icon in the Builder to match the content.",
    example: "https://www.cmu.edu/",
  },
};
