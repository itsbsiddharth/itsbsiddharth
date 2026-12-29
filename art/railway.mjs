import { writeFileSync } from 'node:fs'

// Codeforces user.rating, from round 916 through round 1112, in contest order.
const ratings = [
  367, 595, 902, 947, 999, 966, 913, 963, 960, 949, 915, 911, 950, 931, 1001, 1010, 985, 943, 884,
  931, 1029, 1136, 1066, 1007, 1054, 1046, 1022, 994, 1019, 1044, 1074, 1140, 1161, 1153, 1173,
  1222, 1178, 1254, 1224, 1301, 1451, 1587, 1642, 1579, 1540, 1486, 1535, 1561, 1469, 1449, 1427,
  1622, 1488, 1457, 1448, 1404,
]
const { round } = Math
const ridge = ratings.map((r, i) => [50 + i * 20, round(48 + (1642 - r) * 0.174)])
const repeat = (n, draw) => Array.from({ length: n }, (_, i) => draw(i)).join('')
const path = (d, fill, extra = '') => `<path fill="${fill}" d="${d}"${extra}/>`
const rect = (x, y, w, h, c, r = 0) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}"/>`
const dot = (x, y, r, c) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`
const group = (body, extra) => `<g ${extra}>${body}</g>`
const use = (id, x, y, s = 1) =>
  `<use xlink:href="#${id}" transform="translate(${x} ${y}) scale(${s})"/>`
const line = (d, color, w = 1) => path(d, 'none', ` stroke="${color}" stroke-width="${w}"`)
const gradient = (id, ...colors) =>
  `<linearGradient id="${id}" x2="0" y2="1">` +
  colors.map((c, i) => `<stop offset="${i / (colors.length - 1)}" stop-color="${c}"/>`).join('') +
  '</linearGradient>'

const motion = `<style>
@media (prefers-reduced-motion: no-preference) {
  .train {animation: cross 22s linear -10s infinite}
  .wisps {animation: drift 48s ease-in-out infinite alternate}
  .stars {animation: shimmer 4s ease-in-out infinite alternate}
  .meteor {animation: fall 19s linear -2s infinite}
  .trace {animation: trace 12s ease-in-out infinite}
}
@keyframes cross {from {transform:translate(-540px,205px)} to {transform:translate(1220px,205px)}}
@keyframes drift {to {transform:translateX(55px)}}
@keyframes shimmer {to {opacity:.3}}
@keyframes fall {
  0%, 23%, 29%, 100% {opacity:0}
  23% {transform:translate(0,0)}
  25% {opacity:1}
  29% {transform:translate(-195px,77px)}
}
@keyframes trace {
  0% {stroke-dashoffset:1}
  26%,90% {stroke-dashoffset:0;opacity:1}
  100% {stroke-dashoffset:0;opacity:0}
}
</style>`

function render(night, chart = false) {
  let seed = 2158
  const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647
  const int = (n) => Math.floor(rand() * n)
  const ink = (day, dark) => (night ? dark : day)
  const near = ink('#102f38', '#081629')
  const pine = ink('#0a252b', '#050f20')
  const rock = ink('#507d85', '#32507a')
  const snow = ink('#fff8df', '#c3e6f8')
  const light = ink('#ffa84a', '#ffcb74')
  const paper = ink('#fff4cf', '#c4e6fa')
  const out = []
  const add = (s) => out.push(s)
  add(`<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="1200" height="338" viewBox="0 0 1200 338">
