// Reassemble the original Harfia X50 inspection video from verified Git blobs.
import { createHash } from 'node:crypto';
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const target = resolve(root, "public/assets/products/x50-inspection/orbit-alpha.mov");
const parts = [
  {
    "path": "source-assets/x50-inspection/orbit-alpha.mov.part-01",
    "size": 3932160,
    "sha": "57044ae202e2b30ccb69a2760932811d75cfc9b7"
  },
  {
    "path": "source-assets/x50-inspection/orbit-alpha.mov.part-02",
    "size": 3932160,
    "sha": "96d9dc9653bf0f5fdbd4b4ef57cb45fe1a9d8a04"
  },
  {
    "path": "source-assets/x50-inspection/orbit-alpha.mov.part-03",
    "size": 3932160,
    "sha": "84acc1af6fd577d4aa597b9011689a29a8375916"
  },
  {
    "path": "source-assets/x50-inspection/orbit-alpha.mov.part-04",
    "size": 3932160,
    "sha": "6241f843870f181c5afd49b5cd2eb7ef3bd2f1ac"
  },
  {
    "path": "source-assets/x50-inspection/orbit-alpha.mov.part-05",
    "size": 3932160,
    "sha": "defcccc4fc55a2d7d5b6649efa5147dcc174b383"
  },
  {
    "path": "source-assets/x50-inspection/orbit-alpha.mov.part-06",
    "size": 2811364,
    "sha": "7f1068e18f2207cb9cc603aa9a1f6c2e52300ecc"
  }
];
const hashBlob = buffer => createHash('sha1').update('blob ' + buffer.length + '\0').update(buffer).digest('hex');
const buffers = [];
for (const part of parts) {
  const data = await readFile(resolve(root, part.path));
  if (data.length !== part.size || hashBlob(data) !== part.sha) throw new Error('Invalid part: ' + part.path);
  buffers.push(data);
}
const video = Buffer.concat(buffers);
if (video.length !== 22472164 || hashBlob(video) !== 'ca843f58270c8a1434c6887b9fe774b8898d98ba') throw new Error('Original video checksum mismatch');
await mkdir(dirname(target), { recursive: true });
await writeFile(target, video);
console.log('Restored original Harfia X50 inspection video: ' + target);
