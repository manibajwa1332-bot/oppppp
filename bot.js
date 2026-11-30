const mineflayer = require('mineflayer');

function createBot() {
  const bot = mineflayer.createBot({
    host: 'nightlight.playserver.pro', // Put your server IP here (e.g., '://example.com')
    port: 40602,            // Put your server port here (default is 25565)
    username: 'nightlightbot121',    // Bot's in-game name (or Microsoft email if online-mode)
    version: '1.21.11'      // Minecraft version
    // auth: 'microsoft'    // Uncomment this line ONLY if your server is NOT cracked
  });

  bot.on('login', () => {
    console.log('Bot connected to the server!');
  });

  // Auto-reconnect if kicked or disconnected
  bot.on('end', () => {
    console.log('Disconnected. Reconnecting in 5 seconds...');
    setTimeout(createBot, 5000);
  });

  bot.on('error', (err) => console.log('Error:', err));
}

createBot();

