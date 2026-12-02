/** A narrow defensive backport for the translation merge bundled by Vivliostyle Viewer. */
import fs from 'node:fs';
import { createRequire } from 'node:module';
import path from 'node:path';
import { RuntimeError } from './errors.js';

const ROOT = 'pfpdf-viewer';
const BUNDLE = 'js/vivliostyle-viewer.js';
export const viewerPath = `/${ROOT}/index.html`;

const assets = [
  'index.html', BUNDLE,
  'css/vivliostyle-viewer.css', 'css/ui.arrows.css', 'css/ui.menu-bar.css',
  'css/ui.message-dialog.css', 'css/ui.loading-overlay.css', 'css/ui.text-selection-menu.css',
  'fonts/fa-solid-900.woff2', 'resources/mathjax-config.js',
  'resources/vivliostyle-icon.png', 'resources/vivliostyle-logo.svg',
];

// This unique marker identifies the pinned bundle's legacy i18next merge.
// Remove this backport when the packaged viewer includes the upstream fix.
const legacyMerge = 'function u(e,t,n){for(var i in t)i in e?';
const safeMerge = 'function u(e,t,n){for(var i of Object.keys(t))i!=="__proto__"&&i!=="constructor"&&(Object.prototype.hasOwnProperty.call(e,i)?';
const mergeEnd = ':u(e[i],t[i],n):e[i]=t[i];return e}';
const safeMergeEnd = ':u(e[i],t[i],n):e[i]=t[i]);return e}';

export function patchViewerBundle(bundle: string): string {
  const start = bundle.indexOf(legacyMerge);
  const end = bundle.indexOf(mergeEnd, start < 0 ? 0 : start + legacyMerge.length);
  if (start < 0 || start !== bundle.lastIndexOf(legacyMerge) || end < 0 || end - start > 200) {
    throw new RuntimeError('cannot apply the i18next backport to the installed Vivliostyle Viewer');
  }
  return bundle.slice(0, start) + safeMerge + bundle.slice(start + legacyMerge.length, end) +
    safeMergeEnd + bundle.slice(end + mergeEnd.length);
}

export function patchedViewerAssets(): Map<string, Buffer> {
  const require = createRequire(import.meta.url);
  const cliRequire = createRequire(require.resolve('@vivliostyle/cli/package.json'));
  const viewerRoot = path.join(path.dirname(cliRequire.resolve('@vivliostyle/viewer/package.json')), 'lib');
  const result = new Map<string, Buffer>();
  for (const asset of assets) {
    const content = fs.readFileSync(path.join(viewerRoot, asset));
    result.set(`${ROOT}/${asset}`, asset === BUNDLE ? Buffer.from(patchViewerBundle(content.toString('utf8'))) : content);
  }
  return result;
}
