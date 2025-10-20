const fs = require('fs');
const { resolve } = require('path');

module.exports = function eventsLoader(client) {
    fs.readdirSync('./events/bot/').forEach((file) => {
        if(file.endsWith('.js')) {
            const event = require(resolve("events", "bot", `${file}`));
            event.callback = event.callback.bind(client);
            client.on(event.name, event.callback);
            client.logger.log(`Loaded Event ${event.name}`, { type: "EVENT" })
        }
    });
}