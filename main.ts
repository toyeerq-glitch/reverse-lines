import fs from 'fs'

const file = fs.readdirSync('/input')[0]
const text = fs.readFileSync('/input/' + file, 'utf8')
fs.writeFileSync('/output/' + file.slice(0, -2) + 'out',
  text.replace(/[^\n]+/g, line => [...line].reverse().join('')) +
  (text && !text.endsWith('\n') ? '\n' : ''))
