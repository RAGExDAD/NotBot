import { Message, Client, EmbedBuilder, ActionRowBuilder, ButtonBuilder, ButtonStyle, ComponentType } from 'discord.js';
import { storage } from '../../storage';

export const leaderboard = {
  name: 'leaderboard',
  aliases: ['lb', 'top'],
  async execute(message: Message, args: string[], client: Client) {
    const guild = message.guild;
    if (!guild) return;

    const metric = 'notoriety';
    const allReps = await storage.getLeaderboard(guild.id, metric, 100); // Get top 100

    if (allReps.length === 0) {
      return message.reply({ embeds: [{ description: 'No data available yet.', color: 0xff0000 }] });
    }

    const itemsPerPage = 10;
    const totalPages = Math.ceil(allReps.length / itemsPerPage);
    let currentPage = 1;

    const generateEmbed = (page: number) => {
      const start = (page - 1) * itemsPerPage;
      const end = start + itemsPerPage;
      const pageItems = allReps.slice(start, end);

      const description = pageItems.map((r, i) => {
        return `**${start + i + 1}.** <@${r.userId}> - ${r[metric]}`;
      }).join('\n');

      return new EmbedBuilder()
        .setTitle(`Leaderboard: ${metric.charAt(0).toUpperCase() + metric.slice(1)}`)
        .setDescription(description)
        .setFooter({ text: `Page ${page}/${totalPages}` })
        .setColor(0x0099ff);
    };

    const row = new ActionRowBuilder<ButtonBuilder>()
      .addComponents(
        new ButtonBuilder()
          .setCustomId('prev')
          .setLabel('Previous')
          .setStyle(ButtonStyle.Primary)
          .setDisabled(currentPage === 1),
        new ButtonBuilder()
          .setCustomId('next')
          .setLabel('Next')
          .setStyle(ButtonStyle.Primary)
          .setDisabled(currentPage === totalPages)
      );

    if (!message.channel.isTextBased() || !('send' in message.channel)) return;

    const sentMessage = await (message.channel as any).send({
      embeds: [generateEmbed(currentPage)],
      components: [row],
    });

    const collector = sentMessage.createMessageComponentCollector({ componentType: ComponentType.Button, time: 60000 });

    collector.on('collect', async (i: any) => {
      if (i.user.id !== message.author.id) {
        return i.reply({ content: 'You cannot use these buttons.', ephemeral: true });
      }

      if (i.customId === 'prev') {
        currentPage--;
      } else if (i.customId === 'next') {
        currentPage++;
      }

      await i.update({
        embeds: [generateEmbed(currentPage)],
        components: [
          new ActionRowBuilder<ButtonBuilder>()
            .addComponents(
              new ButtonBuilder()
                .setCustomId('prev')
                .setLabel('Previous')
                .setStyle(ButtonStyle.Primary)
                .setDisabled(currentPage === 1),
              new ButtonBuilder()
                .setCustomId('next')
                .setLabel('Next')
                .setStyle(ButtonStyle.Primary)
                .setDisabled(currentPage === totalPages)
            )
        ],
      });
    });

    collector.on('end', () => {
      sentMessage.edit({ components: [] });
    });
  },
};
