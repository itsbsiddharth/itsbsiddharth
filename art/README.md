# The train to Dhanbad

![The night train beneath a ringed planet](../assets/railway-orbit-night.svg)

I plotted my [Codeforces rating](https://codeforces.com/api/user.rating?handle=itsbsiddharth) after each contest and used the line as a mountain range. The train uncovers the graph on its first pass.

![My Codeforces history over the mountain range](../assets/railway-orbit-ratings.svg)

[railway.mjs](railway.mjs) contains 56 ratings, from rounds 916 through 1112. Every contest moves the line 20 units to the right. Gaining 100 points moves it 17.4 units up. A seeded random number generator roughens the slopes between the points and puts the trees back in the same places on every build.

The train moves 140 units per second. A clipping rectangle follows the back of the last carriage at exactly that speed. Everything inside the rectangle shows the plot. Once the carriage clears the bridge, the plot fades out.

![The sunrise version](../assets/railway-orbit-day.svg)

[orbit.mjs](orbit.mjs) draws the rings in two passes. The far half goes behind the planet and the near half crosses its face. GitHub chooses the color scheme using `#gh-light-mode-only` and `#gh-dark-mode-only` on the banner links.

## Seat 43

![The view from inside the train](../assets/window.svg)

I went to college in Dhanbad. The seat number comes from my [43rd rated contest](https://codeforces.com/contest/2158), the highest point on the graph.

[window.mjs](window.mjs) draws seven repeating strips of scenery. Each strip has a second copy just outside the window. By the time the first one slides out of sight, the second one is exactly where the first one started. The mountains take 136 seconds to cross the frame. The railing takes 2.55.

## Rebuild

Run this from the repository root with Node.js.

```sh
node art/railway.mjs
```

It writes four SVGs to `assets/` without fetching anything. All motion runs in CSS inside the images. With reduced motion turned on, the train stays on the bridge and the station sign stays in the window.