<title>${chart ? 'Codeforces rating by contest' : 'The mountain railway at ' + (night ? 'night' : 'sunrise')}</title>
<desc>A train crosses a valley beneath a ridgeline drawn from 56 Codeforces contests. The highest point is 1642 in round 1067.</desc>`)
  add(motion)
  add('<defs>')
  add(
    night
      ? gradient('sky', '#081537', '#224479', '#976a91', '#ffac86', '#ffd79d')
      : gradient('sky', '#95ced4', '#f8e1b6', '#ffe7b6', '#ffaf7e', '#ffe7b4'),
  )
  add(gradient('stone', rock, ink('#8ba5a0', '#525782'), ink('#ffe6bf', '#db8e8b')))
  add(
    gradient(
      'haze',
      ink('#438089', '#283c65'),
      ink('#9ebcb0', '#846687'),
      ink('#ffe9be', '#e19384'),
    ),
  )
  add(gradient('river', ink('#fbe5af', '#f6a086'), ink('#6aa5a1', '#3b5379')))
  add(
    '<linearGradient id="headlight"><stop stop-color="#ffda95" stop-opacity=".45"/><stop offset="1" stop-color="#ffeab8" stop-opacity="0"/></linearGradient>',
  )
  add(
    `<radialGradient id="halo"><stop stop-color="${paper}" stop-opacity=".55"/><stop offset="1" stop-color="${paper}" stop-opacity="0"/></radialGradient>`,
  )
  add(
    `<filter id="paper"><feTurbulence type="fractalNoise" baseFrequency=".61" numOctaves="3" stitchTiles="stitch"/><feColorMatrix type="saturate" values="0"/></filter>`,
  )
  // A few tree silhouettes are reused at different scales and depths.
  for (let i = 0; i < 4; i++) {
    let d = 'M-1 0L0 -100L1 0'
    for (let j = 0; j < 22; j++) {
      const y = -99 + 4 * j,
        w = round(2 + j * 0.65 + rand() * 3)
      for (const side of [-1, 1]) {
        const x = side * (w - int(4))
        d += `M0 ${y}l${x} ${int(4) + 7}l${-round(x * 0.36)} -1l${side * 3} 3L0 ${y + 6}Z`
      }
    }
    add(`<path id="fir${i}" d="${d}"/>`)
  }
  add('</defs>')
  add(rect(0, 0, 1200, 338, 'url(#sky)'))
  const sun = night ? 80 : 108
  add(dot(342, sun, 138, 'url(#halo)'))
  add(dot(342, sun, night ? 37 : 52, ink('#ff6c3f', '#fff6d7')))
  if (night) {
    add(
      group(
        repeat(145, () => dot(int(1200), int(120), [0.5, 0.7, 1][int(3)], '#ebfaff')),
        'opacity=".75"',
      ),
    )
    add(
      group(
        repeat(13, () => path(`M${int(1200)} ${int(104)}l1 4 4 1-4 1-1 4-1-4-4-1 4-1z`, '#fffade')),
        'class="stars"',
      ),
    )
    add(
      group(
        path('M654 60l114 -45 -110 46z', '#fefacf') + dot(654, 60, 2, 'white'),
        'class="meteor" opacity="0"',
      ),
    )
  }
  function cloud(x, y, w, h) {
    const d =
      'M0 0Q40 -2 51 -4T84 -6Q112 -17 130 -12Q146 -13 160 -8Q166 -9 180 -6L250 -4L164 -2L202 0Z'
    return `<path transform="translate(${x} ${y}) scale(${w / 250} ${h / 14})" d="${d}"/>`
  }
  add(
    group(
      cloud(-80, 55, 335, 11) +
        cloud(107, 116, 292, 6) +
        cloud(330, 138, 226, 5) +
        cloud(465, 76, 298, 7) +
        cloud(540, 81, 146, 2) +
        cloud(1004, 41, 306, 10) +
        cloud(26, 61, 100, 2),
      `class="wisps" fill="${ink('#fff9e3', '#f3a7a0')}" opacity="${night ? 0.32 : 0.85}"`,
    ),
  )
  // Small deviations between contest samples give the slopes a broken edge.
  function rough(a, b, amount) {
    const [x, y] = a,
      [u, v] = b
    const n = Math.ceil(Math.hypot(x - u, y - v) / 4)
    return repeat(n, (i) => {
      const t = (i + 1) / n
      const noise = () => (t === 1 ? 0 : (rand() - 0.5) * amount)
      return 'L' + round(x + (u - x) * t + noise()) + ' ' + round(y + (v - y) * t + noise())
    })
  }
  const outline = (points, jitter) =>
    'M' +
    points[0] +
    points
      .slice(1)
      .map((p, i) => rough(points[i], p, jitter))
      .join('')
  const hills = (points, c, jitter = 6) =>
    path(outline(points, jitter) + 'V470H' + points[0][0] + 'Z', c)
  add(
    hills(
      [
        [-10, 86],
        [45, 84],
        [146, 130],
        [181, 112],
        [249, 157],
        [285, 144],
        [373, 178],
        [459, 119],
        [482, 125],
        [535, 97],
        [578, 134],
        [664, 106],
        [808, 175],
        [1210, 112],
      ],
      ink('#dbad89', '#986789'),
    ),
  )
  const skyline = [[-10, 270], ...ridge, [1210, 130]]
  const crest = outline(skyline, 4)
  add(`<clipPath id="alps"><path d="${crest}V302H-10Z"/></clipPath>`)
  add('<g clip-path="url(#alps)">')
  add(rect(0, 43, 1200, 212, 'url(#stone)'))
  // Sunlit west faces. Each path starts at a local maximum.
  for (let i = 1; i < ridge.length - 1; i++) {
    const [x, y] = ridge[i]
    if (ridge[i - 1][1] < y || ridge[i + 1][1] < y) continue
    const size = Math.min(210 - y, 20 + 2 * (ridge[i - 1][1] - y) + rand() * 47)
    const foot = [x - size * 1.65, y + size]
    const spine = [x - size * 0.27, y + size * 0.46]
    const tip = [x, y - 2]
    const shade = ink('#ffdbab', '#8fb2ce')
    add(
      path(
        outline([tip, [x - size, y + size * 0.3], foot, [x - 20, y + size * 0.53], spine, tip], 8),
        shade,
        ' opacity=".66"',
      ),
    )
    if (y < 121) {
      const edge = [x - size * 0.42, y + size * 0.42]
      add(
        path(
          outline(
            [
              tip,
              [x - size, y + size * 0.43],
              edge,
              [x - size * 0.75, y + size * 0.62],
              [x - size * 0.16, y + size * 0.31],
              [x - size * 0.23, y + size * 0.45],
              [x - 4, y + size * 0.18],
              tip,
            ],
            6,
          ),
          snow,
        ),
      )
      add(
        path(
          outline(
            [
              tip,
              [x + size * 0.61, y + size * 0.36],
              [x + size * 0.27, y + size * 0.21],
              [x + size * 0.45, y + size * 0.53],
              [x + 5, y + size * 0.16],
              tip,
            ],
            6,
          ),
          ink('#bdd0c7', '#6391b5'),
        ),
      )
    }
    for (let j = 0; j < 10; j++) {
      const k = rand() * size
      const start = [x - k * 0.85, y + k * 0.7]
      add(
        path(
          outline(
            [start, [start[0] - int(34), start[1] + int(42)], [start[0] + int(7), start[1] + 3]],
            4,
          ),
          j % 2 ? rock : snow,
          ' opacity=".32"',
        ),
      )
    }
  }
  add('</g>')
  add(
    hills(
      [
        [-5, 78],
        [110, 126],
        [190, 165],
        [322, 205],
        [480, 217],
        [523, 187],
        [580, 168],
        [648, 189],
        [827, 136],
        [855, 147],
        [968, 113],
        [1049, 143],
        [1210, 94],
      ],
      'url(#haze)',
    ),
  )
  add(
    group(
      cloud(320, 198, 347, 6) +
        cloud(597, 178, 322, 8) +
        cloud(46, 164, 283, 6) +
        cloud(885, 141, 267, 4),
      `fill="${paper}" opacity=".43"`,
    ),
  )
  // Two wooded headlands frame the river.
  function forest(points, c, height, step) {
    add(hills(points, c, 4))
    let d = ''
    for (let i = 1; i < points.length; i++) {
      const [x, y] = points[i - 1],
        [u, v] = points[i]
      for (let j = x; j < u; j += step) {
        const base = round(y + ((j - x) * (v - y)) / (u - x)) + 4
        d += use('fir' + int(4), j, base, (((0.24 + rand() * 0.8) * height) / 100).toFixed(2))
      }
    }
    add(group(d, `fill="${c}"`))
  }
  forest(
    [
      [-10, 108],
      [87, 161],
      [155, 164],
      [232, 201],
      [301, 213],
      [461, 271],
      [656, 268],
      [790, 213],
      [963, 164],
      [1032, 177],
      [1210, 126],
    ],
    ink('#347079', '#253758'),
    20,
    4,
  )
  function village(x, y) {
    for (let i = 0; i < 34; i++) {
      const left = x + int(195),
        top = round(y - (left - x) * 0.27 + int(14))
      const w = 6 + int(14)
      add(rect(left, top, w, 9, ink('#f7dba9', '#2a2b4b')))
      add(path(`M${left - 2} ${top}l4 -5h${w - 4}l4 5z`, ink('#924d3e', '#171d35')))
      add(rect(left + 2, top + 2, 2, 3, ink(near, light)))
      if (w > 10) add(rect(left + 8, top + 2, 3, 3, ink(near, light)))
    }
  }
  village(844, 213)
  forest(
    [
      [-10, 144],
      [108, 178],
      [182, 216],
      [307, 259],
      [415, 288],
      [656, 295],
      [792, 262],
      [830, 265],
      [992, 223],
      [1210, 170],
    ],
    ink('#24525a', '#152740'),
    27,
    5,
  )
  forest(
    [
      [830, 229],
      [886, 219],
      [924, 205],
      [1008, 190],
      [1210, 165],
    ],
    ink('#24525a', '#152740'),
    14,
    5,
  )
  add(
    path(
      'M278 345Q421 307 564 302T687 287Q571 285 483 279Q686 275 734 289T619 308Q540 320 915 345Z',
      'url(#river)',
    ),
  )
  add(
    group(
      repeat(34, (i) =>
        rect(
          (i < 22 ? 467 : 590) + int(122),
          i < 22 ? 315 + int(24) : 286 + int(8),
          3 + int(34),
          1,
          paper,
        ),
      ),
      'opacity=".45"',
    ),
  )
  // The bridge is one continuous deck. Negative space between piers shows the water.
  const arch = 'M-1 0H111V105H101L98 67C98 0 12 0 12 67L9 105H-1Z'
  add(
    repeat(9, (i) =>
      group(
        path(arch, near) +
          path('M12 84V67C12 5 95 0 98 67C89 12 18 17 18 69V96Z', ink('#bd7451', '#513754')) +
          rect(0, 10, 110, 3, ink('#476062', '#252839')) +
          rect(97, 84, 24, 5, pine),
        `transform="translate(${105 + 110 * i} 241)"`,
      ),
    ),
  )
  add(rect(0, 240, 1200, 5, pine))
  add(rect(0, 239, 1200, 1, light))
  add(train(night, chart))
  forest(
    [
      [-10, 188],
      [80, 197],
      [121, 209],
      [161, 246],
      [247, 290],
      [346, 340],
      [486, 410],
      [690, 410],
      [958, 298],
      [1060, 221],
      [1210, 162],
    ],
    near,
    48,
    7,
  )
  forest(
    [
      [-10, 212],
      [112, 263],
      [163, 296],
      [260, 348],
      [389, 460],
      [815, 460],
      [942, 355],
      [1080, 272],
      [1210, 211],
    ],
    pine,
    94,
    10,
  )
  add(
    group(
      use('fir0', 27, 236, 1.98) +
        use('fir2', 83, 253, 1.36) +
        use('fir1', 1170, 253, 1.72) +
        use('fir3', 1110, 288, 1.3),
      `fill="${pine}"`,
    ),
  )
  // The grain stays still as the train moves.
  add(
    '<rect width="100%" height="100%" filter="url(#paper)" opacity=".13" style="mix-blend-mode:soft-light"/>',
  )
  if (chart) add(plot())
  add('</svg>')
  return out.join('\n') + '\n'
}

function train(night, chart) {
  const dark = '#101e30',
    red = night ? '#df412f' : '#ed4025',
    cream = night ? '#ffd08c' : '#fff2cb'
  const glass = night ? '#ffda83' : '#253843'
  const car =
    rect(0, 4, 112, 28, dark, 3) +
    rect(0, 1, 110, 27, red, 3) +
    rect(2, 0, 106, 3, '#7c4650', 1) +
    rect(0, 6, 110, 12, cream) +
    rect(0, 23, 110, 2, cream) +
    repeat(
      8,
      (i) =>
        rect(11 + 11 * i, 7, 9, 10, dark, 1) +
        rect(12 + 11 * i, 8, 7, 8, glass, 1) +
        rect(12 + 11 * i, 8, 7, 1, i % 3 ? '#ffd078' : '#fda451'),
    ) +
    repeat(
      2,
      (i) =>
        rect(2 + 99 * i, 5, 7, 22, '#ac2923') +
        rect(3 + 99 * i, 7, 5, 11, glass, 1) +
        rect(8 + i * 77, 29, 18, 5, dark, 2),
    )
  const engine =
    path('M0 4H85L103 18Q108 27 101 30H0Z', red) +
    path('M0 6H87L101 18H0Z', cream) +
    path('M77 7H88L99 17H77Z', dark) +
    rect(59, 7, 13, 10, dark, 1) +
    rect(60, 8, 11, 8, glass, 1) +
    rect(0, 23, 105, 2, cream) +
    rect(0, 29, 101, 4, dark) +
    rect(3, 1, 78, 3, dark) +
    rect(100, 20, 5, 4, '#fffacd', 1) +
    repeat(7, (i) => rect(7 + i * 6, 8, 4, 8, '#66302e')) +
    line('M24 1L42 -7 29 -13M22 -13H43', dark, 2) +
    (night ? path('M105 20L214 7V32L105 24Z', 'url(#headlight)') : '')
  return group(
    repeat(3, (i) => group(car, `transform="translate(${i * 112} 0)"`)) +
      group(engine, 'transform="translate(336 0)"'),
    `transform="translate(358 205)"${chart ? '' : ' class="train"'}`,
  )
}

function plot() {
  const label = (x, y, s, size = 22) =>
    `<text x="${x}" y="${y}" font-size="${size}" fill="#fff" font-family="monospace" font-weight="bold">${s}</text>`
  return (
    rect(0, 0, 1200, 338, '#081126bf') +
    line('M50 220H1150M50 133H1150M50 307H1150', '#ffffff40') +
    line('M' + ridge.join('L'), '#ffffff6b', 3) +
    path(
      'M' + ridge.join('L'),
      'none',
      ' stroke="#ffe089" stroke-width="4" stroke-linejoin="round" pathLength="1" stroke-dasharray="1" class="trace"',
    ) +
    group(
      ridge.map(([x, y]) => dot(x, y, 4, '#fff4cd')).join('') +
        dot(890, 48, 9, '#ffc454') +
        label(810, 35, '1642', 28) +
        label(34, 303, '367') +
        label(1103, 70, '1404') +
        label(50, 58, 'CODEFORCES  /  56 CONTESTS') +
        label(922, 304, 'ROUNDS 916–1112'),
      'class="points"',
    )
  )
}

for (const [name, night, chart] of [
  ['day', false],
  ['night', true],
  ['ratings', true, true],
]) {
  writeFileSync(
    new URL('../assets/railway-' + name + '.svg', import.meta.url),
    render(night, chart),
  )
}
