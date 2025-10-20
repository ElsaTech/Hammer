const { ClusterClient } = require('discord-hybrid-sharding');
const { emojis, logger } = require('../../config');

const Dokdo = require('dokdo').Client;

module.exports = function clientLoader(client) {
    client.emojis = emojis;
    client.logger = logger;
    client.dokdo = new Dokdo(client, {
        aliases: ['jsk', 'eval'],
        prefix: "",
        owners: process.env.OWNERS
    });
    client.commands = new Map();
    client.cluster = new ClusterClient(client);
};