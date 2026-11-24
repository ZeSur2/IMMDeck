// Runs in the GitHub build after "cap add android". Small, safe tweaks only.
// 0.9.x patch: fullscreen (hidden system bars) + smoother deck. Everything is idempotent and never crashes the build.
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

/* ---- FULLSCREEN: hide status + navigation bar (swipe from the edge shows them briefly) ---- */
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
  const mainFile = findFile('android/app/src/main/java', 'MainActivity.java');
  if (mainFile) {
    const java = `package com.immdeck.app;

import android.os.Build;
import android.os.Bundle;
import android.view.WindowManager;
import androidx.core.view.WindowCompat;
import androidx.core.view.WindowInsetsCompat;
import androidx.core.view.WindowInsetsControllerCompat;
import com.getcapacitor.BridgeActivity;

public class MainActivity extends BridgeActiv
