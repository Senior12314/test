// multi-bot.js
const mineflayer = require('mineflayer');

const HOST = process.argv[2] || '127.0.0.1';
const PORT = parseInt(process.argv[3] || '25565');
const NUM = parseInt(process.argv[4] || '10'); // total bots
const RAMP_MS = parseInt(process.argv[5] || '2000'); // ms between spawns

let bots = [];

function createBot(name) {
  const bot = mineflayer.createBot({
    host: HOST,
    port: PORT,
    username: name,
    version: false // auto-detect; specify if needed
  });

  bot.on('login', () => {
    console.log(`${name} logged in`);
    // simple behavior: look around and move randomly every few seconds
    setInterval(() => {
      const yaw = (Math.random() - 0.5) * Math.PI * 2;
      const pitch = (Math.random() - 0.5) * Math.PI / 2;
      bot.look(yaw, pitch, true);
      // occasional chat to create packets
      if (Math.random() < 0.1) bot.chat('hello world');
    }, 3000 + Math.random() * 4000);
  });

  bot.on('end', () => console.log(`${name} disconnected`));
  bot.on('error', err => console.log(`${name} error:`, err.message));
  bots.push(bot);
}

async function ramp() {
  for (let i = 0; i < NUM; i++) {
    createBot('loadbot' + i);
    await new Promise(r => setTimeout(r, RAMP_MS));
  }
  console.log('All bots spawned:', NUM);
}

ramp();
