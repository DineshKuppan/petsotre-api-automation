#!/usr/bin/env node

const { spawn } = require('child_process');

const prompt = process.argv.slice(2).join(' ');

if (!prompt) {
  console.error('Please provide a prompt.');
  process.exit(1);
}

const gemini = spawn('gemini', [prompt], { stdio: 'inherit' });

gemini.on('error', (error) => {
  console.error(`Failed to start Gemini CLI: ${error.message}`);
  console.error('Please ensure that the "gemini" command is installed and accessible in your system\'s PATH.');
  process.exit(1);
});

gemini.on('exit', (code) => {
  if (code !== 0) {
    console.error(`Gemini CLI exited with code ${code}`);
    process.exit(code);
  }
});
