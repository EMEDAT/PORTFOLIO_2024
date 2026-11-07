const fs = require('fs')
const path = require('path')

const lockFiles = [
  path.resolve(__dirname, '..', 'package-lock.json'),
  path.resolve(__dirname, '..', '..', 'backend_sanity', 'package-lock.json'),
]

// Minimum version that fixes every advisory listed for each supported major.
const minimums = [
  ['form-data', '3.', '3.0.5'], ['form-data', '4.', '4.0.6'],
  ['immutable', '4.', '4.3.9'], ['jsonpath', '*', '1.3.0'],
  ['proxy-addr', '*', '2.0.8'], ['websocket-driver', '*', '0.7.5'],
  ['@babel/plugin-transform-modules-systemjs', '7.', '7.29.4'],
  ['body-parser', '1.', '1.20.9'], ['braces', '*', '3.0.3'],
  ['brace-expansion', '1.', '1.1.20'], ['brace-expansion', '2.', '2.1.6'],
  ['browserslist', '*', '4.28.7'], ['compression', '*', '1.8.2'],
  ['cross-spawn', '7.', '7.0.5'], ['flatted', '*', '3.4.2'],
  ['glob', '10.', '10.5.0'], ['http-proxy-middleware', '2.', '2.0.7'],
  ['js-yaml', '3.', '3.15.2'], ['js-yaml', '4.', '4.3.2'],
  ['launch-editor', '2.', '2.14.2'], ['lodash', '4.', '4.18.0'],
  ['minimatch', '3.', '3.1.4'], ['minimatch', '5.', '5.1.8'],
  ['minimatch', '9.', '9.0.7'], ['nanoid', '3.', '3.3.12'],
  ['nanoid', '5.', '5.1.11'],
]

const parsed = (value) => value.split('-')[0].split('.').map(Number)

test.each(lockFiles)('patches known vulnerable dependencies in %s', (file) => {
  const lock = JSON.parse(fs.readFileSync(file, 'utf8'))
  const offenders = []

  for (const [key, entry] of Object.entries(lock.packages)) {
    if (!key) continue
    const name = key.split('node_modules/').pop()
    const major = `${entry.version.split('.')[0]}.`
    const rule = minimums.find(([pkg, line]) => pkg === name && (line === '*' || line === major))
    if (!rule) continue
    const [a, b, c] = parsed(entry.version)
    const [x, y, z] = parsed(rule[2])
    if (a < x || (a === x && (b < y || (b === y && c < z)))) {
      offenders.push(`${key}@${entry.version} < ${rule[2]}`)
    }
  }

  expect(offenders).toEqual([])
})
