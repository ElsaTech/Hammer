const { drizzle } = require("drizzle-orm/mysql2")

const getDBClient = () => {
    if(!process.dbConnected) {
        const db = drizzle(process.env.DB_URL);
        process.dbConnected = true;
        process.db = db;
        return db;
    } else {
        return process.db;
    }
}

const initDBClient = () => {
    const db = drizzle(process.env.DB_URL);
    process.db = db;
    process.dbConnected = true;
};

module.exports = {getDBClient,initDBClient};