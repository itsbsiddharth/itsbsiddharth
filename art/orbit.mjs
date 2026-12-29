// The orbit plane is painted in two passes so the far side of the rings
// disappears behind the disk. All coordinates are in the planet's frame.
export function orbit(night) {
  const ink = night ? '#ffe2a8' : '#af341a'
  const shade = night ? '#141633' : '#662632'
  const edge = night ? '#fff7d8' : '#f8d1ab'
  let seed = 664
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647
  function rings(front) {
    let paths = ''
    for (let i = 0; i <= 54; i++) {
      const radius = 153 + i * 1.9
      if (i === 11 || (i >= 29 && i <= 33) || i === 47 || (i > 49 && i < 54)) continue
      const h = (radius * 0.175).toFixed(2)
      const color = i % 7 === 0 ? edge : i > 34 ? (night ? '#ff9b5a' : '#502734') : ink
      paths +=
        '<path d="M-' +
        radius +
        ' 0A' +
        radius +
        ' ' +
        h +
        ' 0 0 ' +
        (front ? 0 : 1) +
        ' ' +
        radius +
        ' 0" stroke="' +
        color +
        '" opacity="' +
        (0.22 + 0.74 * random()).toFixed(2) +
        '" stroke-width="' +
        (i % 8 === 0 ? 1.2 : 0.55) +
        '"/>'
    }
    return '<g fill="none">' + paths + '</g>'
  }
  let bands = ''
  for (let i = 0; i < 105; i++) {
    const y = Math.round(random() * 220 - 110)
    const bow = Math.round((1 - (y / 120) ** 2) * 24)
    bands +=
      '<path d="M-125 ' +
      y +
      ' q125 ' +
      bow +
      ' 250 0" stroke="' +
      (i % 3 === 0 ? edge : shade) +
      '" stroke-width="' +
      (0.2 + random() ** 4 * 5).toFixed(1) +
      '" opacity="' +
      (0.05 + random() * 0.21).toFixed(2) +
      '"/>'
  }
  return `<defs>
  <clipPath id="disk"><circle r="111"/></clipPath>
  <radialGradient id="globe" cx=".19" cy=".17" r=".9">
    <stop stop-color="${night ? '#ffefc9' : '#ffab5c'}"/>
    <stop offset=".4" stop-color="${night ? '#ffac65' : '#ff6225'}"/>
    <stop offset=".72" stop-color="${night ? '#d25242' : '#cf3422'}"/>
    <stop offset="1" stop-color="${shade}"/>
  </radialGradient>
  <radialGradient id="air">
    <stop stop-color="#ff5d24" stop-opacity=".6"/><stop offset="1" stop-color="#ff7227" stop-opacity="0"/>
  </radialGradient>
  </defs>
  <circle r="188" fill="url(#air)"/>
  <g transform="rotate(-18)">
  ${rings(false)}
  <circle r="111" fill="url(#globe)"/>
  <g clip-path="url(#disk)" fill="none">
    ${bands}
    <path d="M-30 -137C81 -66 65 68 -77 119L126 122V-130Z" fill="${shade}" opacity=".71"/>
    <path d="M-120 37Q0 60 120 37" stroke="${shade}" opacity=".75" stroke-width="16"/>
  </g>
  <path d="M-110 15A111 111 0 0 1 43 -102" fill="none" stroke="${edge}" stroke-width="2"/>
  ${rings(true)}
  </g>
  <g class="satellite">
    <circle cx="80" cy="-32" r="13" fill="${shade}"/>
    <path d="M67 -32a13 13 0 0 1 18 -12q-15 2 -16 18Z" fill="${edge}"/>
  </g>`
}

export function sky(night) {
  let seed = 921
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647
  let stars = ''
  for (let i = 0; i < 310; i++) {
    const x = Math.floor(random() * 1200),
      y = Math.floor(random() * 192)
    stars +=
      i % 31 === 0
        ? `<path class="twinkle" d="M${x} ${y}l1 6 4 1-4 1-1 6-1-6-4-1 4-1Z"/>`
        : `<circle cx="${x}" cy="${y}" r="${(0.3 + random() * 0.85).toFixed(1)}" opacity="${(0.3 + 0.65 * random()).toFixed(2)}"/>`
  }
  return `<g fill="${night ? '#fff2cc' : '#7e5143'}" opacity="${night ? 1 : 0.47}">${stars}</g>
  <g transform="translate(642 48)" fill="${night ? '#fff3c7' : '#2a3536'}">
    <circle r="12"/><path d="M-5 -11A12 12 0 1 0 10 6Q-9 8 -5 -11" fill="${night ? '#402742' : '#ce6748'}"/>
  </g>
  <g class="meteor" opacity="0" fill="${night ? '#fffcee' : '#e35526'}"><path d="M810 58l114 -45 -110 46z"/><circle cx="810" cy="58" r="2"/></g>`
}

// The trailing edge of each train is the moving boundary of the plot.
// Fade the plot as the locomotive leaves the valley.
export const motion = `<style>
@media (prefers-reduced-motion: no-preference) {
  .train {animation: cross 13s linear -6s infinite}
  .scan {animation: develop 7s linear forwards}
  .sheet {animation: fade 11s ease-in-out forwards}
  .wisps {animation: drift 48s ease-in-out infinite alternate}
  .twinkle {animation: shimmer 4s ease-in-out infinite alternate}
  .meteor {animation: fall 19s linear -2s infinite}
  .satellite {animation: orbit 39s ease-in-out infinite alternate}
}
@keyframes cross {
  0% {transform:translate(-570px,205px)}
  100% {transform:translate(1250px,205px)}
}
@keyframes develop {
  from {transform:translateX(270px)}
  to {transform:translateX(1250px)}
}
@keyframes fade {0%,16%,100% {opacity:0} 29%,84% {opacity:1}}
@keyframes orbit {to {transform:translate(-160px,39px)}}
@keyframes drift {to {transform:translateX(55px)}}
@keyframes shimmer {to {opacity:.24}}
@keyframes fall {
  0%, 23%, 29%, 100% {opacity:0}
  23% {transform:translate(0,0)}
  25% {opacity:1}
  29% {transform:translate(-195px,77px)}
}
</style>`
