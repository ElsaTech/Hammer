module.exports = {
    name: "clientReady",
    callback: function() {
        this.logger.log("Client is Ready", { type: "BOT" });
    }
}