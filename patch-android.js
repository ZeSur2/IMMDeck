const fs = require('fs');
const path = require('path');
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

function findFile(dir, name) {
  if (!fs.existsSync(dir)) return null;
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) { const r = findFile(p, name); if (r) return r; }
    else if (e.name === name) return p;
  }
  return null;
}
try {
  const mf = findFile('android/app/src/main/java', 'MainActivity.java');
  if (mf) {
    const J = [
      'package com.immdeck.app;',
      'import android.os.Build;',
      'import android.os.Bundle;',
      'import android.view.WindowManager;',
      'import androidx.core.view.WindowCompat;',
      'import androidx.core.view.WindowInsetsCompat;',
      'import androidx.core.view.WindowInsetsControllerCompat;',
      'import com.getcapacitor.BridgeActivity;',
      'public class MainActivity extends BridgeActivity {',
      '  @Override public void onCreate(Bundle b) {',
      '    super.onCreate(b);',
      '    if (Build.VERSION.SDK_INT >= 28) {',
      '      WindowManager.LayoutParams lp = getWindow().getAttributes();',
      '      lp.layoutInDisplayCutoutMode = WindowManager.LayoutParams.LAYOUT_IN_DISPLAY_CUTOUT_MODE_SHORT_EDGES;',
      '      getWindow().setAttributes(lp);',
      '    }',
      '    fs();',
      '  }',
      '  @Override public void onResume() { super.onResume(); fs(); }',
      '  @Override public void onWindowFocusChanged(boolean f) { super.onWindowFocusChanged(f); if (f) fs(); }',
      '  private void fs() {',
      '    try {',
      '      WindowCompat.setDecorFitsSystemWindows(getWindow(), false);',
      '      WindowInsetsControllerCompat c = WindowCompat.getInsetsController(getWindow(), getWindow().getDecorView());',
      '      if (c == null) return;',
      '      c.setSystemBarsBehavior(WindowInsetsControllerCompat.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE);',
      '      c.hide(WindowInsetsCompat.Type.statusBars() | WindowInsetsCompat.Type.navigationBars());',
      '    } catch (Exception e) { }',
      '  }',
      '}',
      ''
    ].join('\n');
    fs.writeFileSync(mf, J);
    console.log('fullscreen written: ' + mf);
  } else console.log('WARN: MainActivity.java not found');
} catch (e) { console.log('WARN fullscreen: ' + e.message); }

function patchHtml(file) {
  if (!fs.existsSync(file)) return;
  let s = fs.readFileSync(file, 'utf8');
  if (s.includes('/*perf-0.9.1*/')) return;
  const rep = (a, b) => { if (s.includes(a)) s = s.replace(a, () => b); else console.log('WARN anchor: ' + a.slice(0, 40)); };
  rep('</style>', [
    '/*perf-0.9.1*/',
    'html,body{overscroll-behavior:none;-webkit-tap-highlight-color:transparent}',
    '.card{backface-visibility:hidden;-webkit-backface-visibility:hidden}',
    '.amb{will-change:opacity;transform:translateZ(0)}',
    '#deck{contain:layout style}',
    '</style>'].join('\n'));
  rep('setTimeout(()=>{sync();warmAmb()},40)', 'idleSync()');
  rep('function go(d){', [
    'let idleT=0;',
    'function idleSync(n=0){',
    '  clearTimeout(idleT);',
    '  idleT=setTimeout(()=>{',
    '    if((dr||busy)&&n<3){idleSync(n+1);return}',
    '    const f=()=>sync().then(()=>setTimeout(warmAmb,80));',
    '    if(window.requestIdleCallback)requestIdleCallback(f,{timeout:300});else f();',
    '  },90);',
    '}',
    'function go(d){'].join('\n'));
  rep('locked=false;warmAmb();', 'locked=false;warmAmb();\n  requestAnimationFrame(()=>requestAnimationFrame(()=>{p=.001;layout();p=0;layout()}));');
  fs.writeFileSync(file, s);
  console.log('perf applied: ' + file);
}
['index.html', 'www/index.html', 'android/app/src/main/assets/public/index.html'].forEach(patchHtml);
console.log('patched, build number ' + run);
