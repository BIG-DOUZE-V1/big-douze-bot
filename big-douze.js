const config = {
    name: "BÏG DØUZE BOT",
    owner: "BÏG DØUZE",
    version: "1.0.0",
    prefix: ".",
    language: "fr"
};

function menu() {
    return `
╔══『 👑 BÏG DØUZE 』══╗
║       WHATSAPP BOT
╠════════════════════
║ Créateur : BÏG DØUZE
║ Version : 1.0.0
║ Préfixe : .
╠════════════════════
║ .menu
║ .ai
║ .sticker
║ .play
║ .quiz
║ .joke
║ .help
╚════════════════════
    `;
}

function handleCommand(message) {
    switch (message.trim().toLowerCase()) {
        case ".menu":
            return menu();

        case ".info":
            return "👑 BÏG DØUZE BOT V1";

        case ".help":
            return "Tape .menu pour voir les commandes.";

        case ".ai":
            return "🤖 IA bientôt disponible.";

        default:
            return "Commande inconnue. Tape .menu";
    }
}

module.exports = { config, handleCommand };
