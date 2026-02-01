import { Message, Client } from 'discord.js';
import { storage } from '../../storage';
import { canAddRemove, canSetReset } from '../utils/permissions';
import { logAction } from '../utils/logger';
import { config } from '../config';

export const notoriety = {
  name: 'notoriety',
  aliases: ['n', 'not'],
  async execute(message: Message, args: string[], client: Client) {
    const subcommand = args[0]?.toLowerCase();
    
    // If no subcommand or first arg is a mention, show notoriety (stats style)
    if (!subcommand || subcommand.startsWith('<@')) {
      const targetUser = message.mentions.users.first() || message.author;
      const guild = message.guild;
      if (!guild) return;

      const rep = await storage.getReputation(guild.id, targetUser.id);
      const val = rep?.notoriety ?? 0;

      return message.reply({ 
        embeds: [{ 
          title: `${targetUser.username}'s Notoriety`,
          description: `Current Notoriety: **${val}**`,
          color: 0x0099ff 
        }] 
      });
    }

    const guild = message.guild;
    const member = message.member;
    if (!guild || !member) return;

    // Handle resetall (ADMIN ONLY)
    if (subcommand === 'resetall') {
      if (!(await canSetReset(member))) return message.reply({ embeds: [{ description: 'You do not have permission to reset all notoriety.', color: 0xff0000 }] });
      await storage.resetReputation(guild.id, 'notoriety');
      if (config.mainServerId && guild.id !== config.mainServerId) {
        await storage.resetReputation(config.mainServerId, 'notoriety'); // Mirror
      }
      return message.reply({ embeds: [{ description: 'All notoriety has been reset.', color: 0x00ff00 }] });
    }

    const targetUser = message.mentions.users.first();
    if (!targetUser) return message.reply({ embeds: [{ description: 'Please mention a user. Usage: -notoriety <add|remove|set|reset> <user> [amount]', color: 0xff0000 }] });

    const amount = parseInt(args[2]);
    if (isNaN(amount) && subcommand !== 'reset') return message.reply({ embeds: [{ description: 'Please provide a valid amount.', color: 0xff0000 }] });

    const rep = await storage.getReputation(guild.id, targetUser.id);
    const previousValue = rep?.notoriety ?? 0;
    let newValue: number;

    switch (subcommand) {
      case 'add':
        if (!(await canAddRemove(member))) return message.reply({ embeds: [{ description: 'You do not have permission to add notoriety.', color: 0xff0000 }] });
        newValue = Math.max(0, previousValue + amount);
        break;
      case 'remove':
        if (!(await canAddRemove(member))) return message.reply({ embeds: [{ description: 'You do not have permission to remove notoriety.', color: 0xff0000 }] });
        newValue = Math.max(0, previousValue - amount);
        break;
      case 'set':
        if (!(await canSetReset(member))) return message.reply({ embeds: [{ description: 'You do not have permission to set notoriety.', color: 0xff0000 }] });
        newValue = Math.max(0, amount);
        break;
      case 'reset':
        if (!(await canSetReset(member))) return message.reply({ embeds: [{ description: 'You do not have permission to reset notoriety.', color: 0xff0000 }] });
        newValue = 0;
        break;
      default:
        return message.reply({ embeds: [{ description: 'Invalid subcommand.', color: 0xff0000 }] });
    }

    await storage.updateReputation(guild.id, targetUser.id, { notoriety: newValue, moderatorId: member.id });
    
    // Mirror to MAIN SERVER
    if (config.mainServerId && guild.id !== config.mainServerId) {
       await storage.updateReputation(config.mainServerId, targetUser.id, { notoriety: newValue, moderatorId: member.id });
    }

    logAction(client, guild, member.id, targetUser.id, `Notoriety ${subcommand}`, amount || 0, previousValue, newValue);

    const embed = {
      description: `Successfully ${subcommand === 'set' || subcommand === 'reset' ? 'set' : subcommand + 'ed'} notoriety for <@${targetUser.id}>.\nNew Notoriety: **${newValue}**`,
      color: 0x00ff00,
    };
    if (message.channel.isTextBased() && 'send' in message.channel) {
      await (message.channel as any).send({ embeds: [embed] });
    }
  },
};
