#!/usr/bin/env node
const { spawn } = require('child_process');
const path = require('path');

const projectDir = path.resolve(__dirname);

console.log(`Starting dev server in ${projectDir}...`);

const npm = spawn('npm', ['run', 'dev'], {
  cwd: projectDir,
  stdio: 'inherit',
  shell: true,
});

npm.on('error', (err) => {
  console.error('Failed to start dev server:', err);
  process.exit(1);
});

npm.on('exit', (code) => {
  console.log(`Dev server exited with code ${code}`);
  process.exit(code);
});
