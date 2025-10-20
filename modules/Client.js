const { Client } = require("discord.js");
const { clientOptions } = require("../config");
const handler = require("../helpers/mainHandler");
const { getInfo } = require("discord-hybrid-sharding");

class Hammer extends Client {
    constructor() {
        super({
            ...clientOptions,
            shards: getInfo().SHARD_LIST,
            shardCount: getInfo().TOTAL_SHARDS
        });
        this.init();
        handler(this);
    }
    init() {
        this.login(process.env.TOKEN);
    }
}

module.exports = Hammer;