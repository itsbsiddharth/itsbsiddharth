import { writeFileSync } from 'node:fs'
const palette = {
  x: '27213e',
  s: 'a24c40',
  o: 'f78b42',
  h: 'ffcf7a',
  w: 'fff1c8',
  b: '507fbc',
  t: '6ed5ca',
  g: '248082',
  p: '957add',
  l: 'cfb7ff',
  r: 'ef5864',
  d: 'ac365a',
}
const icons = {
  puzzle: [
    '.....xxx......',
    '....xhhox.....',
    '....xhwox.....',
    '.xxxxhhoxxxx..',
    '.xhhhhhhhhox..',
    '.xhwwhhhhhoxx.',
    '.xhhhhhhoohhox',
    '.xhhhhhhoohhox',
    '.xhhhhhhhhoxx.',
    '.xhhhxxxhhox..',
    '.xhhx...xhox..',
    '.xoox...xoox..',
    '..xx.....xx...',
  ],
  boardlight: [
    '....xxxxxx....',
    '..xxwwwwwwxx..',
    '.xwwxxxxxxwwx.',
    '.xwxwwwxwwxwx.',
    'xwxwwwwxwwwxwx',
    'xwxwwwwxwwwxwx',
    'xwxwwwwxxxwxwx',
    'xwxwwwwwwwwxwx',
    '.xwxwwwwwwxwx.',
    '.xtwxxxxxxttx.',
    '..xgttttttgx..',
    '...xxggggxx...',
    '.....xxxx.....',
  ],
  planner: [
    '..xxxxxxxx....',
    '..xhhhhhhxx...',
    '..xwwwwwhwhx..',
    '..xwwwwwhhhxx.',
    '..xwwwwwwwwhx.',
    '..xwwwwwwowhx.',
    '..xwwwwwwowhx.',
    '..xwwwwowowhx.',
    '..xwwwwowowhx.',
    '..xwwowowowhx.',
    '..xwwwwwwwwhx.',
    '..xhhhhhhhhhx.',
    '..xxxxxxxxxxx.',
  ],
  chipmunk: [
    '..xx......xx..',
    '.xoox....xoox.',
    '.xhsoxxxxoshx.',
    '.xsoohxxhoosx.',
    '..xohxxxxhox..',
    '.xohxohooxhox.',
    '.xoxoohoooxox.',
    'xoooxohooxooox',
    'xwhxxooooxxhwx',
    'xwwhwwxxwwhwwx',
    '.xwwwwxxwwwwx.',
    '..xxwwwwwwxx..',
    '....xxxxxx....',
  ],
  autofill: [
    '..xxxxxxxxxx..',
    '.xtttttttttgx.',
    '.xwwwttttttgx.',
    '.xxxxxxxxxxxx.',
    '.xwwwwwwwwwwx.',
    '.xwbbbbwwwwx..',
    '.xwwwwwwwwxgx.',
    '.xwbbwwwxxtx..',
    '.xwwwwwxttx..x',
    '.xwwwxtxtx..x.',
    '.xwwwxttx..x..',
    '.xwwwwxxwwx...',
    '..xxxxxxxx....',
  ],
  levelup: [
    '..............',
    '..xxxx..xxxx..',
    '.xrrrrxxrrrrx.',
    'xrrwwrrrrrrrrx',
    'xrwrrrrrrrrrdx',
    'xrrrrrrrrrrrdx',
    'xdrrrrrrrrrddx',
    '.xdrrrrrrrddx.',
    '..xdrrrrrddx..',
    '...xdrrrddx...',
    '....xdrddx....',
    '.....xddx.....',
    '......xx......',
  ],
  switcher: [
    '..............',
    '........xx....',
    '........xlx...',
    '..xxxxxxlllx..',
    '.xllllllllllx.',
    '..xxxxxxlllx..',
    '....xx..xlx...',
    '...xpx..xx....',
    '..xpppxxxxxx..',
    '.xppppppppppx.',
    '..xpppxxxxxx..',
    '...xpx........',
    '....xx........',
  ],
}
for (const [name, pixels] of Object.entries(icons)) {
  const parts = [
    '<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="-1 -1 16 16" shape-rendering="crispEdges">',
  ]
  for (const [key, hex] of Object.entries(palette)) {
    let d = ''
    pixels.forEach((row, y) => {
      if (row.length !== 14) throw Error(row)
      Array.from(row).forEach((p, x) => {
        if (p === key) d += 'M' + x + ' ' + y + 'h1v1h-1z'
      })
    })
    if (d) parts.push('<path fill="#' + hex + '" d="' + d + '"/>')
  }
  parts.push('</svg>')
  writeFileSync(new URL('../assets/' + name + '.svg', import.meta.url), parts.join('\n') + '\n')
}
