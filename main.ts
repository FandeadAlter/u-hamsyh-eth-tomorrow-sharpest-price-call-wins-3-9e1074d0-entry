// Writes the ETH forecast entry text to /output/entry.txt.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const entry = [
  'Call: ETH bounces to $1,410-$1,430 tomorrow (7 Dec) from ~$1,335 (6 Dec, 01:00 UTC).',
  'The drop was forced, not fresh conviction: ~$240M of longs liquidated in 24h vs ~$70M of shorts,',
  'open interest fell ~7% to ~$17.1B, and funding reset to ~0%, so the leveraged bid that was',
  'cascading is already gone. Price reclaimed the $1,312 pivot after wicking to $1,243, leaving',
  'late Sunday shorts exposed in thin liquidity when US hours reopen.',
  'Invalidation: an hourly close below $1,280, which reopens $1,243 and proves discretionary',
  'sellers, not liquidations, control the tape.',
].join(' ');

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), entry + '\n');
