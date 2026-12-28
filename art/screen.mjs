// Each number is a row of pixels, with the low bit at the right.
const glyphs = {
  b: [16, 16, 30, 17, 17, 17, 30],
  s: [0, 0, 15, 16, 14, 1, 30],
  i: [2, 0, 6, 2, 2, 2, 7],
  d: [1, 1, 15, 17, 17, 17, 15],
  '.': [0, 0, 0, 0, 0, 3, 3],
  e: [0, 0, 14, 17, 31, 16, 14],
  v: [0, 0, 17, 17, 17, 10, 4],
  A: [14, 17, 17, 31, 17, 17, 17],
  E: [31, 16, 16, 30, 16, 16, 31],
  F: [31, 16, 16, 30, 16, 16, 16],
  I: [7, 2, 2, 2, 2, 2, 7],
  L: [16, 16, 16, 16, 16, 16, 31],
  O: [14, 17, 17, 17, 17, 17, 14],
  P: [30, 17, 17, 30, 16, 16, 16],
  T: [31, 4, 4, 4, 4, 4, 4],
  U: [17, 17, 17, 17, 17, 17, 14],
  V: [17, 17, 17, 17, 17, 10, 4],
  X: [17, 17, 10, 4, 10, 17, 17],
  2: [14, 17, 1, 2, 4, 8, 31],
  5: [31, 16, 30, 1, 1, 17, 14],
  '+': [0, 4, 4, 31, 4, 4, 0],
}

export function drawScreen({ add, group, end, path, rect }) {
  const mint = '#76f7c8', cream = '#ffe7b2'
  function label(text, x, y, size, color) {
    let d = ''
    for (const letter of text) {
      const width = { i: 3, I: 3, '.': 2, ' ': 2 }[letter] ?? 5
      if (letter !== ' ') glyphs[letter].forEach((row, j) => {
        for (let i = 0; i < width; i++)
          if (row & (1 << (width - i - 1))) d += `M${x + i * size} ${y + j * size}h${size}v${size}h-${size}z`
      })
      x += (width + 1) * size
    }
    path(d, color)
    return x
  }

  // Play once, then leave the address on screen. Without CSS only the address shows.
  add(`<style>
@media (prefers-reduced-motion:no-preference){
.home{animation:home 12s step-end}
.form{animation:show 4s 3s step-end}
.session{animation:show 5s 7s step-end}
.field{animation:show 3s 4s step-end}
.xp{animation:fill 2s 7s steps(10) forwards}
.reward{animation:show 3s 9s step-end}
}
@keyframes home{25%{opacity:0}100%{opacity:1}}
@keyframes show{from,to{opacity:1}}
@keyframes fill{from{transform:scaleX(0)}to{transform:scaleX(1)}}
</style>`)
  group('class="home"')
  const x = label('bsid.dev', 46, 55, 3, cream)
  rect(x, 73, 8, 3, mint, ' class="caret"')
  end()

  group('class="form" opacity="0"')
  label('AUTOFILL', 68, 40, 2, mint)
  for (let row = 0; row < 3; row++) {
    const y = 60 + row * 13
    rect(52, y, 101, 10, '#605784')
    rect(53, y + 1, 99, 8, '#25223d')
    group(`class="field" opacity="0" style="animation-delay:${4 + row * 0.4}s"`)
    rect(58, y + 3, [44, 63, 31][row], 4, cream)
    path(`M161 ${y + 4}h3v2h2v-2h2v-2h2v-2h3v3h-2v2h-2v2h-2v2h-4v-2h-2z`, mint)
    end()
  }
  end()

  group('class="session" opacity="0"')
  label('LEVEL UP', 68, 40, 2, cream)
  for (const x of [58, 76, 94]) {
    path(`M${x} 62h2v-2h4v2h2v-2h4v2h2v5h-2v2h-2v2h-2v2h-2v-2h-2v-2h-2v-2h-2z`, '#ff657e')
    rect(x + 2, 62, 3, 2, '#fff6cd')
  }
  group('class="reward" opacity="0"')
  label('+25 XP', 116, 60, 2, mint)
  end()
  rect(56, 81, 113, 12, '#544b75')
  group('transform="translate(59 84)"')
  rect(0, 0, 107, 6, mint, ' class="xp"')
  end()
  for (let i = 1; i < 10; i++) rect(57 + i * 11, 84, 2, 6, '#544b75')
  end()
}
