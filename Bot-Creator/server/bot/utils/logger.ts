import { EmbedBuilder, type Client, type Guild, type TextChannel } from 'discord.js';
import { storage } from '../../storage';

export async function logAction(
  client: Client,
  guild: Guild,
  moderatorId: string,
  targetUserId: string,
  action: string,
  amount: number,
  previousValue: number,
  newValue: number
) {
  const guildConfig = await storage.getGuildConfig(guild.id);
  if (!guildConfig?.logChannelId) return;

  const logChannel = client.channels.cache.get(guildConfig.logChannelId) as TextChannel;
  if (!logChannel) return;

  const embed = new EmbedBuilder()
    .setTitle('Reputation Action Logged')
    .addFields(
      { name: 'Moderator', value: `<@${moderatorId}>`, inline: true },
      { name: 'Target User', value: `<@${targetUserId}>`, inline: true },
      { name: 'Action', value: action, inline: true },
      { name: 'Amount', value: amount.toString(), inline: true },
      { name: 'Previous Value → New Value', value: `${previousValue} → ${newValue}`, inline: true },
      { name: 'Server', value: guild.name, inline: true }
    )
    .setTimestamp();

  try {
    await logChannel.send({ embeds: [embed] });
  } catch (error) {
    console.error('Failed to send log:', error);
  }
}
