const { Client, GatewayIntentBits, ChannelType, PermissionsBitField } = require('discord.js');
const express = require('express');
const app = express();

app.get('/', (req, res) => res.send('Bot aktif!'));
app.listen(process.env.PORT || 3000);

const client = new Client({ 
    intents: [GatewayIntentBits.Guilds, GatewayIntentBits.GuildMessages, GatewayIntentBits.MessageContent] 
});

client.on('ready', () => {
  console.log(`${client.user.tag} aktif!`);
});

client.on('messageCreate', async (message) => {
  if (message.author.bot) return;

  if (message.content === '.kur') {
    if (!message.member.permissions.has(PermissionsBitField.Flags.Administrator)) 
        return message.reply("Buna yetkin yok!");

    const guild = message.guild;
    const cat = await guild.channels.create({ name: '--- ÖZEL İÇERİK ---', type: ChannelType.GuildCategory });
    
    await guild.channels.create({ name: 'meme-foto', type: ChannelType.GuildText, parent: cat.id });
    await guild.channels.create({ name: 'meme-video', type: ChannelType.GuildText, parent: cat.id });
    await guild.channels.create({ name: 'grup-show', type: ChannelType.GuildText, parent: cat.id });
    
    const ticketCat = await guild.channels.create({ name: '--- DESTEK & TICKET ---', type: ChannelType.GuildCategory });
    await guild.channels.create({ name: 'ticket-aç', type: ChannelType.GuildText, parent: ticketCat.id });

    message.reply("Sunucu kurulumu tamamlandı!");
  }

  if (message.content === '.nvde') {
    message.reply("Henüz ödeme onaylanmadı. Detaylar için admin ile iletişime geç.");
  }
});

⁠client.login(process.env.TOKEN);⁠
