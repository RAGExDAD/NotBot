export const config = {
  token: process.env.DISCORD_TOKEN || "",
  prefix: process.env.DISCORD_PREFIX || "-",
  mainServerId: process.env.MAIN_SERVER_ID || "",
  roles: {
    pointManagerRoleId: process.env.POINT_MANAGER_ROLE_ID || "",
    adminManagerRoleId: process.env.ADMIN_MANAGER_ROLE_ID || "",
  },
  channels: {
    logChannelId: process.env.LOG_CHANNEL_ID || "",
    leaderboardChannelId: process.env.LEADERBOARD_CHANNEL_ID || "",
  },
};
