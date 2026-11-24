const fs = require('fs'), path = require('path');
const dir = 'patches';
if (!fs.existsSync(dir)) { console.log('no patches'); process.exit(0); }
const files = fs.readdirSync(dir).filter(f => f.endsWith('.json')).sort();
if (!files.length) { console.log('no patches'); process.exit(0); }
fs.mkdirSync(path.join(dir, 'applied'), { recursive: true });
for (const f of files) {
  const p = JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8'));
  const file = p.file || 'index.html';
  let s = fs.readFileSync(file, 'utf8');
  p.edits.forEach((e, i) => {
    const n = s.split(e.find).length - 1;
    if (n !== 1) { console.error('PATCH FAILED: ' + f + ' edit #' + (i + 1) + ' matched ' + n + ' times (needs exactly 1)'); process.exit(1); }
    s = s.replace(e.find, () => e.replace);
  });
  fs.writeFileSync(file, s);
  fs.renameSync(path.join(dir, f), path.join(dir, 'applied', f));
  console.log('applied ' + f);
}
