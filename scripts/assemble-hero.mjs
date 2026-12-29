import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';

const PARTS = [
  {
    "name": "p1.txt",
    "rawSha": "86d7a7f4fa7467a2e5fa2e16c527da9132926824"
  },
  {
    "name": "p2a.txt",
    "rawSha": "5b938befd824ffc88f63a28d1fce5c67e7a26057"
  },
  {
    "name": "p2b.txt",
    "rawSha": "ee5eb9965f049d1f57b9a03941e024225a15adfe"
  },
  {
    "name": "p2c.txt",
    "rawSha": "5d33e0cf06fe4d3b0476f4cc1ff13c47dee171f4"
  },
  {
    "name": "p2d.txt",
    "rawSha": "6cb78b421a6485ab0e8d1bd4dbac7f11a64fdb00"
  },
  {
    "name": "p2e.txt",
    "rawSha": "d084c7ab16145dfbf40258142bac1f3f18ad05ee"
  },
  {
    "name": "p3a.txt",
    "rawSha": "8594a6bcbb2d06932b28f6165b3dae1bca0c6480"
  },
  {
    "name": "p3b.txt",
    "rawSha": "e4be95a900f629bfe3179a1ebda686708f97e4c6"
  },
  {
    "name": "p3c.txt",
    "rawSha": "b1e057d38f390047a4626c70755d1ab14b016633"
  },
  {
    "name": "p3d.txt",
    "rawSha": "ad010de6e2ad3c852dafaefa4b53a9451c135195"
  },
  {
    "name": "p3e.txt",
    "rawSha": "fae4652856cc42f5674f11aff5ce005486bee1db"
  },
  {
    "name": "p4.txt",
    "rawSha": "0978db0d73e75b4a83ec8c918453bf22dc8daaed"
  },
  {
    "name": "p5.txt",
    "rawSha": "140acb30ab7e23fa2d06b1813bcbda99eb4326d9"
  },
  {
    "name": "p6.txt",
    "rawSha": "6262adca3328f48877f5ab25a5d4ab0f87523c77"
  },
  {
    "name": "p7.txt",
    "rawSha": "f1d5161e2eae0f855daddca903c19b16eae7a648"
  },
  {
    "name": "p8.txt",
    "rawSha": "2344b6583bc19b790586275dd3f1fe03d00f52a5"
  },
  {
    "name": "p9.txt",
    "rawSha": "0dabc83562df3e9280c8dbaefe0416ad955d45b6"
  },
  {
    "name": "p10.txt",
    "rawSha": "87622546096af615905e96142a483925b45b80b0"
  }
];

const EXPECTED_SHA1 = '8632a6e026fb81ff92c832101ba808f007b86c14';
const EXPECTED_BYTES = 55596;

const partsDir = path.resolve('scripts/hero');
const outPath = path.resolve('public/images/hero/kanak-giva-campaign.webp');

if (!fs.existsSync(partsDir)) {
  if (fs.existsSync(outPath)) {
    process.exit(0);
  }
  throw new Error(`Missing ${partsDir} and ${outPath}`);
}

const b64Chunks = [];
for (const part of PARTS) {
  const partPath = path.join(partsDir, part.name);
  const clean = fs.readFileSync(partPath, 'utf8').replace(/\s+/g, '');
  const gotSha = crypto.createHash('sha1').update(clean).digest('hex');
  if (gotSha !== part.rawSha) {
    throw new Error(`Part ${part.name} SHA-1 mismatch: expected ${part.rawSha}, got ${gotSha}`);
  }
  b64Chunks.push(clean);
}

const buf = Buffer.from(b64Chunks.join(''), 'base64');
const outSha = crypto.createHash('sha1').update(buf).digest('hex');
if (buf.length !== EXPECTED_BYTES || outSha !== EXPECTED_SHA1) {
  throw new Error(`Assembled hero mismatch: bytes=${buf.length} sha1=${outSha}`);
}

fs.mkdirSync(path.dirname(outPath), { recursive: true });
fs.writeFileSync(outPath, buf);
console.log(`Assembled ${outPath} (${buf.length} bytes, sha1=${outSha})`);
