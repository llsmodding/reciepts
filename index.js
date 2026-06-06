const { Client, GatewayIntentBits, EmbedBuilder } = require('discord.js');
require('dotenv').config();

const client = new Client({
  intents: [GatewayIntentBits.Guilds, GatewayIntentBits.DirectMessages],
});

client.once('ready', () => {
  console.log(`Logged in as ${client.user.tag}`);
});

client.on('interactionCreate', async (interaction) => {
  if (!interaction.isChatInputCommand()) return;

  if (interaction.commandName === 'receipt') {
    const user = interaction.options.getUser('member');
    const product = interaction.options.getString('product');

    const embed = new EmbedBuilder()
      .setTitle('🧾 PURCHASE RECEIPT')
      .setColor(0x3498db) // BLUE SIDEBAR
      .setThumbnail(client.user.displayAvatarURL())
      .setDescription(
        `**Thank you for your purchase!**\n\n` +
        `📦 **Product:** ${product}\n` +
        `👤 **Buyer:** ${user.tag}\n` +
        `🛒 **Status:** Completed\n` +
        `🧾 **Receipt ID:** #${Math.floor(Math.random() * 999999)}\n\n` +
        `If you need support, contact the seller.`
      )
      .addFields(
        { name: '🔐 Secure Transaction', value: 'This is an automated receipt', inline: false }
      )
      .setFooter({ text: 'Premium Store Receipt System' })
      .setTimestamp();

    try {
      await user.send({ embeds: [embed] });

      await interaction.reply({
        content: `✅ Receipt sent to ${user.tag}`,
        ephemeral: true
      });
    } catch (err) {
      await interaction.reply({
        content: `❌ Could not DM this user.`,
        ephemeral: true
      });
    }
  }
});

client.login(process.env.TOKEN);