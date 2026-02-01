import { Message, Client, PermissionFlagsBits } from 'discord.js';
import { storage } from '../../storage';

export const configCommands = {
  name: 'config',
  aliases: ['set-log', 'remove-log', 'set-role'],
  async execute(message: Message, args: string[], client: Client) {
    if (!message.guild || !message.member) return;

    // Check for Administrator permission or server owner for config commands
    if (!message.member.permissions.has(PermissionFlagsBits.Administrator) && message.guild.ownerId !== message.author.id) {
      return message.reply({ embeds: [{ description: 'You need Administrator permissions to use configuration commands.', color: 0xff0000 }] });
    }

    const commandName = message.content.split(' ')[0].slice(1).toLowerCase(); // basic prefix handling

    if (commandName === 'set-log') {
      const channel = message.mentions.channels.first();
      if (!channel || channel.type !== 0) { // 0 is GuildText
        return message.reply({ embeds: [{ description: 'Please mention a valid text channel. Usage: `-set-log #channel`', color: 0xff0000 }] });
      }
      await storage.updateGuildConfig(message.guild.id, { logChannelId: channel.id });
      return message.reply({ embeds: [{ description: `Log channel has been set to <#${channel.id}>`, color: 0x00ff00 }] });
    }

    if (commandName === 'remove-log') {
      await storage.updateGuildConfig(message.guild.id, { logChannelId: null });
      return message.reply({ embeds: [{ description: 'Log channel has been removed.', color: 0x00ff00 }] });
    }

    if (commandName === 'set-role') {
      const type = args[0]?.toLowerCase();
      const role = message.mentions.roles.first();
      
      if (!['admin', 'point'].includes(type) || !role) {
        return message.reply({ embeds: [{ description: 'Usage: `-set-role <admin|point> @role`', color: 0xff0000 }] });
      }

      const update: any = {};
      if (type === 'admin') update.adminManagerRoleId = role.id;
      if (type === 'point') update.pointManagerRoleId = role.id;

      await storage.updateGuildConfig(message.guild.id, update);
      return message.reply({ embeds: [{ description: `${type.charAt(0).toUpperCase() + type.slice(1)} Manager role set to <@&${role.id}>`, color: 0x00ff00 }] });
    }
  },
};
