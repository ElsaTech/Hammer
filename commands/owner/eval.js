module.exports = {
    name: "eval",
    description: "evaluates a javascript expression",
    aliases: [],
    ownerOnly: true,
    run: async function(ctx, args, prefix) {
        const input = args.join(" ");
        console.log(input);
        let res;
        try{
            res = await eval(input);
            res = require('util').inspect(res, { depth: 0 });
        } catch(e) {
            res = require('util').inspect(e, { depth: 0 });
        }

        await ctx.channel.send(res).catch((e) => {
            console.error(e);
        });
    }
}