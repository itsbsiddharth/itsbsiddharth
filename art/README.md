# The mountain railway

![A train crossing a viaduct at sunrise](../assets/railway-day.svg)

I used my [Codeforces ratings](https://codeforces.com/api/user.rating?handle=itsbsiddharth) as the outline of the mountains. Each contest moves the line 20 units to the right. A gain of 100 points moves it about 17 units up. The highest point is [Round 1067](https://codeforces.com/contest/2158).

![The same mountains with the 56 contest results plotted on top](../assets/railway-ratings.svg)

[railway.mjs](railway.mjs) saves the 56 ratings from rounds 916 through 1112 in contest order. It adds small variations between the points to draw the rock faces. The first few results are behind the trees on the left.

The trees, snow and village use a seeded random number generator. Rebuilding the banner puts every tree back in the same place.

![The night train passing a hillside village](../assets/railway-night.svg)

GitHub picks the image using `#gh-light-mode-only` and `#gh-dark-mode-only` on the links in the [profile README](../README.md). CSS inside each SVG moves the train and clouds. The night version adds a meteor. With reduced motion enabled the train stays on the bridge.

## Rebuild

Run this from the repository root with Node.js. It writes all three SVGs to `assets/` using only built-in modules. It doesn't fetch new ratings.

```sh
node art/railway.mjs
```
