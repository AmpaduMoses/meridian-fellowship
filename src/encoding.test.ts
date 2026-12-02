/**
 * Encoding guard (Requirement 13e).
 * Fails if any source text file contains double-encoded UTF-8 (mojibake).
 * The patterns are built from escapes so this file does not trip itself.
 */
import { describe, it, expect } from 'vitest';
import { readdirSync, readFileSync, statSync, existsSync } from 'node:fs';
import { join, extname } from 'node:path';

const EXTENSIONS = new Set(['.ts', '.tsx', '.css', '.md', '.json']);
const BAD_PATTERNS = ['\u00C2', '\u00E2\u20AC'];

function walk(dir: string, out: string[] = []): string[] {
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    if (statSync(full).isDirectory()) walk(full, out);
    else if (EXTENSIONS.has(extname(name))) out.push(full);
  }
  return out;
}

function offenders(files: string[]): string[] {
  return files.filter((f) => {
    const text = readFileSync(f, 'utf8');
    return BAD_PATTERNS.some((p) => text.includes(p));
  });
}

describe('source encoding', () => {
  it('has no mojibake in src/', () => {
    expect(offenders(walk(join(process.cwd(), 'src')))).toEqual([]);
  });

  it('has no mojibake in index.html or public text files', () => {
    const files = [join(process.cwd(), 'index.html')];
    const pub = join(process.cwd(), 'public');
    if (existsSync(pub)) {
      for (const f of walk(pub)) files.push(f);
    }
    expect(offenders(files.filter((f) => existsSync(f)))).toEqual([]);
  });
});
