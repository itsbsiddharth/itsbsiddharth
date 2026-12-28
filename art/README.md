# A desk by the lake

The scene is 480 × 144 pixels. [draw.mjs](draw.mjs) draws it twice, once at sunrise and once at night. The monitor lettering is a tiny bitmap font. The chipmunk is a grid of characters, one per pixel, with a different letter for each fur color.

![Daylight](../assets/desk-day.svg)
![Night](../assets/desk-night.svg)

The ridgelines, trees and reflections use a seeded random number generator. Run the script again and the same lights come on in the same windows.

GitHub's styles hide one of the two banner links based on the suffix of its URL, `#gh-light-mode-only` or `#gh-dark-mode-only`. The movement comes from CSS inside the SVGs. With reduced motion enabled, the coffee steam, stars and chipmunk stay still.

## Draw it locally

From the repository root, run these commands with Node.js. Both scripts write directly to `assets/` and use only built-in modules.

```sh
node art/draw.mjs
node art/icons.mjs
```

To draw a new project icon, add a 14-column sprite to [icons.mjs](icons.mjs). Each letter maps to a color in the palette. A dot leaves the pixel transparent.
