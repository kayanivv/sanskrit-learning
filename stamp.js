/* node stamp.js: gives every script and stylesheet in index.html a version made from its content,
   so a browser never mixes an old saved file with a new page. Run it before publishing. */
const fs = require('fs'), path = require('path'), crypto = require('crypto');
const stamp = html => html.replace(/((?:src|href)=")((?:js|css)\/[\w-]+\.(?:js|css))(?:\?v=\w+)?"/g, (_, a, f) => `${a}${f}?v=${crypto.createHash('sha256').update(fs.readFileSync(path.join(__dirname, f))).digest('hex').slice(0, 8)}"`);
module.exports = stamp;
if (require.main === module) { const p = path.join(__dirname, 'index.html'); fs.writeFileSync(p, stamp(fs.readFileSync(p, 'utf8'))); console.log('stamped'); }
