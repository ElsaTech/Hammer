const { commandsLoader, eventsLoader, clientLoader } = require("./loaders");

const handler = (client) => {
    clientLoader(client);
    commandsLoader(client);
    eventsLoader(client);
}

module.exports = handler;