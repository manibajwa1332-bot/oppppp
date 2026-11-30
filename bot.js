const net = require('net');

const host = 'nightlight.playserver.pro';
const port = 40602;

console.log('Testing Minecraft connection...');

const socket = net.createConnection({ host, port });

socket.setTimeout(10000);

socket.on('connect', () => {
  console.log('TCP CONNECTION SUCCESS!');
  socket.destroy();
});

socket.on('timeout', () => {
  console.log('TCP TIMEOUT: Railway cannot reach server');
  socket.destroy();
});

socket.on('error', err => {
  console.log('CONNECTION ERROR:', err.code, err.message);
});
