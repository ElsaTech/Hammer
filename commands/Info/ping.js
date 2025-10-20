const { SectionBuilder, ComponentType, ActionRow, ActionRowBuilder } = require("discord.js");

module.exports = {
    name: "ping",
    aliases: ['latency'],
    description: "shows the latency of the bot",
    run: async function (ctx, args, prefix) {
        ctx.channel.send({
            flags: 32768,
            components: [
                {
                    type: 10,
                    content: "- "+this.ws.ping + " MS!"
                }
            ]
        });
        return;
    }
}