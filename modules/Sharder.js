const { ClusterManager } = require("discord-hybrid-sharding");
const { shardOptions, logger } = require("../config");

class Manager extends ClusterManager {
    constructor(path) {
        super(path, shardOptions);
        this.on("clusterReady", (cluster) => logger.log("Loaded Cluster with ID: " + cluster.id, { type: "CLUSTER" }));
    }
}

module.exports = Manager;
