class CommandContext {
    constructor(client) {
        this.client = client;
    }
    static async sendMessage(channel, components) {
        await channel.send({
            flags: 32768,
            ...components
        }).catch((e) => {
            this.client.logger.log(e.nessage, { type: "ERROR" });
        });
    }
}

module.exports = CommandContext;