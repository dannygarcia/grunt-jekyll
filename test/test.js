'use strict';

const assert = require('node:assert/strict');
const { execFileSync } = require('node:child_process');
const { mkdtempSync, mkdirSync, readFileSync, readdirSync, rmSync } = require('node:fs');
const { tmpdir } = require('node:os');
const path = require('node:path');
const { test } = require('node:test');

const root = path.resolve(__dirname, '..');

function build(t, task) {
	const output = mkdtempSync(path.join(tmpdir(), 'grunt-jekyll-test-'));
	t.after(() => rmSync(output, { recursive: true, force: true }));

	const temp = path.join(output, 'temp');
	mkdirSync(temp);
	execFileSync(process.execPath, [require.resolve('grunt/bin/grunt'), task], {
		cwd: root,
		env: { ...process.env, GRUNT_JEKYLL_TEST_OUTPUT: output, TMPDIR: temp, TMP: temp, TEMP: temp },
		stdio: ['ignore', 'pipe', 'pipe']
	});
	assert.deepEqual(readdirSync(temp).filter(name => name.startsWith('grunt-jekyll-')), [],
		'the plugin should not leave a temporary YAML directory after a build');
	return output;
}

test('compiles a Jekyll site through Grunt', t => {
	const output = build(t, 'jekyll:expected');
	const actual = readFileSync(path.join(output, 'expected', 'index.html'), 'utf8');
	const expected = readFileSync(path.join(__dirname, 'actual', 'index.html'), 'utf8');
	assert.equal(actual, expected);
});

test('reads raw YAML configuration during the build', t => {
	const output = build(t, 'jekyll:raw');
	assert.equal(readFileSync(path.join(output, 'expected-raw', 'index.html'), 'utf8').trim(),
		'raw-config-loaded');
});
