import { describe, expect, it } from 'bun:test';
import { spawnSync } from 'node:child_process';
import path from 'node:path';

describe('package exports', () => {
  it('allows consumers to read the installed package version', () => {
    const packageRoot = path.resolve(import.meta.dir, '..');
    const result = spawnSync(
      'node',
      ['-e', 'process.stdout.write(require("@kapso/workflows/package.json").version)'],
      {
        cwd: packageRoot,
        encoding: 'utf8',
      },
    );

    expect(result.stderr).toBe('');
    expect(result.status).toBe(0);
    expect(result.stdout).toBe('0.3.1');
  });
});
