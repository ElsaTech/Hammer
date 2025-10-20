const chalk = require("chalk");

class Logger {
    log(message, { type }) {
        switch(type) {
            case "PROCESS":
                console.log(chalk.bold(chalk.hex("00ff1a")("[ PROCESS ]")) + " " + message);
                break;
            case "NODE":
                console.log(chalk.bold(chalk.hex("fb28f0")("[ NODE ]")) + " " + message);
                break;
            case "BOT":
                console.log(chalk.bold(chalk.hex("01e6f5")("[ BOT ]")) + " " + message)
                break;
            case "HANDLER":
                console.log(chalk.bold(chalk.hex("f1f501")("[ HANDLER ]")) + " " + message);
                break;
            case "SHARD":
                console.log(chalk.bold(chalk.hex("0501f5")("[ SHARD ]")) + " " + message)
                break;
            case "CLUSTER":
                console.log(chalk.bold(chalk.hex("ab5df0")("[ CLUSTER ]")) + " " + message)
                break;
            case "COMMAND":
                console.log(chalk.bold(chalk.hex("ff0067")("[ COMMAND ]")) + " " + message)
                break;
            case "EVENT":
                console.log(chalk.bold(chalk.hex("fbc528")("[ EVENT ]")) + " " + message);
                break;
            case "ERROR":
                console.log(chalk.bold(chalk.hex("f50105")("[ ERROR ]")) + " " + message);
                break;
            default:
                console.log(chalk.bold(chalk.hex("c6ff0d")("[ LOG ]")) + " " + message)
                break;
        }
    }
}

module.exports = new Logger();