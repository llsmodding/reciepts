const { Client, GatewayIntentBits, EmbedBuilder } = require('discord.js');
require('dotenv').config();

const client = new Client({
  intents: [GatewayIntentBits.Guilds, GatewayIntentBits.DirectMessages],
  partials: []
});

client.once('ready', () => {
  console.log(`Logged in as ${client.user.tag}`);
});

client.on('interactionCreate', async (interaction) => {
  if (!interaction.isChatInputCommand()) return;

  if (interaction.commandName === 'receipt') {
    const user = interaction.options.getUser('user');
    const product = interaction.options.getString('product');

    const embed = new EmbedBuilder()
      .setTitle('🧾 Thank You for Your Purchase!')
      .setColor(0x00ff99)
      .setDescription(
        `Thanks for your purchase!\n\n` +
        `📦 **Product:** ${product}\n` +
        `👤 **Seller:** ${interaction.user.tag}\n\n` +
        `If you need support, feel free to contact us anytime.`
      )
      .setFooter({ text: 'This is your official receipt message' })
      .setTimestamp();

    try {
      await user.send({ embeds: [embed] });

      await interaction.reply({
        content: `✅ Receipt sent to ${user.tag}`,
        ephemeral: true
      });
    } catch (err) {
      await interaction.reply({
        content: `❌ Could not DM this user (they may have DMs disabled)`,
        ephemeral: true
      });
    }
  }
});

client.login(process.env.TOKEN);