import { Message, Client, EmbedBuilder } from 'discord.js';

export const help = {
  name: 'help',
  aliases: ['h', 'commands'],
  async execute(message: Message, args: string[], client: Client) {
    const embed = new EmbedBuilder()
      .setTitle('RepBot Help Menu')
      .setDescription('Prefix: `-` (Slash commands also supported)')
      .addFields(
        { name: '📊 Public Commands', value: 
          '`-notoriety [@user]` - Show your or another user\'s notoriety.\n' +
          '`-stats [@user]` - View reputation statistics.\n' +
          '`-leaderboard` - View the notoriety leaderboard.' 
        },
        { name: '🛠️ Manager Commands', value:
          '`-notoriety add <@user> <amount>` - Add points.\n' +
          '`-notoriety remove <@user> <amount>` - Remove points.\n' +
          '`-notoriety set <@user> <amount>` - Set points to specific value.\n' +
          '`-notoriety reset <@user>` - Reset a user to 0.'
        },
        { name: '⚙️ Config Commands (Admin Only)', value:
          '`-set-log #channel` - Set the logging channel.\n' +
          '`-remove-log` - Disable logging.\n' +
          '`-set-role <admin|point> @role` - Set manager roles.\n' +
          '`-notoriety resetall` - Clear all data for this server.'
        },
        { name: '✨ Aliases', value: '`notoriety` -> `n`, `not` | `stats` -> `s` | `leaderboard` -> `lb`, `top` | `help` -> `h`'}
      )
      .setColor(0x0099ff)
      .setFooter({ text: 'Roleplay Reputation System' });

    if (message.channel.isTextBased() && 'send' in message.channel) {
      await (message.channel as any).send({ embeds: [embed] });
    }
  },
};
