import { Message, Client, EmbedBuilder } from 'discord.js';
import { storage } from '../../storage';

export const stats = {
  name: 'stats',
  aliases: ['s'],
  async execute(message: Message, args: string[], client: Client) {
    const guild = message.guild;
    if (!guild) return;

    const targetUser = message.mentions.users.first() || message.author;
    const rep = await storage.getReputation(guild.id, targetUser.id);

    const notoriety = rep?.notoriety ?? 0;

    const embed = new EmbedBuilder()
      .setTitle(`${targetUser.username}'s Stats`)
      .setThumbnail(targetUser.displayAvatarURL())
      .addFields(
        { name: 'Notoriety', value: notoriety.toString(), inline: true }
      )
      .setColor(0x0099ff)
      .setTimestamp();

    if (message.channel.isTextBased() && 'send' in message.channel) {
      await (message.channel as any).send({ embeds: [embed] });
    }
  },
};
