const { Client } = require('whatsapp-web.js');
const qrcode = require('qrcode-terminal');

const client = new Client();

client.on('qr', qr => {
    qrcode.generate(qr, {small: true});
});

client.on('ready', () => {
    console.log('Bot is ready!');
});

client.on('message', message => {
    if (message.body.toLowerCase() === 'hi') {
        message.reply('🔥 Welcome to VIP Tips\nType JOIN to start.');
    }

    if (message.body.toLowerCase() === 'join') {
        message.reply('Send payment proof to admin.');
    }
});

client.initialize();
