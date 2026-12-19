/**
 * The MIT License (MIT)
 *
 * Copyright (c) 2017-2026 Mickael Jeanroy
 *
 * Permission is hereby granted, free of charge, to any person obtaining a copy
 * of this software and associated documentation files (the "Software"), to deal
 * in the Software without restriction, including without limitation the rights
 * to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
 * copies of the Software, and to permit persons to whom the Software is
 * furnished to do so, subject to the following conditions:
 *
 * The above copyright notice and this permission notice shall be included in all
 * copies or substantial portions of the Software.
 *
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
 * IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
 * FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
 * AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
 * LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
 * OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
 * SOFTWARE.
 */

import fs from 'node:fs/promises';
import path from 'node:path';
import tmp from 'tmp';
import * as rollup from 'rollup';
import prettier from '../../src/index';
import { verifyWarnLogsBecauseOfSourcemap } from '../utils/verify-warn-logs-because-of-source-map';
import { verifyWarnLogsNotTriggered } from '../utils/verify-warn-logs-not-triggered';
import { joinLines } from '../utils/join-lines';

describe('[it] rollup-plugin-prettier', () => {
  let tmpDir;

  beforeEach(() => {
    spyOn(console, 'warn');
  });

  beforeEach(() => {
    tmpDir = tmp.dirSync({
      unsafeCleanup: true,
    });
  });

  afterEach(() => {
    tmpDir.removeCallback();
  });

  it('should run prettier on final bundle', async () => {
    const output = path.join(tmpDir.name, 'bundle.js');
    const config = {
      input: getBundlePath(),
      output: {
        file: output,
        format: 'es',
      },

      plugins: [
        prettier({
          parser: 'babel',
        }),
      ],
    };

    const bundle = await rollup.rollup(config);

    await bundle.write(config.output);

    const data = await fs.readFile(output, 'utf-8');
    const content = data.toString();

    expect(content).toBeDefined();
    expect(content).toContain(
      joinLines([
        'function sum(array) {',
        '  return array.reduce((acc, x) => acc + x, 0);',
        '}',
      ]),
    );
  });

  it('should run prettier on final bundle with sourcemap set in output option', async () => {
    const output = path.join(tmpDir.name, 'bundle.js');
    const config = {
      input: getBundlePath(),

      output: {
        file: output,
        format: 'es',
        sourcemap: 'inline',
      },

      plugins: [
        prettier({
          parser: 'babel',
        }),
      ],
    };

    const bundle = await rollup.rollup(config);

    await bundle.write(config.output);

    const data = await fs.readFile(output, 'utf8');
    const content = data.toString();
    expect(content).toContain('//# sourceMappingURL');
    verifyWarnLogsBecauseOfSourcemap();
  });

  it('should run prettier on final bundle with sourcemap set to "silent" in output option', async () => {
    const output = path.join(tmpDir.name, 'bundle.js');
    const config = {
      input: getBundlePath(),

      output: {
        file: output,
        format: 'es',
        sourcemap: 'inline',
      },

      plugins: [
        prettier({
          sourcemap: 'silent',
          parser: 'babel',
        }),
      ],
    };

    const bundle = await rollup.rollup(config);

    await bundle.write(config.output);

    const data = await fs.readFile(output, 'utf8');
    const content = data.toString();
    expect(content).toContain('//# sourceMappingURL');
    verifyWarnLogsNotTriggered();
  });

  it('should run prettier on final bundle with sourcemap set in output array option', async () => {
    const output = path.join(tmpDir.name, 'bundle.js');
    const config = {
      input: getBundlePath(),

      output: [
        { file: output, format: 'es', sourcemap: 'inline' },
      ],

      plugins: [
        prettier({
          parser: 'babel',
        }),
      ],
    };

    const bundle = await rollup.rollup(config);

    await Promise.all(
      config.output.map((out) => bundle.write(out)),
    );

    const data = await fs.readFile(output, 'utf8');
    const content = data.toString();
    expect(content).toContain('//# sourceMappingURL');
    verifyWarnLogsBecauseOfSourcemap();
  });

  it('should enable sourcemap (lowercase) on plugin', async () => {
    const output = path.join(tmpDir.name, 'bundle.js');
    const config = {
      input: getBundlePath(),

      output: {
        file: output,
        format: 'es',
        sourcemap: true,
      },

      plugins: [
        prettier({
          parser: 'babel',
          sourcemap: true,
        }),
      ],
    };

    const bundle = await rollup.rollup(config);

    await bundle.write(config.output);
    await fs.readFile(output, 'utf8');
    verifyWarnLogsBecauseOfSourcemap();
  });

  /**
   * Get the output bundle absolute path.
   *
   * @return {string} Bundle absolute path.
   */
  function getBundlePath() {
    return path.join(__dirname, '..', 'fixtures', 'bundle.js');
  }
});
