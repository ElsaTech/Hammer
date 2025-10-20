const { prefixDb } = require('../../db');

module.exports = {
    name: "messageCreate",
    callback: async function(message) {
        if(message.channel.type === 0) {
            let prefix;
            prefix = process.env.PREFIX;

            await prefixDb.get(message.guildId);

            if(!message.content.startsWith(prefix)) return;

            const args = message.content.slice(prefix.length).trim().split(/ +/);
            const commandName = args.shift().toLowerCase();
            let command = this.commands.get(commandName);
            this.commands.forEach((cmd, key) => {
                if(!command && cmd.aliases && cmd.aliases.includes(commandName)) command = cmd;
            });

            if(!command) return;
            
            command.run(message, args, prefix).then(() => {})
                .catch((e) => this.logger.log(e.message, { type: "ERROR" }));
        }
    }
}