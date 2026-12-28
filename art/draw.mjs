// Run with Node. Coordinates are pixels on a 480 by 144 canvas.
import { writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
const out = fileURLToPath(new URL('../assets/', import.meta.url))
for (const night of [false, true]) {
  let seed = 19423
  function rand(min, max) {
    seed = (Math.imul(1664525, seed) + 1013904223) >>> 0
    return min + Math.floor((seed / 4294967296) * (max - min + 1))
  }
  const c = (sun, moon) => '#' + (night ? moon : sun)
  const svg = []
  const add = (s) => svg.push(s)
  const group = (attr) => add('<g ' + attr + '>')
  const end = () => add('</g>')
  const rect = (x, y, w, h, color, attr = '') =>
    add(`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${color}"${attr}/>`)
  const path = (d, color, attr = '') => add(`<path fill="${color}" d="${d}"${attr}/>`)
  const grad = (id, colors) =>
    add(
      `<linearGradient id="${id}" x2="0" y2="1">${colors.map((color, i) => '<stop offset="' + i / (colors.length - 1) + '" stop-color="#' + color + '"/>').join('')}</linearGradient>`,
    )
  function disk(x, y, r, color) {
    let d = ''
    for (let i = -r; i <= r; i++) {
      let w = Math.round(Math.sqrt(r * r - i * i))
      d += 'M' + (x - w) + ' ' + (y + i) + 'h' + (2 * w + 1) + 'v1h-' + (2 * w + 1) + 'z'
    }
    path(d, color)
  }
  function stepped(points, base, color, jitter = 0) {
    let d = 'M' + points[0][0] + ' ' + base
    for (let i = 1; i < points.length; i++) {
      const [x, y] = points[i - 1],
        [xx, yy] = points[i]
      for (let u = x; u < xx; u += 2)
        d +=
          'V' +
          Math.round(y + ((u - x) * (yy - y)) / (xx - x) + rand(-jitter, jitter)) +
          'H' +
          Math.min(u + 2, xx)
    }
    path(d + 'V' + base + 'Z', color)
  }
  add(`<svg xmlns="http://www.w3.org/2000/svg" width="1440" height="432" viewBox="0 0 480 144" shape-rendering="crispEdges" role="img">
<title>bsid.dev at ${night ? 'night' : 'sunrise'}</title>
<desc>A chipmunk and a mug of coffee beside a glowing terminal, overlooking a mountain lake.</desc>
<defs>`)
  grad(
    'sky',
    night
      ? ['131630', '302968', '805397', 'eb8f91', 'ffbe94']
      : ['55add4', '92d7e1', 'ffe5a3', 'ffb376', 'fc9061'],
  )
  grad('water', night ? ['a172a5', '515392', '243766'] : ['ffd59b', '78c2cc', '3688ae'])
  grad('face', night ? ['454362', '25223d'] : ['726279', '453550'])
  grad('display', night ? ['11142b', '182338'] : ['241e35', '302538'])
  add(`<radialGradient id="glow"><stop stop-color="${c('fffcae', 'ffcfbd')}" stop-opacity=".64"/><stop offset="1" stop-color="#ffbe78" stop-opacity="0"/></radialGradient>
<style>
@media (prefers-reduced-motion:no-preference){
.steam{animation:rise 4s steps(5) infinite}
.star{animation:shine 5s steps(4) infinite}
.delay{animation-delay:-2.4s}
.caret{animation:blink 1.6s steps(1) 3}
.eye{animation:blinkEye 7s steps(1) infinite}
}
@keyframes blink{70%{opacity:0}}
@keyframes blinkEye{48%{opacity:0}50%{opacity:1}}
@keyframes rise{0%{opacity:0;transform:translateY(3px)}35%,65%{opacity:.85}100%{opacity:0;transform:translateY(-4px)}}
@keyframes shine{50%{opacity:.22}}
</style></defs>`)
  rect(0, 0, 480, 88, 'url(#sky)')
  add('<circle cx="322" cy="43" r="78" fill="url(#glow)"/>')
  disk(322, 43, night ? 13 : 17, c('fffee0', 'fff4da'))
  if (night) {
    path('M325 34h4v3h-4zM331 38h2v3h-2zM315 46h3v2h-3zM319 50h5v2h-5z', '#fae2cc')
    for (let i = 0; i < 96; i++) {
      let x = rand(0, 480),
        y = rand(1, 50)
      if (Math.abs(x - 322) < 20) continue
      if (i % 9 === 0)
        path(
          `M${x} ${y}h2v-2h1v2h2v1h-2v2h-1v-2h-2z`,
          '#fff5cc',
          i % 2 ? ' class="star"' : ' class="star delay"',
        )
      else rect(x, y, 1, 1, i % 3 ? '#d4bcee' : '#fff9dd')
    }
  }
  function cloud(x, y, s) {
    group(`transform="translate(${x} ${y}) scale(${s})"`)
    path('M0 0h8v-2h7v-3h6v-2h13v2h5v2h8v-1h6v2h6v2h11v2H0z', c('fff0c2', '765481'))
    path('M0 1h25v-2h11v1h17v1h24v1H0zM-8 4h23v1H-8zM33 4h30v1H33z', c('ffd293', 'd68297'))
    end()
  }
  cloud(-11, 20, 1.4)
  cloud(90, 12, 0.7)
  cloud(158, 34, 1.25)
  cloud(244, 45, 0.74)
  cloud(359, 28, 1.3)
  cloud(333, 49, 0.65)
  if (!night)
    for (let [x, y] of [
      [269, 21],
      [281, 26],
      [260, 28],
      [247, 19],
    ])
      path(`M${x} ${y}h2v1h2v1h1v-1h2v-1h2v1h-2v1h-1v1h-3v-1h-1v-1h-2z`, '#4e5462')
  // Backlit ridges and a narrow strip of town on the far shore.
  stepped(
    [
      [0, 58],
      [67, 21],
      [105, 42],
      [135, 34],
      [185, 59],
      [212, 50],
      [226, 56],
      [241, 48],
      [261, 55],
      [280, 40],
      [306, 61],
      [325, 69],
      [348, 60],
      [365, 44],
      [392, 57],
      [435, 23],
      [480, 58],
    ],
    88,
    c('dc8c72', '98577d'),
    1,
  )
  stepped(
    [
      [0, 39],
      [30, 52],
      [102, 34],
      [171, 44],
      [213, 73],
      [238, 60],
      [258, 67],
      [279, 54],
      [301, 68],
      [319, 75],
      [341, 66],
      [383, 51],
      [415, 53],
      [480, 25],
    ],
    88,
    c('a96973', '613f78'),
    1,
  )
  stepped(
    [
      [0, 43],
      [117, 52],
      [175, 46],
      [202, 57],
      [224, 62],
      [246, 74],
      [280, 79],
      [297, 84],
      [346, 78],
      [365, 68],
      [378, 66],
      [408, 49],
      [480, 42],
    ],
    89,
    c('675478', '3e3266'),
    1,
  )
  for (let x = 230; x < 415; ) {
    let h = rand(2, 8) + (x > 345 && x < 376 ? rand(4, 12) : 0),
      w = rand(3, 8)
    rect(x, 87 - h, w, h, c('545277', '352c58'))
    if (h > 11) rect(x + 1, 84 - h, 1, 3, c('545277', '352c58'))
    for (let y = 89 - h; y < 86; y += 3)
      for (let j = x + 1; j < x + w - 1; j += 3)
        if (rand(1, 3) > 1) rect(j, y, 1, 1, night ? '#ffc787' : '#ebafa0')
    x += w + rand(0, 2)
  }
  rect(0, 87, 480, 34, 'url(#water)')
  for (let i = 0; i < 105; i++)
    rect(
      rand(195, 444),
      rand(88, 116),
      rand(2, 14),
      1,
      rand(0, 1) ? c('fbd6ac', 'ca96b1') : c('446c99', '3f3875'),
      ' opacity=".55"',
    )
  for (let y = 87; y < 116; y += 2)
    rect(322 - rand(2, 13) - (y - 87) / 5, y, rand(7, 22), 1, c('fff9d5', 'ffe6bd'))
  const ink = c('292137', '121227'),
    wood = c('be6e53', '62405a'),
    pine = c('253958', '1a1b3d')
  function fir(x, y, h, color) {
    let d = `M${x} ${y}v-${h}h1v${h}z`
    for (let j = 3; j < h - 2; j += 2) {
      let w = Math.ceil(((j / h) * 0.16 + 0.04) * h * (j % 6 === 1 ? 0.68 : 1))
      d += `M${x - w} ${y - h + j}h${2 * w + 1}v2h-${2 * w + 1}z`
    }
    path(d, color)
  }
  for (let x = 157; x < 267; x += 4) fir(x, 96, rand(5, 16) + Math.floor((267 - x) * 0.27), pine)
  stepped(
    [
      [92, 72],
      [182, 74],
      [228, 92],
      [266, 96],
      [291, 98],
    ],
    100,
    pine,
  )
  for (let x = 373; x < 480; x += 5) fir(x, 105, rand(6, 20) + Math.floor((x - 373) * 0.43), pine)
  stepped(
    [
      [352, 106],
      [398, 94],
      [480, 73],
    ],
    112,
    pine,
  )
  rect(373, 112, 107, 1, pine)
  rect(221, 101, 48, 1, pine)
  // Window, books and desktop.
  rect(0, 0, 13, 120, ink)
  rect(13, 0, 3, 120, wood)
  rect(469, 0, 11, 119, ink)
  rect(466, 0, 3, 119, wood)
  rect(0, 113, 480, 6, ink)
  rect(0, 113, 480, 1, c('f99a69', 'b26570'))
  rect(0, 119, 480, 25, wood)
  rect(0, 119, 480, 2, c('ffbf74', 'da7b68'))
  for (let i = 0; i < 70; i++)
    rect(
      rand(0, 480),
      rand(122, 143),
      rand(5, 43),
      1,
      i % 2 ? c('e39161', '98546a') : c('814658', '462f4a'),
    )
  const shadow = c('61394b', '281b34')
  path('M0 118h217v4h-29v3H0zM249 126h111v3H249zM386 122h94v7h-94z', shadow)
  for (const [x, y, h, w, color] of [
    [0, 60, 61, 9, '#c25d46'],
    [10, 49, 72, 8, '#365272'],
    [19, 57, 64, 12, '#eeb461'],
  ]) {
    rect(x, y, w, h, ink)
    rect(x + 1, y + 2, w - 2, h - 3, color)
    rect(x + 1, y + 8, w - 2, 2, '#f6c987')
    rect(x + 1, y + h - 10, w - 2, 2, '#f6c987')
  }
  // CRT, including bezel highlights, ventilation slots and a power light.
  rect(69, 107, 94, 16, ink)
  rect(60, 120, 112, 5, ink)
  rect(65, 120, 102, 2, '#63536b')
  path('M31 25h4v-3h157v2h4v4h3v84h-3v4H31v-3h-3V28h3z', ink)
  path('M32 28h4v-3h154v2h4v3h2v80h-3v3H34v-2h-3V29h1z', 'url(#face)')
  path('M34 25h156v2H34zM194 29h2v79h-2z', c('ffc182', 'e79082'))
  rect(35, 31, 155, 72, ink)
  rect(37, 33, 151, 68, 'url(#display)')
  for (let y = 36; y < 101; y += 3) rect(37, y, 151, 1, '#050b22', ' opacity=".18"')
  for (let i = 0; i < 12; i++) rect(42 + i * 3, 106, 1, 4, ink)
  rect(175, 105, 10, 5, ink)
  rect(177, 106, 6, 2, '#74fbc2')
  const font = {
    b: [16, 16, 30, 17, 17, 17, 30],
    s: [0, 0, 15, 16, 14, 1, 30],
    i: [2, 0, 6, 2, 2, 2, 7],
    d: [1, 1, 15, 17, 17, 17, 15],
    '.': [0, 0, 0, 0, 0, 3, 3],
    e: [0, 0, 14, 17, 31, 16, 14],
    v: [0, 0, 17, 17, 17, 10, 4],
  }
  let x = 46
  for (const letter of 'bsid.dev') {
    let w = letter === 'i' ? 3 : letter === '.' ? 2 : 5,
      d = ''
    font[letter].forEach((line, y) => {
      for (let j = 0; j < w; j++)
        if (line & (1 << (w - j - 1))) d += `M${x + 3 * j} ${53 + 3 * y}h3v3h-3z`
    })
    path(d, '#ffe7b2')
    x += 3 * (w + 1)
  }
  rect(x, 71, 8, 3, '#76f7c8', ' class="caret"')
  path('M47 83h3v2h2v2h-2v2h-3v-2h2v-2h-2zM56 87h12v2H56z', '#87dcbf')
  // Mechanical keyboard and mouse.
  path('M46 127h137v2h3v3h3v4h-3v2H43v-2h-2v-4h3v-3h2z', ink)
  for (let j = 0; j < 3; j++)
    for (let i = 0; i < 18; i++)
      rect(
        48 + i * 7 - j,
        128 + j * 3,
        6,
        2,
        i + j === 0 || i === 17 ? '#fb9667' : c('ffe0a5', 'aa91a3'),
      )
  rect(89, 134, 43, 2, c('ffe0a5', 'aa91a3'))
  path('M198 134v-5h3v-2h12v2h3v6h-3v1h-13v-2z', ink)
  rect(201, 129, 12, 3, '#967b91')
  rect(206, 128, 2, 3, ink)
  // Coffee.
  path('M212 102h25v3h7v13h-9v6h-3v2h-15v-2h-3v-6h-2z', ink)
  rect(235, 107, 7, 9, '#fab17d')
  rect(236, 109, 4, 5, shadow)
  rect(215, 104, 19, 17, '#cf6952')
  rect(217, 121, 15, 2, '#ae4a46')
  rect(215, 104, 19, 2, '#ffe3a4')
  rect(231, 106, 3, 14, '#ffad68')
  path('M221 111h2v1h1v-1h2v3h-1v1h-1v1h-1v-1h-1v-1h-1z', '#fff2ce')
  for (let i = 0; i < 2; i++)
    path(
      `M${220 + 7 * i} 100v-4h2v-4h-2v-5h2v-3h1v4h-2v3h2v6h-2v3z`,
      '#ffeec6',
      i ? ' class="steam delay"' : ' class="steam"',
    )
  // A small striped chipmunk.
  const sprite = [
    '                        #######',
    '                      ##ooooooo##',
    '                     #ooaabbbbaao#',
    '        ##   ##     #oabbb###bbbao#',
    '       #oo# #oo#    #ab##ooooo##bao#',
    '      #oaao#ooo#   #ab#oooaaaoo#bao#',
    '      #oabooooo#   #b#ooa###aaoo#bo#',
    '     #ooobbaaooo#  ##ooa#   #aoo#bo#',
    '    #oowwoooaaoo#  #oaa#    #aao#bo#',
    '   #ooeewwoooaao#  #oa#     #aao#bo#',
    '  #ooehhewoooaaoo#  ##     #aaao#bo#',
    '  #woeeeowwoooaaoo#       #aaao#bao#',
    '##wwwoowwwwboobaaoo##    #aaao#bao#',
    '##wwwwwwwwobboobbaaoo####aaao#bao#',
    '  #wwwwwwwoobbooobbaaaooaaao#bao#',
    '   ###wwwaaooobbooobbaaaaaa#bao#',
    '      #wwaaooaoobbooobbbbbbao##',
    '     #wwwwooaaaooobbooooooo##',
    '    #wwwwwaoaaaaoooobbbbooo#',
    '   #oowwwwwoaaaaooooooooaao#',
    '   #ooowwwwwaaaaaaoooaaaooo#',
    '    ##wwwwwwwaaaaaaooooooo#',
    '      #wwwwwwwaaaaaoooooo#',
    '     #oo#####oooooo######',
    '     ###    ########',
  ]
  const palette = {
    '#': ink,
    o: '#b55236',
    b: '#54263a',
    a: '#f98e48',
    w: '#ffdc93',
    e: '#21162d',
    h: '#fff4d4',
  }
  for (const [k, col] of Object.entries(palette)) {
    let d = ''
    sprite.forEach((line, j) => {
      ;[...line].forEach((p, i) => {
        if (k === p) d += `M${264 + 2 * i} ${78 + 2 * j}h2v2h-2z`
      })
    })
    if (k === 'e') path(d, '#eea564')
    path(d, col, k === 'e' || k === 'h' ? ' class="eye"' : '')
  }
  // Books, and a plant silhouetted against the window.
  for (let [x, y, w, color] of [
    [356, 115, 57, '#bd5047'],
    [361, 106, 55, '#41717b'],
    [352, 99, 57, '#dc9561'],
  ]) {
    rect(x, y, w, 9, ink)
    rect(x + 1, y + 1, w - 2, 7, color)
    rect(x + 3, y + 3, w - 6, 3, '#ffda9b')
    rect(x + 6, y + 4, w - 14, 1, '#bf7b66')
  }
  for (let [dx, dy, s] of [
    [-48, -36, 1],
    [-22, -63, 1],
    [10, -73, 1],
    [18, -44, 0.94],
    [-34, -16, 0.8],
    [16, -21, 0.7],
    [-6, -37, 0.65],
  ]) {
    const [x, y] = [439 + dx, 96 + dy],
      sign = dx < 0 ? -1 : 1
    let stem = ''
    for (let j = 0; j <= -dy; j++) {
      const u = Math.round(439 + dx * (j / dy) ** 2),
        v = Math.round(439 + dx * ((j + 1) / dy) ** 2)
      stem +=
        'M' +
        Math.min(u, v) +
        ' ' +
        (96 - j) +
        'h' +
        (2 + Math.abs(u - v)) +
        'v1H' +
        Math.min(u, v) +
        'z'
    }
    path(stem, ink)
    group(`transform="translate(${x} ${y}) scale(${sign * s} ${s})"`)
    path('M-2 1v-8h3v-5h5v-4h7v-2h10v-2h5v5h-2v6h-3v5h-4v3h-6v3H4v2H0V1z', ink)
    path('M0 0v-6h3v-5h5v-3h7v-2h9v2h-4v3h-4v2h-4v3H7v3H4v3z', c('438072', '316167'))
    path('M3 1h7v-2h6v-2h4v-4h3v-4h-4v2h-3v2h-4v2H8v3H3z', c('235360', '24354a'))
    end()
  }
  path('M415 93h48v11h-4v12h-2v9h-3v2h-30v-2h-3v-9h-2v-12h-4z', ink)
  rect(417, 95, 44, 6, '#ca6654')
  rect(417, 95, 44, 2, '#ffaf71')
  rect(421, 104, 36, 11, '#934451')
  rect(423, 115, 32, 8, '#934451')
  rect(421, 104, 9, 11, '#df7953')
  rect(423, 115, 7, 8, '#df7953')
  add('</svg>')
  writeFileSync(out + 'desk-' + (night ? 'night' : 'day') + '.svg', svg.join('\n') + '\n')
}
