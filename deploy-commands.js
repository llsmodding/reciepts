const { REST, Routes, SlashCommandBuilder } = require('discord.js');
require('dotenv').config();

const commands = [
  new SlashCommandBuilder()
    .setName('receipt')
    .setDescription('Send a premium receipt to a buyer')
    .addUserOption(option =>
      option.setName('member')
        .setDescription('Buyer')
        .setRequired(true)
    )
    .addStringOption(option =>
      option.setName('product')
        .setDescription('Select product')
        .setRequired(true)
        .addChoices(
          { name: 'Menu', value: 'Menu' },
          { name: 'Spoofer', value: 'Spoofer' },
          { name: 'Bundle', value: 'Bundle' }
        )
    )
].map(cmd => cmd.toJSON());

const rest = new REST({ version: '10' }).setToken(process.env.TOKEN);

(async () => {
  try {
    console.log('Deploying slash commands...');

    await rest.put(
      Routes.applicationGuildCommands(process.env.CLIENT_ID, process.env.GUILD_ID),
      { body: commands }
    );

    console.log('Commands deployed!');
  } catch (err) {
    console.error(err);
  }
})();