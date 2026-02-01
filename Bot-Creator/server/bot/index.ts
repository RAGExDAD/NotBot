import { Client, GatewayIntentBits, Collection, REST, Routes, SlashCommandBuilder } from 'discord.js';
import { config } from './config';
import { onMessageCreate } from './events/messageCreate';
import { notoriety } from './commands/notoriety';
import { stats } from './commands/stats';
import { leaderboard } from './commands/leaderboard';
import { configCommands } from './commands/config';
import { help } from './commands/help';

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent,
    GatewayIntentBits.GuildMembers,
  ],
});

const commands = new Collection<string, any>();
const commandList = [notoriety, stats, leaderboard, configCommands, help];

for (const command of commandList) {
  commands.set(command.name, command);
  if (command.aliases) {
    command.aliases.forEach((alias: string) => commands.set(alias, command));
  }
}

async function registerSlashCommands() {
  if (!config.token || !client.user) return;

  const slashCommands = [
    new SlashCommandBuilder()
      .setName('notoriety')
      .setDescription('View notoriety')
      .addUserOption(opt => opt.setName('user').setDescription('Target user')),
    new SlashCommandBuilder()
      .setName('stats')
      .setDescription('View stats')
      .addUserOption(opt => opt.setName('user').setDescription('Target user')),
    new SlashCommandBuilder()
      .setName('leaderboard')
      .setDescription('View leaderboard'),
    new SlashCommandBuilder()
      .setName('help')
      .setDescription('Show help menu'),
  ].map(cmd => cmd.toJSON());

  const rest = new REST({ version: '10' }).setToken(config.token);

  try {
    console.log('Started refreshing application (/) commands.');
    await rest.put(
      Routes.applicationCommands(client.user.id),
      { body: slashCommands },
    );
    console.log('Successfully reloaded application (/) commands.');
  } catch (error) {
    console.error(error);
  }
}

export function startBot() {
  if (!config.token) {
    console.log('Skipping bot startup: DISCORD_TOKEN not provided.');
    return;
  }

  client.on('messageCreate', (message) => onMessageCreate(message, client, commands));
  
  client.on('interactionCreate', async (interaction) => {
    if (!interaction.isChatInputCommand()) return;
    
    // Minimal mock message for slash commands to reuse logic
    const mockMessage: any = {
      guild: interaction.guild,
      member: interaction.member,
      author: interaction.user,
      channel: interaction.channel,
      mentions: { users: new Collection() },
      reply: async (payload: any) => interaction.reply(payload),
    };

    const targetUser = interaction.options.getUser('user');
    if (targetUser) {
      mockMessage.mentions.users.set(targetUser.id, targetUser);
    }

    const command = commands.get(interaction.commandName);
    if (command) {
      try {
        await command.execute(mockMessage, [], client);
      } catch (err) {
        console.error(err);
        await interaction.reply({ content: 'There was an error executing this command!', ephemeral: true });
      }
    }
  });

  client.once('ready', () => {
    console.log(`Discord Bot ready! Logged in as ${client.user?.tag}`);
    registerSlashCommands();
  });

  client.login(config.token).catch(err => {
    console.error('Failed to login to Discord:', err);
  });
}
