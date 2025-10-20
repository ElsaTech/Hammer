const fs = require('fs');
const { resolve } = require('path');

module.exports = function commandLoader(client) {
    fs.readdirSync('./commands/').forEach((dir) => {
        try{
            fs.readdirSync(`./commands/${dir}`).forEach((file) => {
                if(file.endsWith(".js")) {
                    const command = require(resolve("commands", dir, `${file}`));
                    command.run = command.run.bind(client);
                    client.commands.set(command.name, command);
                    client.logger.log(`Loaded Command ${command.name}`, { type: 'COMMAND' });
                }
            });
        } catch(e) {
            client.logger.log(`${e.message}`, { type: "ERROR" });
        }
    });
}