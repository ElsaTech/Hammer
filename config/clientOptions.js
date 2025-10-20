const clientOptions = {
    intents: [
        "Guilds",
        "GuildMessages",
        "GuildMembers",
        "GuildVoiceStates",
        "MessageContent"
    ],
    allowedMentions: {
        repliedUser: true,
        parse: ['roles', 'users', 'everyone']
    },
    failIfNoExists: true,
};

module.exports = clientOptions;