import { createHash } from 'node:crypto';
import { createReadStream, createWriteStream } from 'node:fs';
import { mkdir, mkdtemp, rm, readFile, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { pipeline } from 'node:stream/promises';
import { execFileSync } from 'node:child_process';

const source = 'https://github.com/SindromRadioSpb/shikmona-lab/releases/download/v0.12.0/shikmona-web-0.12.0.tar.gz';
const expected = '1b81d209710c52121ea95bc31210e06b6824d867b767abbbff023a5d51db1ffb';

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
      // Print-ready teacher documents are not portfolio search landing pages.
      // Preserve the checksummed archive; add this site's SEO metadata only
      // to the six extracted print documents, not to the laboratory runtime.
      for (const kind of ['guide', 'worksheet']) for (const lang of ['ru', 'en', 'he']) {
        const file = join(dest, 'teacher', `${kind}.${lang}.html`);
        const html = await readFile(file, 'utf8');
        if (!/<meta\s+name="robots"/i.test(html)) {
          if (!/<head>/i.test(html)) throw new Error('Missing teacher document head: ' + file);
          await writeFile(file, html.replace(/<head>/i, '<head><meta name="robots" content="noindex,follow">'));
        }
      }
    } finally {
      await rm(temp, { recursive: true, force: true });
    }
  } } };
}
