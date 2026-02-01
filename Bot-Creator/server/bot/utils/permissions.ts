import { type GuildMember } from 'discord.js';
import { storage } from '../../storage';

export function hasRole(member: GuildMember, roleId: string): boolean {
  return member.roles.cache.has(roleId);
}

export async function isPointManager(member: GuildMember): Promise<boolean> {
  const config = await storage.getGuildConfig(member.guild.id);
  return config?.pointManagerRoleId ? hasRole(member, config.pointManagerRoleId) : false;
}

export async function isAdminManager(member: GuildMember): Promise<boolean> {
  const config = await storage.getGuildConfig(member.guild.id);
  return config?.adminManagerRoleId ? hasRole(member, config.adminManagerRoleId) : false;
}

export async function canAddRemove(member: GuildMember): Promise<boolean> {
  if (member.permissions.has('Administrator')) return true;
  return await isPointManager(member) || await isAdminManager(member);
}

export async function canSetReset(member: GuildMember): Promise<boolean> {
  if (member.permissions.has('Administrator')) return true;
  return await isAdminManager(member);
}
