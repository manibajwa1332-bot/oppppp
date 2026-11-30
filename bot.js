const net = require('net');

const socket = net.createConnection({
  host: '139.99.120.59',
  port: 40602
});

socket.setTimeout(10000);

socket.on('connect', () => {
  console.log('IP CONNECTION SUCCESS!');
  socket.destroy();
});

socket.on('timeout', () => {
  console.log('IP CONNECTION TIMEOUT');
  socket.destroy();
});

socket.on('error', err => {
  console.log('ERROR:', err.code);
});
