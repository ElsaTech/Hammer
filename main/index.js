const { logger } = require("../config");
const { initDBClient } = require("../db/client");
const { Manager } = require("../modules");
const { resolve } = require('path');

module.exports = async function main() {
    const manager = new Manager(resolve("main", "bot.js"));
    await manager.spawn({ timeout: -1, delay: 8000, amount: "auto" });
    initDBClient();
    logger.log("Main Process Initiated", { type: "PROCESS" });
}