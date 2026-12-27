import { createHash } from 'node:crypto';
import { createReadStream, createWriteStream } from 'node:fs';
import { mkdir, mkdtemp, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { pipeline } from 'node:stream/promises';
import { execFileSync } from 'node:child_process';

const source = 'https://github.com/SindromRadioSpb/shikmona-lab/releases/download/v0.8.0/shikmona-web-0.8.0.tar.gz';
const expected = '90e9aa0cfef285bdf327ccbbfe2ed8e9756ee6005aef7af77947ed128f7d057d';

// Include only the project release whose bytes were reviewed for this website version.
export default function shikmonaRelease() {
  return { name: 'shikmona-release', hooks: { 'astro:build:done': async ({ dir }) => {
    const temp = await mkdtemp(join(tmpdir(), 'shikmona-release-'));
    try {
      const archive = join(temp, 'site.tar.gz');
      const response = await fetch(source, { signal: AbortSignal.timeout(180000) });
      if (!response.ok || !response.body) throw new Error('Shikmona release download: ' + response.status);
      await pipeline(response.body, createWriteStream(archive));
      const hash = createHash('sha256');
      for await (const chunk of createReadStream(archive)) hash.update(chunk);
      if (hash.digest('hex') !== expected) throw new Error('Shikmona release checksum mismatch');
      const dest = join(fileURLToPath(dir), 'play', 'shikmona-lab');
      await mkdir(dest, { recursive: true });
      execFileSync('tar', ['-xzf', archive, '-C', dest]);
    } finally {
      await rm(temp, { recursive: true, force: true });
    }
  } } };
}
