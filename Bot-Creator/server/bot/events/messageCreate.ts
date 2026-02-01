import { Message, Client, EmbedBuilder, Collection } from 'discord.js';
import { config } from '../config';
import { isRateLimited } from '../utils/rateLimiter';

export async function onMessageCreate(message: Message, client: Client, commands: Collection<string, any>) {
  if (message.author.bot || !message.content.startsWith(config.prefix)) return;

  const args = message.content.slice(config.prefix.length).trim().split(/ +/);
  const commandName = args.shift()?.toLowerCase();

  if (!commandName) return;

  const command = commands.get(commandName) || commands.find(cmd => cmd.aliases && cmd.aliases.includes(commandName));
  if (!command) return;

  // Rate limiting
  if (isRateLimited(message.author.id)) {
    return message.reply({ embeds: [{ description: 'You are being rate-limited. Please wait 5 seconds before trying again.', color: 0xff0000 }] });
  }

  try {
    await command.execute(message, args, client);
  } catch (error) {
    console.error(error);
    message.reply({ embeds: [{ description: 'An error occurred while executing this command.', color: 0xff0000 }] });
  }
}
