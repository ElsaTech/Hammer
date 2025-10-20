const { defineConfig } = require("drizzle-kit");

module.exports = defineConfig({
    dialect: "mysql",
    schema: "./db/schema.js",
    out: './drizzle',
    dbCredentials: {
        url: "mysql://localhost:3306/hammer?user=root&password=punit@9464"
    }
});