const fs = require('fs')
const read = file => fs.readFileSync(file, 'utf8')
const code = require('esbuild').buildSync({
  stdin: {
    contents: read('app.js').replace('BASE64MODEL', fs.readFileSync('base.glb').toString('base64')),
    resolveDir: process.cwd()
  },
  bundle: true, minify: true, write: false
}).outputFiles[0].text
fs.writeFileSync('../index.html', read('ui.html').replace('JS_HERE', () => code.replace(/<\/script/gi, '<\/script'.replace('/', '\\/'))) + '<!--' + read('node_modules/three/LICENSE') + '-->')
