const { eq } = require('drizzle-orm');
const { prefixTable } = require('./schema');

async function get(guildId) {
    const prefix = await process.db.select().from(prefixTable).where(eq(prefixTable.guildId, guildId));
    console.log(prefix);
    return prefix.length ? prefix[0].prefix : process.env.PREFIX;
}

const prefixDb = { get };
module.exports = prefixDb;