const { mkdirSync, writeFileSync } = require('node:fs');
const { join } = require('node:path');

const distDir = join(__dirname, '..', 'dist');
const cjsDir = join(distDir, 'cjs');

mkdirSync(distDir, { recursive: true });
mkdirSync(cjsDir, { recursive: true });

// Mark the CJS output so Node treats .js files in this folder as CommonJS.
writeFileSync(join(cjsDir, 'package.json'), JSON.stringify({ type: 'commonjs' }, null, 2));

// Expose the CommonJS entrypoints where consumers expect them.
for (const entry of ['index', 'browser']) {
    writeFileSync(join(distDir, `${entry}.cjs`), `module.exports = require('./cjs/${entry}.js');\n`);
}
