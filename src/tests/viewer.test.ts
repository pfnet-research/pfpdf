import assert from 'node:assert/strict';
import { Script } from 'node:vm';
import test from 'node:test';
import { patchViewerBundle, viewerPath, patchedViewerAssets } from '../viewer.js';

test('the pinned viewer is served with its translation merge backport', () => {
  const assets = patchedViewerAssets();
  assert.ok(assets.get(viewerPath.slice(1)));
  const bundle = assets.get('pfpdf-viewer/js/vivliostyle-viewer.js')!.toString('utf8');
  assert.match(bundle, /Object\.prototype\.hasOwnProperty\.call\(e,i\)/);
  assert.doesNotThrow(() => new Script(bundle));
});

test('an unknown viewer bundle is rejected instead of being served unchanged', () => {
  assert.throws(() => patchViewerBundle('unknown viewer bundle'), /cannot apply the i18next backport/);
});
