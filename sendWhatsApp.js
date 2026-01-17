const { Client } = require('whatsapp-web.js');
const qrcode = require('qrcode-terminal');

const client = new Client();

client.on('ready', () => {
    console.log('Client is ready!');
});

client.on('message_create', message => {
    console.log(message.from);
	console.log(message.body);
    client.sendMessage(message.from, 'Testing testing 123');
});

client.on('qr', qr => {
    qrcode.generate(qr, {small: true});
});

client.initialize();