const { spawn } = require('node:child_process');
const path = require('node:path');

const rootDirectory = path.resolve(__dirname, '..');
const expoCli = require.resolve('expo/bin/cli', { paths: [rootDirectory] });
const children = [];
let isShuttingDown = false;
let exitCode = 0;

function finishIfStopped() {
  if (isShuttingDown && children.every((child) => child.exitCode !== null || child.signalCode !== null)) {
    process.exit(exitCode);
  }
}

function stopAll(code = 0) {
  if (isShuttingDown) return;
  isShuttingDown = true;
  exitCode = code;
  for (const child of children) {
    if (child.exitCode === null && child.signalCode === null) child.kill();
  }
  setTimeout(() => process.exit(exitCode || 1), 5000).unref();
  finishIfStopped();
}

function start(name, args, cwd) {
  const child = spawn(process.execPath, args, {
    cwd,
    env: process.env,
    stdio: 'inherit',
  });
  children.push(child);

  child.once('error', (error) => {
    process.stderr.write(`${name} não iniciou: ${error.message}\n`);
    stopAll(1);
  });
  child.once('exit', (code, signal) => {
    if (!isShuttingDown) {
      const reason = signal ? `sinal ${signal}` : `código ${code}`;
      process.stderr.write(`${name} encerrou (${reason}); parando os demais serviços.\n`);
      stopAll(code || 1);
    }
    finishIfStopped();
  });
}

process.on('SIGINT', () => stopAll(0));
process.on('SIGTERM', () => stopAll(0));

process.stdout.write('Iniciando API e Expo...\n');
start('API', [path.join(rootDirectory, 'server', 'src', 'server.js')], path.join(rootDirectory, 'server'));
start('Expo', [expoCli, 'start'], rootDirectory);
