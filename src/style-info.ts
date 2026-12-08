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
  "mosaic-dragon",
  "dragon",
  "terminal",
  "punch-card",
  "engineering-paper",
  "minefield",
  "scantron",
  "go-board",
  "carnival-tent",
  "sea-battle",
  "tic-tac-toe",
  "tartan-logo",
  "mosaic-tartan",
  "ideate-logo",
  "circuit-board",
  "breadboard",
  "laser-cut",
  "sewing-machine",
] as const;
export type QrStyle = (typeof STYLES)[number];
export const STYLE_NAMES: Record<QrStyle, string> = {
  plain: "Basic Black",
  "tartan-logo": "Basic Tartan",
  "mosaic-tartan": "Mosaic Tartan",
  scotty: "Basic Scotty",
  mosaic: "Mosaic Scotty",
  "kraus-campo": "Kraus Campo",
  wean: "Wean Hall",
  "binary-heart": "Binary Heart",
  "tilted-square": "Tilted Square",
  "block-monogram": "Block Monogram",
  icon: "Center Icon",
  "mosaic-dragon": "Mosaic Dragon",
  dragon: "Basic Dragon",
  terminal: "Terminal",
  "punch-card": "Punch Card",
  "engineering-paper": "Engineering Paper",
  minefield: "Minefield",
  scantron: "Scantron",
  "go-board": "Go Board",
  "carnival-tent": "Basic Carnival",
  "sea-battle": "Sea Battle",
  "tic-tac-toe": "Tic-Tac-Toe",
  "ideate-logo": "Basic IDeATe",
  "circuit-board": "Circuit Board",
  breadboard: "Breadboard",
  "laser-cut": "Laser Cut",
  "sewing-machine": "Sewing Machine",
};
export const MIN_MODULE: Record<QrStyle, number> = {
  plain: 3,
  "tartan-logo": 3,
  "mosaic-tartan": 6,
  scotty: 3,
  mosaic: 6,
  "kraus-campo": 6,
  wean: 5,
  "binary-heart": 6,
  "tilted-square": 3,
  "block-monogram": 3,
  icon: 3,
  "mosaic-dragon": 6,
  dragon: 3,
  terminal: 4,
  "punch-card": 3,
  "engineering-paper": 4,
  minefield: 5,
  scantron: 5,
  "go-board": 5,
  "carnival-tent": 3,
  "sea-battle": 5,
  "tic-tac-toe": 5,
  "ideate-logo": 3,
  "circuit-board": 5,
  breadboard: 5,
  "laser-cut": 5,
  "sewing-machine": 5,
};
// Shared by the renderer, Builder, reference pages and MCP guidance
export const ERROR_CORRECTION: Record<QrStyle, "M" | "H"> = {
  plain: "M",
  "tartan-logo": "H",
  "mosaic-tartan": "H",
  scotty: "H",
  mosaic: "H",
  "kraus-campo": "H",
  wean: "H",
  "binary-heart": "H",
  "tilted-square": "M",
  "block-monogram": "M",
  icon: "H",
  "mosaic-dragon": "H",
  dragon: "H",
  terminal: "M",
  "punch-card": "H",
  "engineering-paper": "H",
  minefield: "H",
  scantron: "H",
  "go-board": "H",
  "carnival-tent": "H",
  "sea-battle": "H",
  "tic-tac-toe": "H",
  "ideate-logo": "H",
  "circuit-board": "H",
  breadboard: "H",
  "laser-cut": "H",
  "sewing-machine": "H",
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
    styles: ["ideate-logo", "circuit-board", "breadboard", "laser-cut", "sewing-machine"],
  },
  merichar: {
    description:
      "Each design comes from whatever was on the desk that day. Any theme you find is a coincidence.",
    styles: ["engineering-paper", "minefield", "scantron"],
  },
  mjs: {
    description: "Each design comes from the School of Computer Science dragon or early computing.",
    styles: ["dragon", "mosaic-dragon", "terminal", "punch-card"],
  },
  scc: {
    description: "Each design comes from game night in the committee room.",
    styles: ["carnival-tent", "go-board", "sea-battle", "tic-tac-toe"],
  },
  thetartan: {
    description: "Designs using The Tartan newspaper's emblem.",
    styles: ["tartan-logo", "mosaic-tartan"],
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
  "circuit-board": [
    {
      name: "frame",
      label: "Frame",
      description:
        "Whether to draw the round board around the code: <code>on</code>, or <code>off</code> for the traces and wordmark alone on white.",
      default: "on",
      values: { on: "Show", off: "Hide" },
    },
  ],
  breadboard: [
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
  "tartan-logo": {
    description: "The Tartan newspaper's emblem in the center of a QR code made of black squares.",
    example: "https://thetartan.org/",
  },
  "mosaic-tartan": {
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
  "mosaic-dragon": {
    description:
      "The School of Computer Science dragon as a mosaic: red squares form the dragon, and a white center in a square carries the code's light dots.",
    example: "https://www.cs.cmu.edu/",
  },
  dragon: {
    description:
      "The School of Computer Science dragon inside a QR code made of black squares, with room for the artwork in the center.",
    example: "https://www.cs.cmu.edu/",
  },
  terminal: {
    description:
      "Check your baud rate, mind your escape sequences and leave the DIP switches alone. Text above and below prints as lines of output.",
    example: "https://www.cs.cmu.edu/~scsfacts/richards.html",
  },
  "punch-card": {
    description:
      "Eighty columns, one URL and a quiet disregard for Hollerith encoding. Do not fold, spindle or mutilate.",
    example: "https://www.cs.cmu.edu/~mjs/",
  },
  "engineering-paper": {
    description:
      "Cream engineering paper with squares colored in with a fat black marker, a stroke at a time, that happen to make a QR code.",
    example: "https://merichar.org/",
  },
  minefield: {
    description:
      "A tile board from the classic desktop game: the code's dark squares are mines on revealed tiles, with numbered tiles, a mine counter and the face button.",
    example: "https://merichar.org/",
  },
  scantron: {
    description:
      "A machine-scored quiz strip with green bracketed bubbles and timing marks down the edge: the code is made of answers, each dark square a bubble filled in.",
    example: "https://merichar.org/",
  },
  "go-board": {
    description:
      "A wooden game board with a line through every square: the code's dark squares are black stones on the crossings, with a few white stones among them.",
    example: "https://www.cmu.edu/",
  },
  "sea-battle": {
    description:
      "A naval guessing game's plotting grid, with numbers and letters along the edges: the code's dark squares are army-green warships, some sunk with black pegs in their holes, and black hit pegs, with a few miss rings.",
    example: "https://www.cmu.edu/",
  },
  "tic-tac-toe": {
    description:
      "A game played out on notebook paper, with the big # drawn in pencil: the code's dark squares are X's in marker, with a few red O's among them.",
    example: "https://www.cmu.edu/",
  },
  "ideate-logo": {
    description: "The IDeATe wordmark in the middle of a QR code made of black squares.",
    example: "https://ideate.cmu.edu/",
  },
  "circuit-board": {
    description: "A round circuit board, with the QR code drawn in navy traces ending in rings.",
    example: "https://ideate.cmu.edu/",
  },
  breadboard: {
    description: "A solderless breadboard, with the QR code laid out in jumper wires and pins.",
    example: "https://ideate.cmu.edu/",
  },
  "laser-cut": {
    description: "A finger-jointed plywood panel on a laser cutter, with the QR code engraved.",
    example: "https://ideate.cmu.edu/",
  },
  "sewing-machine": {
    description: "Linen on a sewing machine, with the QR code satin-stitched in violet thread.",
    example: "https://ideate.cmu.edu/",
  },
  "carnival-tent": {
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
