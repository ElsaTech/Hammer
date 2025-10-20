const prefixDb = require('./prefixDb');
const { getDBClient } = require('./client');
const db = getDBClient();
module.exports = { prefixDb, db };