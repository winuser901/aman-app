import { spawn } from 'node:child_process';
import { createWriteStream } from 'node:fs';
import { resolve } from 'node:path';

const logFile = resolve(process.cwd(), 'dev.log');
const logStream = createWriteStream(logFile, { flags: 'a' });

const devProcess = spawn(
  'npx',
  [
    'nodemon',
    '--exec',
    'next dev -p 3000',
    '--watch',
    'src',
    '--ext',
    'ts,tsx,js,jsx',
  ],
  {
    shell: true,
    env: process.env,
    stdio: ['inherit', 'pipe', 'pipe'],
  }
);

const forward = (stream) => {
  stream.on('data', (chunk) => {
    process.stdout.write(chunk);
    logStream.write(chunk);
  });
};

forward(devProcess.stdout);
forward(devProcess.stderr);

const closeLog = (code) => {
  logStream.end(() => {
    process.exit(code ?? 0);
  });
};

process.on('SIGINT', () => {
  devProcess.kill('SIGINT');
});

devProcess.on('close', closeLog);
