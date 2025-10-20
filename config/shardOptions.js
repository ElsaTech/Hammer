process.loadEnvFile('.env');
const shardOptions = {
    shardsPerCluster: 5,
    totalShards: "auto",
    totalCluster: "auto",
    token: process.env.TOKEN,
    mode: "process"
};

module.exports = shardOptions;