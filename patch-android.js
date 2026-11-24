// Runs in the GitHub build after "cap add android". Small, safe tweaks only.
const fs = require('fs');
const run = process.env.RUN_NUMBER || '1';
function edit(file, fn) {
  let s = fs.readFileSync(file, 'utf8');
  const out = fn(s);
  if (out === s) console.log('WARN: nothing changed in ' + file);
  fs.writeFileSync(file, out);
}
edit('android/app/build.gradle', s =>
  s.replace(/versionCode \d+/, 'versionCode ' + run)
   .replace(/versionName "[^"]*"/, 'versionName "0.9.' + run + '"'));
edit('android/app/src/main/AndroidManifest.xml', s =>
  s.replace('android:launchMode="singleTask"',
    'android:launchMode="singleTask"\n            android:screenOrientation="portrait"\n            android:windowSoftInputMode="adjustResize"'));
console.log('patched, build number ' + run);
