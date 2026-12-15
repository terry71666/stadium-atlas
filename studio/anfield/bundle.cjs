// Rebuild the browser runtime. Geometry and the gallery are already in web/.
const fs = require('node:fs')
const path = require('node:path')
const esbuild = require('esbuild')
const dist = path.resolve(__dirname, '../../web/anfield')
const data = fs.readdirSync(dist).filter(f => /\.gz$|^texture.*\.webp$/.test(f))
const sizes = Object.fromEntries(data.map(f => [f, fs.statSync(path.join(dist, f)).size]))
esbuild.buildSync({
  absWorkingDir: __dirname, entryPoints: ['tour.js'], bundle: true, minify: true,
  target: ['safari15', 'chrome92', 'firefox92'], loader: {'.frag':'text', '.glsl':'text'},
  charset: 'utf8', define: {__FILE_SIZES__: JSON.stringify(sizes)},
  outfile: path.join(dist, 'tour.js'), legalComments:'none',
  nodePaths: (process.env.NODE_PATH || '').split(path.delimiter).filter(Boolean)
})
