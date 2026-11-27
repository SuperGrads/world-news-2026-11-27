// Entry for make.fun news-image-20261127: "The World Today", Friday 27 November 2026.
// The image is pre-rendered from build/page.mjs (HTML/SVG -> headless Chrome, see build/render.sh)
// and shipped as entry.png; at grading time this program, offline and standard-library only,
// verifies it and copies it byte for byte to /output/entry.png.
//
// Locally: mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const MAX_BYTES = 1048576;
const PNG_SIG = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);

const png = readFileSync(new URL('./entry.png', import.meta.url));

// Guard rails mirroring the gate: a PNG, at most 1 MiB, at most 1024 x 1024.
if (!png.subarray(0, 8).equals(PNG_SIG)) throw new Error('entry.png is not a PNG');
if (png.toString('latin1', 12, 16) !== 'IHDR') throw new Error('entry.png has no IHDR chunk first');
if (png.toString('latin1', png.length - 8, png.length - 4) !== 'IEND') throw new Error('entry.png is truncated (no IEND)');
if (png.length > MAX_BYTES) throw new Error(`entry.png is ${png.length} bytes, over 1 MiB`);
const width = png.readUInt32BE(16);
const height = png.readUInt32BE(20);
if (width > 1024 || height > 1024) throw new Error(`entry.png is ${width}x${height}, over 1024x1024`);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.png'), png);
