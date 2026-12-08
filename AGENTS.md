# QRnegie: Notes for AI Agents

Read [CONTRIBUTING.md](CONTRIBUTING.md) and [DEVELOPMENT.md](DEVELOPMENT.md)
before changing anything. The rules agents most often break here:

- Pages use CMU's template and the Web Kilt, nothing else.
- Before writing markup, find the component: ask the Web Kilt MCP server
  (https://webkilt.andrew.cmu.edu/mcp) or browse the Components page
  (https://webkilt.andrew.cmu.edu/0/components.html).
- Use the template's classes first, then the Kilt's (cmu-). Never add a
  project-specific class or a stylesheet rule here. If the Kilt lacks
  something, say so and stop; it gets added to the Kilt.
- Never copy the template's CSS or values; pages load it from www.cmu.edu.
- Edit TypeScript in `src/`; `dist/` is generated and isn't committed.
- Style facts live in `src/style-info.ts`. Run `npm run docs` to regenerate
  the Builder's menu, the Styles gallery and the Reference table, and
  `npm run examples` after changing how a style looks. Never edit the
  generated sections by hand.
- Prefix each unlisted style's name with its collection's name and a hyphen
  (e.g., `scc-go-board`).
- Never say where an unlisted collection's artwork came from: not on the
  site, in code comments, docs or commit messages.
- User guidance goes in Styles, integration details in Reference, and
  sources and credits in About.
- After changing a page's title or description, run `npm run opengraph`.
- In the docs, say "QR code" on first mention in each section, then "code."
- Made-up people only (e.g., Andrew Carnegie, ac00).
- Follow the Web Kilt's [writing conventions](https://webkilt.andrew.cmu.edu/0/conventions.html).
- Versions use semantic versioning as plain numbers (e.g., `0.1.0`).
