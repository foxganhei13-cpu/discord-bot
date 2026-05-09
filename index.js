require("dotenv").config();

const {
  Client,
  GatewayIntentBits,
  ChannelType
} = require("discord.js");

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent
  ]
});

client.once("ready", () => {
  console.log(`Bot online como ${client.user.tag}`);
});

client.on("messageCreate", async (message) => {
  try {
    // ignora bots
    if (message.author.bot) return;

    // verifica se é um post/thread de fórum
    if (
      message.channel.type === ChannelType.PublicThread ||
      message.channel.type === ChannelType.PrivateThread
    ) {
      // pega o autor do post
      const threadOwnerId = message.channel.ownerId;

      // se não for o dono do post
      if (message.author.id !== threadOwnerId) {
        await message.delete();

        console.log(
          `Mensagem apagada de ${message.author.tag} no fórum`
        );
      }
    }
  } catch (err) {
    console.error(err);
  }
});

client.login(process.env.TOKEN);