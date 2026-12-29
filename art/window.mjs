import { orbit, sky } from './orbit.mjs'

// Two copies of each 1200-unit landscape tile meet at identical endpoints.
// The closer a layer is to the passenger, the faster it crosses the window.
export function windowSeat(train) {
  let seed = 42
  const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647
  const int = (n) => Math.floor(n * rand())
  const times = (n, fn) => Array.from({ length: n }, (_, i) => fn(i)).join('')
  const defs = [],
    layers = []
  function roll(name, seconds, body) {
    defs.push(`<g id="${name}">${body}</g>`)
    layers.push(
      `<g class="roll ${name}" style="--duration:${seconds}s"><use href="#${name}"/><use href="#${name}" x="1200"/></g>`,
    )
  }
  function ridge(y, amp, color) {
    const heights = Array.from({ length: 24 }, () => int(amp))
    heights.push(heights[0])
    let d = 'M0 ' + (y - heights[0])
    for (let i = 1; i <= 300; i++) {
      const k = (i * 24) / 300,
        a = Math.floor(k),
        f = k - a
      const h = heights[a] * (1 - f) + (heights[a + 1] || 0) * f
      d += 'L' + i * 4 + ' ' + (y - Math.round(h) - (i == 300 ? 0 : int(6)))
    }
    return `<path fill="${color}" d="${d}V480H0Z"/>`
  }
  roll('divide', 136, ridge(290, 88, '#d9795c'))
  roll('hills', 69, ridge(304, 62, '#8e5154'))
  const roofs = times(142, (i) => {
    const x = 8 * i,
      y = 316 - int(28) - Math.round(22 * Math.cos(x / 98))
    return `<path d="M${x} ${y}h14V360h-14Z"/><path stroke="#ffb75a" stroke-width="2" d="M${x + 3} ${y + 4}h3m3 0h2m-5 6h4"/>`
  })
  const dish = `<g fill="#322a40">
  <path d="M-17 0L-8 -49H8L17 0ZM-20 -5H20V58H-20Z"/>
  <g transform="translate(0 -48) rotate(27)">
    <path d="M-48 -24Q0 31 48 -24Z"/>
    <path d="M-45 -24L0 -50L45 -24M0 -24V-50" fill="none" stroke="#322a40" stroke-width="2"/>
    <circle cy="-50" r="4"/>
  </g></g>`
  roll(
    'observatory',
    34,
    `<g fill="#55394a">${roofs}</g>
    <g transform="translate(143 295) scale(.72)">${dish}</g>
    <g transform="translate(285 299) scale(1.25)">${dish}</g>
    <g transform="translate(470 308) scale(.59)">${dish}</g>
    ${ridge(340, 53, '#322a40')}`,
  )
  const water = times(50, () => `M${int(1150)} ${340 + int(62)}h${int(48)}`)
  roll(
    'ripples',
    18,
    `<path d="M0 336H1200V438H0Z" fill="url(#lake)"/><path d="${water}" stroke="#ffdc9d" stroke-width="1.5" opacity=".53"/>`,
  )
  const pines = times(260, (i) => {
    const x = (i * 4.6) | 0,
      y = 390 + Math.round(50 * Math.sin((i * Math.PI) / 130)),
      h = int(46) + 7
    return `M${x} ${y - h}l${-Math.round(h * 0.24)} ${h}h${Math.round(h * 0.48)}ZM${x + 4} ${y - 5}h-9v100h9Z`
  })
  roll('trees', 9, `<path fill="#171b2b" d="${pines}"/>`)
  // Dhanbad is where I went to college. Let the board clear the window
  // before the train on the next track arrives.
  layers.push(`<g class="station" transform="translate(385 250)">
    <path stroke="#131423" stroke-width="15" d="M0 -6V160M289 -6V160"/>
    <path stroke="#f7b127" stroke-width="10" d="M0 -4V121M289 -4V121"/>
    <rect width="286" x="2" height="79" rx="3" fill="#111521"/>
    <rect width="279" x="5" y="3" height="72" rx="2" fill="#ffbf34"/>
    <path d="M6 7H283" stroke="#ffe59c" stroke-width="4"/>
    <text x="145" y="53" text-anchor="middle" font-size="36" font-family="Arial, sans-serif" font-weight="900" fill="#171722" textLength="253" lengthAdjust="spacingAndGlyphs">DHANBAD JN.</text>
    <path d="M4 63H285" stroke="#dc721c" stroke-width="1"/>
  </g>`)
  // Local coordinates in the original train are offset by (358,205).
  layers.push(
    `<g class="passing" transform="translate(1520 296)"><g transform="scale(-3.1 3.1) translate(-799 -205)">${train}</g></g>`,
  )
  roll(
    'wire',
    4.75,
    `<g fill="none" stroke="#111621">
    <path stroke-width="2" d="M0 188Q115 189 230 164Q715 222 1200 188"/>
    <path stroke-width="3" d="M0 195H1200"/>
    <path stroke-width="10" d="M230 126V445M247 126V445"/>
    <path stroke-width="5" d="M180 192H343L242 154M191 178H246M230 220l17 23-17 23 17 23-17 23 17 23-17 23 17 23"/>
    </g><path d="M220 129h39v12h-39Z" fill="#161722"/><path stroke="#f87732" stroke-width="5" d="M225 135h16"/>`,
  )
  roll(
    'rail',
    2.55,
    `<path fill="#0b101c" d="M0 397H1200V480H0Z${times(12, (i) => 'M' + i * 100 + ' 373h9v26h-9Z')}M0 368H1200V378H0Z"/>
    <path stroke="#bf7370" stroke-width="2" d="M0 368H1200"/>`,
  )
  const gasket = (x, y, r, c) =>
    `<rect x="${x}" y="${y}" width="${1200 - x * 2}" height="${464 - y * 2}" rx="${r}" fill="${c}"/>`
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="464" viewBox="0 0 1200 464">
  <title>Window seat, berth 43</title>
  <desc>Radio telescopes and a lakeside town pass below a ringed planet. A second train runs in the opposite direction.</desc>
  <style>
  @media (prefers-reduced-motion: no-preference) {
    .roll { animation: travel var(--duration) linear infinite }
    .wire {animation-delay:-2s}
    .passing { animation: train 19s linear infinite }
    .station { animation: station 19s linear infinite }
    .twinkle {animation: stars 3s infinite alternate}
  }
  @keyframes travel {from {transform:translateX(0)} to {transform:translateX(-1200px)}}
  @keyframes station {
    0%,4% {transform:translate(1220px,250px)}
    36%,100% {transform:translate(-350px,250px)}
  }
  @keyframes train {
    0%,37% {transform:translate(1520px,296px)}
    52%,100% {transform:translate(-1470px,296px)}
  }
  @keyframes stars {to {opacity:.25}}
  </style>
  <defs>
  <linearGradient id="sunset" x2="0" y2="1">
    <stop stop-color="#091832"/><stop offset=".27" stop-color="#542d57"/><stop offset=".49" stop-color="#ff8550"/><stop offset=".65" stop-color="#ffdc82"/>
  </linearGradient>
  <linearGradient id="lake" x2="0" y2="1"><stop stop-color="#ff975d"/><stop offset="1" stop-color="#532d52"/></linearGradient>
  <linearGradient id="wall" x2="0" y2="1"><stop stop-color="#191a24"/><stop offset=".2" stop-color="#41404a"/><stop offset=".55" stop-color="#242632"/><stop offset="1" stop-color="#11131d"/></linearGradient>
  <linearGradient id="lip" x2="0" y2="1"><stop stop-color="#060a12"/><stop offset=".3" stop-color="#141521"/><stop offset=".7" stop-color="#875c52"/><stop offset="1" stop-color="#ffb667"/></linearGradient>
  <linearGradient id="headlight"><stop stop-color="#ffe492"/><stop offset="1" stop-color="#ffe492" stop-opacity="0"/></linearGradient>
  <linearGradient id="glass" x2="0" y2="1"><stop stop-color="#111023" stop-opacity=".62"/><stop offset=".22" stop-color="#090c20" stop-opacity="0"/><stop offset=".82" stop-color="#080d1c" stop-opacity="0"/><stop offset="1" stop-color="#070e1c" stop-opacity=".86"/></linearGradient>
  <clipPath id="pane">${gasket(78, 36, 65, 'white')}</clipPath>
  ${defs.join('\n')}
  </defs>
  ${gasket(0, 0, 0, 'url(#wall)')}
  ${gasket(54, 11, 89, '#736066')}${gasket(55, 13, 88, 'url(#wall)')}
  ${gasket(62, 20, 81, 'url(#lip)')}${gasket(67, 25, 76, '#060b11')}
  ${gasket(75, 33, 68, '#352d39')}
  <g clip-path="url(#pane)">
    ${gasket(0, 0, 0, 'url(#sunset)')}
    ${sky(true)}
    <g transform="translate(775 248) scale(1.71)">${orbit(true)}</g>
    ${layers.join('\n')}
    ${gasket(0, 0, 0, 'url(#glass)')}
    <g transform="skewX(-21)" fill="#fff1c7" opacity=".055">
      <rect x="264" width="125" height="464"/><rect x="406" width="19" height="464"/>
      <rect x="1080" width="72" height="464"/>
    </g>
    <path d="M193 61H458L436 71H174ZM775 61H998L1009 70H790Z" fill="#fff1cc" opacity=".15"/>
  </g>
  <rect x="1153" y="183" width="43" height="76" rx="4" fill="#16141d"/>
  <rect x="1157" y="187" width="35" height="67" rx="3" fill="#f5ce8c"/>
  <text x="1174" y="214" font-family="monospace" font-size="24" font-weight="bold" text-anchor="middle" fill="#212330">43</text>
  <rect x="1165" y="221" width="19" height="23" rx="5" fill="none" stroke="#212330" stroke-width="3"/>
  <path d="M0 15H30V450H0" fill="#171925"/>
  <path d="${times(21, (i) => 'M0 ' + (30 + 20 * i) + 'h25')}" stroke="#252836" stroke-width="9"/>
  </svg>\n`
}
