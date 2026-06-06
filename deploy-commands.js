const { REST, Routes, SlashCommandBuilder } = require('discord.js');
require('dotenv').config();

const commands = [
  new SlashCommandBuilder()
    .setName('receipt')
    .setDescription('Send a purchase receipt to a user')
    .addUserOption(option =>
      option.setName('user')
        .setDescription('Buyer')
        .setRequired(true))
    .addStringOption(option =>
      option.setName('product')
        .setDescription('Product name')
        .setRequired(true))
].map(cmd => cmd.toJSON());

const rest = new REST({ version: '10' }).setToken(process.env.TOKEN);

(async () => {
  try {
    console.log('Deploying commands...');

    await rest.put(
      Routes.applicationGuildCommands(process.env.CLIENT_ID, process.env.GUILD_ID),
      { body: commands }
    );

    console.log('Commands deployed!');
  } catch (err) {
    console.error(err);
  }
})();