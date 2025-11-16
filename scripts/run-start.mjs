import { spawn } from 'node:child_process';
import { createWriteStream } from 'node:fs';
import { resolve } from 'node:path';

const logFile = resolve(process.cwd(), 'server.log');
const logStream = createWriteStream(logFile, { flags: 'a' });

const serverProcess = spawn('node', ['.next/standalone/server.js'], {
  env: { ...process.env, NODE_ENV: 'production' },
  stdio: ['inherit', 'pipe', 'pipe'],
});

const forward = (stream) => {
  stream.on('data', (chunk) => {
    process.stdout.write(chunk);
    logStream.write(chunk);
  });
};

forward(serverProcess.stdout);
forward(serverProcess.stderr);

const closeLog = (code) => {
  logStream.end(() => {
    process.exit(code ?? 0);
  });
};

process.on('SIGINT', () => {
  serverProcess.kill('SIGINT');
});

serverProcess.on('close', closeLog);
