require("dotenv").config();

const {
  Client,
  GatewayIntentBits,
  REST,
  Routes,
  SlashCommandBuilder,
  EmbedBuilder
} = require("discord.js");

const client = new Client({
  intents: [GatewayIntentBits.Guilds]
});

const commands = [
  new SlashCommandBuilder()
    .setName("aide")
    .setDescription("Afficher les commandes du bot"),

  new SlashCommandBuilder()
    .setName("lyceeplus")
    .setDescription("Découvrir LycéePlus"),

  new SlashCommandBuilder()
    .setName("services")
    .setDescription("Découvrir les services"),

  new SlashCommandBuilder()
    .setName("contact")
    .setDescription("Informations de contact"),

  new SlashCommandBuilder()
    .setName("statut")
    .setDescription("Voir le statut du bot")
].map(command => command.toJSON());

client.once("ready", async () => {
  console.log(`Connecté en tant que ${client.user.tag}`);

  const rest = new REST({ version: "10" })
    .setToken(process.env.DISCORD_TOKEN);

  try {
    await rest.put(
      Routes.applicationGuildCommands(
        process.env.CLIENT_ID,
        process.env.GUILD_ID
      ),
      { body: commands }
    );

    console.log("Commandes enregistrées !");
  } catch (error) {
    console.error(error);
  }
});

client.on("interactionCreate", async interaction => {
  if (!interaction.isChatInputCommand()) return;

  const name = interaction.commandName;

  if (name === "aide") {
    const embed = new EmbedBuilder()
      .setColor("#0879B9")
      .setTitle("LycéePlus Bot")
      .setDescription("Voici les commandes disponibles.")
      .addFields(
        { name: "/lyceeplus", value: "Présentation de LycéePlus" },
        { name: "/services", value: "Nos services" },
        { name: "/contact", value: "Informations de contact" },
        { name: "/statut", value: "État du bot" }
      )
      .setFooter({ text: "LycéePlus • Assistant Discord" });

    return interaction.reply({ embeds: [embed] });
  }

  if (name === "lyceeplus") {
    return interaction.reply({
      embeds: [
        new EmbedBuilder()
          .setColor("#0879B9")
          .setTitle("Bienvenue sur LycéePlus")
          .setDescription(
            "LycéePlus est une plateforme scolaire destinée à faciliter la vie des élèves, des professeurs et de l'administration."
          )
      ]
    });
  }

  if (name === "services") {
    return interaction.reply({
      embeds: [
        new EmbedBuilder()
          .setColor("#0879B9")
          .setTitle("Services LycéePlus")
          .setDescription(
            "📚 Espace élèves\n" +
            "👨‍🏫 Espace professeurs\n" +
            "📅 Emploi du temps\n" +
            "🏫 Vie scolaire\n" +
            "📢 Informations scolaires"
          )
      ]
    });
  }

  if (name === "contact") {
    return interaction.reply({
      content: "Pour toute question, contactez l'équipe LycéePlus via les canaux officiels de la plateforme.",
      ephemeral: true
    });
  }

  if (name === "statut") {
    return interaction.reply({
      embeds: [
        new EmbedBuilder()
          .setColor("#21BB83")
          .setTitle("Statut LycéePlus Bot")
          .setDescription("🟢 Le bot fonctionne normalement.")
          .addFields({
            name: "Latence",
            value: `${client.ws.ping} ms`
          })
      ],
      ephemeral: true
    });
  }
});

client.login(process.env.DISCORD_TOKEN);