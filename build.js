import { copyFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = dirname(fileURLToPath(import.meta.url));

const vendorFiles = {
  'three.module.js': 'build/three.module.js',
  'three.core.js': 'build/three.core.js',
  'addons/loaders/GLTFLoader.js': 'examples/jsm/loaders/GLTFLoader.js',
  'addons/utils/BufferGeometryUtils.js': 'examples/jsm/utils/BufferGeometryUtils.js',
  'addons/libs/meshopt_decoder.module.js': 'examples/jsm/libs/meshopt_decoder.module.js'
};

export const vendorPaths = new Map(Object.entries(vendorFiles).map(([url, source]) => [
  `/vendor/${url}`,
  join(root, 'node_modules', 'three', source)
]));

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  for (const [url, source] of vendorPaths) {
    const destination = join(root, 'public', url.slice(1));
    mkdirSync(dirname(destination), { recursive: true });
    copyFileSync(source, destination);
  }
}
