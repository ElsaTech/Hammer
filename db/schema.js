const { mysqlTable, primaryKey, serial, varchar, char } = require("drizzle-orm/mysql-core");

const prefixTable = mysqlTable('prefix', {
    guildId: varchar({ length: 30 }).primaryKey(),
    prefix: char({ length: 3 }).default(process.env.PREFIX)
})

module.exports = { prefixTable };