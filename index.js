const { Client, GatewayIntentBits } = require('discord.js');
const express = require('express');
const app = express();

app.get('/', (req, res) => res.send('Bot aktif!'));
app.listen(process.env.PORT || 3000);

const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.MessageContent
    ]
});

client.on('ready', () => {
    console.log(`${client.user.tag} aktif!`);
});

client.on('messageCreate', async (message) => {
    if (message.author.bot) return;

    if (message.content === '.kur') {
        if (!message.member.permissions.has('ADMINISTRATOR')) {
            return message.reply("Buna yetkin yok.");
        }
        message.reply("Sunucu kurulumu tamamlandı.");
    }

    if (message.content === '.nvde') {
        message.reply("Henüz ödeme onaylanmadı.");
    }
});

client.login(process.env.TOKEN);
