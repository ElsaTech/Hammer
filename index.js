process.loadEnvFile('.env');
const main = require("./main");
main().catch((e) => {
    console.error(e);
});