'use strict';

const path = require('node:path');

module.exports = function (grunt) {
	const output = process.env.GRUNT_JEKYLL_TEST_OUTPUT || 'test';

	grunt.initConfig({
		jekyll: {
			options: {
				src: 'test/app',
				bundleExec: Boolean(process.env.BUNDLE_GEMFILE)
			},
			expected: {
				options: { dest: path.join(output, 'expected') }
			},
			raw: {
				options: {
					src: 'test/raw-app',
					dest: path.join(output, 'expected-raw'),
					raw: 'smoke_value: raw-config-loaded'
				}
			}
		}
	});

	grunt.loadTasks('tasks');
	grunt.registerTask('default', ['jekyll:expected', 'jekyll:raw']);
};
